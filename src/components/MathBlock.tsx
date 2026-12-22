import { memo, useMemo } from 'react';
import 'katex/dist/katex.min.css';
import { extractGlossaryEntriesFromLatex } from '../data/glossary';
import { renderKatexCached } from '../utils/katexRender';
import { QuickTipChips } from './GlossaryText';

interface MathBlockProps {
  latex: string;
  display?: boolean;
  className?: string;
  /** Shows a compact inline symbol quick-key right below display equations (default: same as display). */
  showQuickTips?: boolean;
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
