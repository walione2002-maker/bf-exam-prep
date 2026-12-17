import { useMemo } from 'react';
import katex from 'katex';
import { extractGlossaryEntriesFromLatex } from '../data/glossary';
import { QuickTipChips } from './GlossaryText';

interface MathBlockProps {
  latex: string;
  display?: boolean;
  className?: string;
  /** Shows a compact inline symbol quick-key right below display equations (default: same as display). */
  showQuickTips?: boolean;
}

export function MathBlock({
  latex,
  display = true,
  className = '',
  showQuickTips,
}: MathBlockProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: display,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return latex;
    }
  }, [latex, display]);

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
}
