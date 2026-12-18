import type { NumericalInputPart } from '../types';

export function formatPartValue(part: NumericalInputPart): string {
  const decimals = part.decimals ?? 2;
  const formatted = part.expected.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  if (part.unit === '$') return `$${formatted}`;
  if (part.unit === '$M') return `$${formatted}M`;
  if (part.unit === '%') return `${formatted}%`;
  if (part.unit) return `${formatted} ${part.unit}`;
  return formatted;
}
