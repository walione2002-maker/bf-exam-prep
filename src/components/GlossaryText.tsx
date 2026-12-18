import { memo, useCallback, useMemo, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import {
  extractGlossaryEntriesFromLatex,
  extractGlossaryTermsFromText,
  getGlossaryEntryByTerm,
  tokenizeGlossaryText,
  type GlossaryEntry,
} from '../data/glossary';

interface FloatingTipState {
  entry: GlossaryEntry;
  x: number;
  y: number;
  placeBelow: boolean;
}

function computeTooltipPosition(el: HTMLElement, entry: GlossaryEntry): FloatingTipState {
  const rect = el.getBoundingClientRect();
  const halfWidth = 152;
  const x = Math.min(
    Math.max(rect.left + rect.width / 2, halfWidth),
    window.innerWidth - halfWidth
  );
  const placeBelow = rect.top < 150;
  const y = placeBelow ? rect.bottom : rect.top;
  return { entry, x, y, placeBelow };
}

function QuickTipPopover({ tip }: { tip: FloatingTipState }) {
  if (typeof document === 'undefined') return null;
  return createPortal(
    <span
      role="tooltip"
      style={{
        left: `${tip.x}px`,
        top: `${tip.y}px`,
        transform: tip.placeBelow
          ? 'translate(-50%, 8px)'
          : 'translate(-50%, calc(-100% - 8px))',
      }}
      className="fixed z-[80] w-72 max-w-[calc(100vw-24px)] pointer-events-none p-3 rounded-xl bg-[#1C1917] dark:bg-[#0E1118] text-white border border-indigo-400/40 shadow-xl text-left space-y-1"
    >
      <span className="flex flex-wrap items-baseline gap-1.5 text-xs">
        <code className="px-1.5 py-0.5 rounded bg-indigo-500/30 font-mono font-bold text-indigo-200">
          {tip.entry.term}
        </code>
        <strong className="font-semibold text-white">{tip.entry.fullForm}</strong>
      </span>
      <span className="block text-[11.5px] text-zinc-200 leading-relaxed">
        {tip.entry.definition}
      </span>
      {tip.entry.formula && (
        <code className="inline-block mt-0.5 px-1.5 py-0.5 rounded bg-white/10 font-mono text-[10.5px] text-emerald-300">
          {tip.entry.formula}
        </code>
      )}
    </span>,
    document.body
  );
}

/**
 * Renders prose with instant Quick-Tip popovers (via event delegation + portal)
 * and click-to-pin cards for every finance abbreviation, Greek symbol, and notation.
 */
export const GlossaryText = memo(function GlossaryText({
  text,
  className = '',
  interactiveClick = true,
}: {
  text: string;
  className?: string;
  interactiveClick?: boolean;
}) {
  const [activeTerm, setActiveTerm] = useState<GlossaryEntry | null>(null);
  const [hoverTip, setHoverTip] = useState<FloatingTipState | null>(null);

  const parts = useMemo(() => tokenizeGlossaryText(text), [text]);

  const findTermTarget = useCallback((target: EventTarget | null) => {
    if (!(target instanceof HTMLElement)) return null;
    const termEl = target.closest<HTMLElement>('[data-gterm]');
    if (!termEl) return null;
    const termKey = termEl.dataset.gterm;
    if (!termKey) return null;
    const entry = getGlossaryEntryByTerm(termKey);
    return entry ? { termEl, entry } : null;
  }, []);

  const handleMouseOver = useCallback(
    (e: MouseEvent<HTMLSpanElement>) => {
      const hit = findTermTarget(e.target);
      if (hit) setHoverTip(computeTooltipPosition(hit.termEl, hit.entry));
    },
    [findTermTarget]
  );

  const handleMouseOut = useCallback((e: MouseEvent<HTMLSpanElement>) => {
    if (e.target instanceof HTMLElement && e.target.closest('[data-gterm]')) {
      setHoverTip(null);
    }
  }, []);

  const handleClick = useCallback(
    (e: MouseEvent<HTMLSpanElement>) => {
      if (!interactiveClick) return;
      const hit = findTermTarget(e.target);
      if (!hit) return;
      e.stopPropagation();
      setHoverTip(null);
      setActiveTerm((prev) => (prev?.term === hit.entry.term ? null : hit.entry));
    },
    [interactiveClick, findTermTarget]
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLSpanElement>) => {
      if (!interactiveClick || (e.key !== 'Enter' && e.key !== ' ')) return;
      const hit = findTermTarget(e.target);
      if (!hit) return;
      e.preventDefault();
      e.stopPropagation();
      setActiveTerm((prev) => (prev?.term === hit.entry.term ? null : hit.entry));
    },
    [interactiveClick, findTermTarget]
  );

  return (
    <span
      className={className}
      onMouseOver={handleMouseOver}
      onMouseOut={handleMouseOut}
      onFocusCapture={(e) => {
        const hit = findTermTarget(e.target);
        if (hit) setHoverTip(computeTooltipPosition(hit.termEl, hit.entry));
      }}
      onBlurCapture={(e) => {
        if (e.target instanceof HTMLElement && e.target.closest('[data-gterm]')) {
          setHoverTip(null);
        }
      }}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      {parts.map((part, idx) => {
        if (part.kind === 'text' || !part.entry) {
          return <span key={idx}>{part.value}</span>;
        }
        return (
          <span
            key={idx}
            data-gterm={part.entry.term}
            role={interactiveClick ? 'button' : undefined}
            tabIndex={interactiveClick ? 0 : undefined}
            className="inline border-b border-dotted border-indigo-500/75 dark:border-indigo-400/75 hover:text-indigo-700 dark:hover:text-indigo-300 hover:bg-indigo-50/75 dark:hover:bg-indigo-500/15 rounded-[2px] font-medium cursor-help transition-colors"
          >
            {part.value}
          </span>
        );
      })}

      {hoverTip && <QuickTipPopover tip={hoverTip} />}

      {interactiveClick && activeTerm && (
        <span className="block mt-2 p-3 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-500/30 text-xs sm:text-[13px] text-[#1C1917] dark:text-[#EAEDF3] leading-relaxed">
          <span className="flex items-center justify-between gap-2 mb-1">
            <strong className="font-semibold text-indigo-800 dark:text-indigo-300">
              {activeTerm.term} = {activeTerm.fullForm}
            </strong>
            <button
              type="button"
              onClick={() => setActiveTerm(null)}
              className="text-[11px] font-mono text-[#78716C] hover:text-[#1C1917] dark:hover:text-white cursor-pointer"
            >
              Close
            </button>
          </span>
          <span className="block text-[#44403C] dark:text-[#C8CDD8]">
            {activeTerm.definition}
          </span>
          {activeTerm.formula && (
            <code className="inline-block mt-1.5 px-2 py-0.5 rounded bg-white dark:bg-[#14171F] border border-indigo-200/80 dark:border-indigo-500/25 font-mono text-[11px] text-emerald-800 dark:text-emerald-300">
              {activeTerm.formula}
            </code>
          )}
        </span>
      )}
    </span>
  );
});

/**
 * Compact 1-line Quick-Tip chip strip rendered locally right below dense blocks
 * (prompts, walkthrough scenarios, formulas, or prose blocks) for only the symbols/abbreviations used there.
 */
export const QuickTipChips = memo(function QuickTipChips({
  entries,
  label = 'Quick Tips',
  className = '',
}: {
  entries: GlossaryEntry[];
  label?: string;
  className?: string;
}) {
  const [selected, setSelected] = useState<GlossaryEntry | null>(null);
  const [hoverTip, setHoverTip] = useState<FloatingTipState | null>(null);

  if (entries.length === 0) return null;

  return (
    <div className={`space-y-1.5 ${className}`}>
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#78716C] dark:text-[#8E95A5] mr-0.5">
          {label}:
        </span>
        {entries.map((entry) => {
          const isOpen = selected?.term === entry.term;
          return (
            <button
              key={entry.term}
              type="button"
              onMouseEnter={(e) => setHoverTip(computeTooltipPosition(e.currentTarget, entry))}
              onMouseLeave={() => setHoverTip(null)}
              onClick={() => {
                setHoverTip(null);
                setSelected((prev) =>
                  prev?.term === entry.term ? null : entry
                );
              }}
              className={`inline-flex items-baseline gap-1 px-2 py-0.5 rounded-md border text-[11px] transition-colors cursor-pointer ${
                isOpen
                  ? 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-400 dark:border-indigo-500/50 text-indigo-900 dark:text-indigo-200'
                  : 'bg-white/90 dark:bg-[#181C25] border-[#E6E1D6] dark:border-[#282E3D] hover:border-indigo-300 dark:hover:border-indigo-500/40 text-[#44403C] dark:text-[#C8CDD8]'
              }`}
            >
              <code className="font-mono font-bold text-indigo-700 dark:text-indigo-300">
                {entry.term}
              </code>
              <span className="text-[#57534E] dark:text-[#9CA3B2]">
                = {entry.shortLabel ?? entry.fullForm}
              </span>
            </button>
          );
        })}
      </div>

      {hoverTip && <QuickTipPopover tip={hoverTip} />}

      {selected && (
        <div className="p-2.5 rounded-lg bg-indigo-50/75 dark:bg-indigo-950/30 border border-indigo-200/90 dark:border-indigo-500/30 text-xs text-[#1C1917] dark:text-[#EAEDF3] space-y-1">
          <div className="flex items-center justify-between gap-2">
            <strong className="font-semibold text-indigo-800 dark:text-indigo-300">
              {selected.term} — {selected.fullForm}
            </strong>
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="text-[10px] font-mono text-[#78716C] hover:text-[#1C1917] dark:hover:text-white cursor-pointer"
            >
              Close
            </button>
          </div>
          <p className="text-[#44403C] dark:text-[#C8CDD8] leading-relaxed">
            {selected.definition}
          </p>
          {selected.formula && (
            <code className="inline-block px-2 py-0.5 rounded bg-white dark:bg-[#14171F] border border-indigo-200/80 dark:border-indigo-500/25 font-mono text-[11px] text-emerald-800 dark:text-emerald-300">
              {selected.formula}
            </code>
          )}
        </div>
      )}
    </div>
  );
});

/**
 * Automatically lists short Quick-Tip chips for terms/symbols inside a text block,
 * optionally excluding symbols already shown in a nearby formula.
 */
export const InlineQuickTips = memo(function InlineQuickTips({
  text,
  excludeLatex,
  label = 'Quick Tips',
  className = '',
}: {
  text: string;
  excludeLatex?: string;
  label?: string;
  className?: string;
}) {
  const entries = useMemo(() => {
    const found = extractGlossaryTermsFromText(text);
    if (!excludeLatex) return found;
    const formulaSet = new Set(
      extractGlossaryEntriesFromLatex(excludeLatex).map((e) => e.term)
    );
    return found.filter((e) => !formulaSet.has(e.term));
  }, [text, excludeLatex]);

  return <QuickTipChips entries={entries} label={label} className={className} />;
});
