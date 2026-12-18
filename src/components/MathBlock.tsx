import { memo, useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { extractGlossaryEntriesFromLatex } from '../data/glossary';
import { QuickTipChips } from './GlossaryText';

interface MathBlockProps {
  latex: string;
  display?: boolean;
  className?: string;
  /** Shows a compact inline symbol quick-key right below display equations (default: same as display). */
  showQuickTips?: boolean;
}

const KATEX_CACHE_LIMIT = 600;
const katexHtmlCache = new Map<string, string>();

function renderKatexCached(latex: string, display: boolean): string {
  const key = `${display ? 'D' : 'I'}:${latex}`;
  const cached = katexHtmlCache.get(key);
  if (cached !== undefined) return cached;

  let rendered: string;
  try {
    rendered = katex.renderToString(latex, {
      displayMode: display,
      throwOnError: false,
      strict: false,
    });
  } catch {
    rendered = latex;
  }

  if (katexHtmlCache.size >= KATEX_CACHE_LIMIT) {
    const oldest = katexHtmlCache.keys().next().value;
    if (oldest !== undefined) katexHtmlCache.delete(oldest);
  }
  katexHtmlCache.set(key, rendered);
  return rendered;
}

export const MathBlock = memo(function MathBlock({
  latex,
  display = true,
  className = '',
  showQuickTips,
}: MathBlockProps) {
  const html = useMemo(() => renderKatexCached(latex, display), [latex, display]);

  const shouldShowTips = showQuickTips ?? display;
  const formulaSymbols = useMemo(
    () => (shouldShowTips ? extractGlossaryEntriesFromLatex(latex) : []),
    [shouldShowTips, latex]
  );

  if (!display || formulaSymbols.length === 0) {
    return (
      <span
        className={className}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <div className="space-y-2">
      <div
        className={`overflow-x-auto ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <div className="pt-2 border-t border-[#EDE9DF]/90 dark:border-[#242938]/90">
        <QuickTipChips entries={formulaSymbols} label="Symbols" />
      </div>
    </div>
  );
});
