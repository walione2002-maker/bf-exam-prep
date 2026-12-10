import { useEffect, useState } from 'react';
import { Clock, Play, Pause, RotateCcw } from 'lucide-react';

interface ExamTimerProps {
  initialSeconds?: number;
}

export function ExamTimer({ initialSeconds = 180 * 60 }: ExamTimerProps) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    setSecondsLeft(initialSeconds);
    setRunning(false);
  }, [initialSeconds]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const hours = Math.floor(secondsLeft / 3600);
  const mins = Math.floor((secondsLeft % 3600) / 60);
  const secs = secondsLeft % 60;

  const formatted = `${String(hours).padStart(2, '0')}:${String(mins).padStart(
    2,
    '0'
  )}:${String(secs).padStart(2, '0')}`;

  const isLow = secondsLeft <= 15 * 60;

  return (
    <div
      className={`w-full sm:w-auto inline-flex items-center justify-between gap-3 px-3.5 py-2 rounded-xl border ${
        isLow
          ? 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-500/40'
          : 'bg-slate-50 dark:bg-[#141418] border-slate-200 dark:border-[#27272A]'
      }`}
    >
      <div className="flex items-center gap-2">
        <Clock
          className={`w-4 h-4 ${
            isLow
              ? 'text-rose-600 dark:text-rose-400'
              : 'text-amber-600 dark:text-amber-400'
          }`}
        />
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
            3-Hour Exam Timer
          </div>
          <div
            className={`text-sm font-mono font-bold tabular-nums ${
              isLow
                ? 'text-rose-700 dark:text-rose-300'
                : 'text-slate-900 dark:text-zinc-100'
            }`}
          >
            {formatted}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1.5 border-l border-slate-200 dark:border-[#27272A] pl-2.5">
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          className={`min-h-[36px] inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
            running
              ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-500/40'
              : 'bg-emerald-600 hover:bg-emerald-500 text-white'
          }`}
        >
          {running ? (
            <>
              <Pause className="w-3 h-3" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="w-3 h-3 fill-current" />
              <span>Start</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => {
            setRunning(false);
            setSecondsLeft(initialSeconds);
          }}
          className="min-w-[36px] min-h-[36px] p-1.5 rounded-md bg-white dark:bg-zinc-900 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-100 border border-slate-200 dark:border-[#27272A] flex items-center justify-center cursor-pointer"
          title="Reset 03:00:00 timer"
          aria-label="Reset exam timer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
