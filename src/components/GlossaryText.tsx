import { memo, useCallback, useMemo, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import {
  extractGlossaryEntriesFromLatex,
  extractGlossaryTermsFromText,
  getGlossaryEntryByTerm,
  tokenizeGlossaryText,
  type GlossaryEntry,
} from '../data/glossary';
import { proseSymbolToLatex } from '../utils/katexRender';
import { InlineMath } from './InlineMath';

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

/**
 * Matches residual math notation inside plain text segments (e.g. `P̂_3`, `D_2`, `σ_A`,
 * `r_1`, `NPV_1`, `V_B`, `r_{p,t}`, `E[r_p]`) so no raw underscore or shifted combining
 * circumflex ever leaks onto the page when an equation uses KaTeX above it.
 */
const RESIDUAL_MATH_REGEX =
  /(?<![A-Za-z0-9_])(E\[[A-Za-z0-9_{},+\-\\]+\]|(?:Est\.\s*)?(?:[A-Za-z][\u0302\u0304]|BegBal|EndBal|Bal|Int|Prin|Sharpe|NonOp|WACC|NPV|IRR|MIRR|FCF|PV|FV|PMT|PVA|FVA|BP|RP|HV|CIF|COF|CF|DPB|PB|DY|CGY|CV|EV|[DPVbgrwFIMNTσρα])_(?:\{[^}]+\}|[A-Za-z0-9,+−-]+)|[A-Za-z][\u0302\u0304]|σ²)(?![A-Za-z0-9_])/g;

function isSafeResidualMath(token: string): boolean {
  // Guard against matching ordinary snake_case words like `step_one` or long identifiers
  const subIdx = token.indexOf('_');
  if (subIdx > -1) {
    const sub = token.slice(subIdx + 1).replace(/[{}]/g, '');
    if (sub.length > 10 && !sub.includes(',')) return false;
  }
  return true;
}

/**
 * Renders plain prose with inline KaTeX for any math symbols (no tooltips/click cards).
 * Ideal inside tooltips, pinned cards, variable descriptions, table cells, and exam rules.
 */
export const MathOnlyText = memo(function MathOnlyText({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const nodes = useMemo(() => {
    if (!text || !/[\u0302\u0304_σρα²]|E\[/.test(text)) {
      return [text];
    }
    const out: (string | { latex: string; key: number })[] = [];
    let lastIdx = 0;
    let key = 0;
    RESIDUAL_MATH_REGEX.lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = RESIDUAL_MATH_REGEX.exec(text)) !== null) {
      const tok = match[1];
      if (!isSafeResidualMath(tok)) continue;
      const latex = proseSymbolToLatex(tok);
      if (!latex) continue;
      if (match.index > lastIdx) {
        out.push(text.slice(lastIdx, match.index));
      }
      out.push({ latex, key: key++ });
      lastIdx = RESIDUAL_MATH_REGEX.lastIndex;
    }
    if (lastIdx < text.length) {
      out.push(text.slice(lastIdx));
    }
    return out;
  }, [text]);

  return (
    <span className={className}>
      {nodes.map((node, i) =>
        typeof node === 'string' ? (
          <span key={i}>{node}</span>
        ) : (
          <InlineMath key={`m-${node.key}`} latex={node.latex} variant="prose" />
        )
      )}
    </span>
  );
});

/**
 * Renders a GlossaryEntry's symbol using exact KaTeX whenever the entry has math notation,
 * ensuring the chip/tooltip/card symbol looks identical to the equation above it.
 */
const GlossaryTermLabel = memo(function GlossaryTermLabel({
  entry,
  variant = 'chip',
}: {
  entry: GlossaryEntry;
  variant?: 'chip' | 'prose';
}) {
  const latex = entry.latex ?? proseSymbolToLatex(entry.term);
  if (latex) {
    return <InlineMath latex={latex} variant={variant} />;
  }
  return <span className="font-mono font-bold">{entry.term}</span>;
});

function GlossaryFormulaBadge({
  entry,
  className = '',
}: {
  entry: GlossaryEntry;
  className?: string;
}) {
  if (!entry.formula) return null;
  if (entry.formulaLatex) {
    return (
      <span className={`inline-block ${className}`}>
        <InlineMath latex={entry.formulaLatex} variant="formula" />
      </span>
    );
  }
  return (
    <code className={`inline-block font-mono ${className}`}>
      <MathOnlyText text={entry.formula} />
    </code>
  );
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
        <span className="px-1.5 py-0.5 rounded bg-indigo-500/30 text-indigo-200 inline-flex items-baseline">
          <GlossaryTermLabel entry={tip.entry} variant="chip" />
        </span>
        <strong className="font-semibold text-white">
          <MathOnlyText text={tip.entry.fullForm} />
        </strong>
      </span>
      <span className="block text-[11.5px] text-zinc-200 leading-relaxed">
        <MathOnlyText text={tip.entry.definition} />
      </span>
      {tip.entry.formula && (
        <GlossaryFormulaBadge
          entry={tip.entry}
          className="mt-0.5 px-1.5 py-0.5 rounded bg-white/10 text-[10.5px] text-emerald-300"
        />
      )}
    </span>,
    document.body
  );
}

/**
 * Renders prose with instant Quick-Tip popovers (via event delegation + portal)
 * and click-to-pin cards for every finance abbreviation, Greek symbol, and notation.
 * Mathematical symbols render via inline KaTeX so they look identical to display equations.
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
          return <MathOnlyText key={idx} text={part.value} />;
        }
        const tokenLatex = proseSymbolToLatex(part.value);
        return (
          <span
            key={idx}
            data-gterm={part.entry.term}
            role={interactiveClick ? 'button' : undefined}
            tabIndex={interactiveClick ? 0 : undefined}
            className="inline border-b border-dotted border-indigo-500/75 dark:border-indigo-400/75 hover:text-indigo-700 dark:hover:text-indigo-300 hover:bg-indigo-50/75 dark:hover:bg-indigo-500/15 rounded-[2px] font-medium cursor-help transition-colors"
          >
            {tokenLatex ? (
              <InlineMath latex={tokenLatex} variant="prose" />
            ) : (
              part.value
            )}
          </span>
        );
      })}

      {hoverTip && <QuickTipPopover tip={hoverTip} />}

      {interactiveClick && activeTerm && (
        <span className="block mt-2 p-3 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-500/30 text-xs sm:text-[13px] text-[#1C1917] dark:text-[#EAEDF3] leading-relaxed">
          <span className="flex items-center justify-between gap-2 mb-1">
            <strong className="font-semibold text-indigo-800 dark:text-indigo-300 inline-flex flex-wrap items-baseline gap-1">
              <GlossaryTermLabel entry={activeTerm} variant="chip" />
              <span>=</span>
              <MathOnlyText text={activeTerm.fullForm} />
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
            <MathOnlyText text={activeTerm.definition} />
          </span>
          {activeTerm.formula && (
            <GlossaryFormulaBadge
              entry={activeTerm}
              className="mt-1.5 px-2 py-0.5 rounded bg-white dark:bg-[#14171F] border border-indigo-200/80 dark:border-indigo-500/25 text-[11px] text-emerald-800 dark:text-emerald-300"
            />
          )}
        </span>
      )}
    </span>
  );
});

/**
 * Compact 1-line Quick-Tip chip strip rendered locally right below dense blocks
 * (prompts, walkthrough scenarios, formulas, or prose blocks) for only the symbols/abbreviations used there.
 * Renders every symbol in exact KaTeX matching the display equation above.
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
              <span className="text-indigo-700 dark:text-indigo-300 font-semibold">
                <GlossaryTermLabel entry={entry} variant="chip" />
              </span>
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
            <strong className="font-semibold text-indigo-800 dark:text-indigo-300 inline-flex flex-wrap items-baseline gap-1">
              <GlossaryTermLabel entry={selected} variant="chip" />
              <span>—</span>
              <MathOnlyText text={selected.fullForm} />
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
            <MathOnlyText text={selected.definition} />
          </p>
          {selected.formula && (
            <GlossaryFormulaBadge
              entry={selected}
              className="px-2 py-0.5 rounded bg-white dark:bg-[#14171F] border border-indigo-200/80 dark:border-indigo-500/25 text-[11px] text-emerald-800 dark:text-emerald-300"
            />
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
