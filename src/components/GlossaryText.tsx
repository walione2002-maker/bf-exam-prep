import { useMemo, useState } from 'react';
import { BookText, ChevronDown, ChevronUp } from 'lucide-react';
import {
  extractGlossaryTermsFromText,
  GLOSSARY_MAP,
  type GlossaryEntry,
} from '../data/glossary';

/**
 * Renders prose with interactive definitions for abbreviations/terms like CV, SD, WACC, NOWC, etc.
 * Hovering shows native title tooltip; clicking toggles an inline definition chip right below or inline.
 */
export function GlossaryText({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const [activeTerm, setActiveTerm] = useState<GlossaryEntry | null>(null);

  const parts = useMemo(() => {
    const terms = extractGlossaryTermsFromText(text);
    if (terms.length === 0) return [{ kind: 'text' as const, value: text }];

    const tokens = Array.from(
      new Set(terms.flatMap((t) => [t.term, ...(t.aliases ?? [])]))
    )
      .filter((t) => t.length >= 2 && /^[A-Za-z0-9_/%-]+$/.test(t))
      .sort((a, b) => b.length - a.length)
      .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

    if (tokens.length === 0) return [{ kind: 'text' as const, value: text }];

    const regex = new RegExp(
      `(?<![A-Za-z0-9_])(${tokens.join('|')})(?![A-Za-z0-9_])`,
      'g'
    );
    const out: Array<
      | { kind: 'text'; value: string }
      | { kind: 'term'; value: string; entry: GlossaryEntry }
    > = [];
    let lastIdx = 0;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIdx) {
        out.push({ kind: 'text', value: text.slice(lastIdx, match.index) });
      }
      const entry = GLOSSARY_MAP[match[1].toLowerCase()];
      if (entry) {
        out.push({ kind: 'term', value: match[1], entry });
      } else {
        out.push({ kind: 'text', value: match[1] });
      }
      lastIdx = regex.lastIndex;
    }
    if (lastIdx < text.length) {
      out.push({ kind: 'text', value: text.slice(lastIdx) });
    }
    return out;
  }, [text]);

  return (
    <span className={className}>
      {parts.map((part, idx) =>
        part.kind === 'text' ? (
          <span key={idx}>{part.value}</span>
        ) : (
          <button
            key={idx}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveTerm((prev) =>
                prev?.term === part.entry.term ? null : part.entry
              );
            }}
            title={`${part.entry.fullForm}: ${part.entry.definition}`}
            className="inline underline decoration-dotted decoration-indigo-500/70 dark:decoration-indigo-400/70 underline-offset-3 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium cursor-help"
          >
            {part.value}
          </button>
        )
      )}
      {activeTerm && (
        <span className="block mt-2 p-3 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/25 border border-indigo-200 dark:border-indigo-500/30 text-xs sm:text-[13px] text-[#1C1917] dark:text-[#EAEDF3] leading-relaxed">
          <span className="flex items-center justify-between gap-2 mb-1">
            <strong className="font-semibold text-indigo-800 dark:text-indigo-300">
              {activeTerm.term} — {activeTerm.fullForm}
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
            <code className="inline-block mt-1.5 px-2 py-0.5 rounded bg-white dark:bg-[#14171F] border border-indigo-200/80 dark:border-indigo-500/25 font-mono text-[11px] text-indigo-800 dark:text-indigo-300">
              {activeTerm.formula}
            </code>
          )}
        </span>
      )}
    </span>
  );
}

/**
 * Automatically lists all abbreviations & technical terms appearing in a chapter/topic
 * with their full forms, definitions, and formulas so students never get lost on acronyms like CV, SD, BEP, etc.
 */
export function KeyTermsDefinitionsBox({
  sourceText,
  title = 'Key Terms & Definitions (Full Forms)',
  defaultOpen = true,
}: {
  sourceText: string;
  title?: string;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const terms = useMemo(() => extractGlossaryTermsFromText(sourceText), [sourceText]);

  if (terms.length === 0) return null;

  return (
    <div className="rounded-xl bg-[#FBF9F5] dark:bg-[#13161E] border border-[#E6E1D6] dark:border-[#282E3D] overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-[#F3EFE6]/60 dark:hover:bg-[#191D28] transition-colors cursor-pointer"
      >
        <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
          <BookText className="w-3.5 h-3.5 shrink-0" />
          <span>
            {title} ({terms.length})
          </span>
        </span>
        {open ? (
          <ChevronUp className="w-4 h-4 text-[#78716C]" />
        ) : (
          <ChevronDown className="w-4 h-4 text-[#78716C]" />
        )}
      </button>

      {open && (
        <div className="px-4 pb-4 pt-1 border-t border-[#EDE9DF] dark:border-[#242938] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {terms.map((t) => (
            <div
              key={t.term}
              className="p-3 rounded-lg bg-white dark:bg-[#181C25] border border-[#E6E1D6] dark:border-[#282E3D] space-y-1"
            >
              <div className="flex flex-wrap items-baseline gap-1.5">
                <code className="px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-500/15 font-mono text-xs font-bold text-indigo-800 dark:text-indigo-300">
                  {t.term}
                </code>
                <span className="text-xs font-semibold text-[#1C1917] dark:text-[#EAEDF3]">
                  = {t.fullForm}
                </span>
              </div>
              <p className="text-xs text-[#57534E] dark:text-[#A1A7B5] leading-relaxed">
                {t.definition}
              </p>
              {t.formula && (
                <div className="text-[11px] font-mono text-emerald-800 dark:text-emerald-300 pt-0.5">
                  {t.formula}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
