import { memo, useMemo } from 'react';
import 'katex/dist/katex.min.css';
import { renderKatexCached } from '../utils/katexRender';

interface InlineMathProps {
  latex: string;
  className?: string;
  variant?: 'prose' | 'chip' | 'formula';
}

const VARIANT_CLASS: Record<NonNullable<InlineMathProps['variant']>, string> = {
  prose: 'inline-math',
  chip: 'inline-math-chip',
  formula: 'inline-math-formula',
};

/**
 * Lightweight inline KaTeX renderer that inherits surrounding text color
 * so symbols in prose, chips, tooltips, and legends match display equations exactly.
 */
export const InlineMath = memo(function InlineMath({
  latex,
  className = '',
  variant = 'prose',
}: InlineMathProps) {
  const html = useMemo(() => renderKatexCached(latex, false), [latex]);
  return (
    <span
      className={`${VARIANT_CLASS[variant]} ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
});
