import katex from 'katex';

const KATEX_CACHE_LIMIT = 900;
const katexHtmlCache = new Map<string, string>();

export function renderKatexCached(latex: string, display: boolean): string {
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

const TEXT_SUBSCRIPT_WORDS = new Set([
  'NOM',
  'PER',
  'AT',
  'due',
  'ord',
  'real',
  'cross',
  'op',
  'Costs',
  'Perp',
  'Uneven',
  'Grow',
  'old',
  'new',
  'target',
  'super',
  'semi',
  'qtr',
  'hist',
  'sold',
  'bought',
  'added',
  'total',
  'HT',
  'Coll',
  'Kish',
  'Mudd',
  'Beale',
  'Foley',
  'Bartman',
  'Rey',
  'Keller',
  'Avg',
  'avg',
  'judg',
  'approx',
  'disc',
  'eq',
  'ind',
  'div',
  'net',
  'Low',
  'High',
  'DCF',
  'HRI',
  'LRI',
  'HU',
  'WM',
  'WY',
  'Payback',
]);

const TEXT_BASE_WORDS = new Set([
  'Est.',
  'Sharpe',
  'Cov',
  'BegBal',
  'EndBal',
  'Bal',
  'Int',
  'Prin',
  'EFF%',
  'EFF',
  'NonOp',
  'WACC',
  'NPV',
  'IRR',
  'MIRR',
  'FCF',
  'PVIFA',
  'FVIFA',
  'PVA',
  'FVA',
  'PMT',
  'PV',
  'FV',
  'PB',
  'DPB',
  'SD',
  'CV',
]);

// Subscripts that should render as italicized math letters (e.g. r_{RF} vs r_{\text{AT}}),
// matching the equations in Brigham & Houston data modules.
const ITALIC_SUBSCRIPTS = new Set([
  'RF', 'RE', 'AB', 'FCF', 'N', 'M', 'A', 'B', 'C', 'D', 'L', 'R', 'S', 'X', 'Y',
  'i', 'j', 'k', 'n', 'p', 'q', 's', 't', 'd', 'c', 'e', 'g',
  '0', '1', '2', '3', '4', '5', '12',
]);

function formatSubscriptPart(raw: string): string {
  const cleaned = raw.replace(/−/g, '-').replace(/^\{\s*|\s*\}$/g, '');
  if (cleaned.includes(',')) {
    return cleaned
      .split(',')
      .map((p) => formatSubscriptPart(p.trim()))
      .join(',');
  }
  if (/^[0-9+\-*/()]+$/.test(cleaned)) return cleaned;
  if (cleaned === 'N+1' || cleaned === 't-1' || cleaned === 'N-t' || cleaned === 'k+1') return cleaned;
  if (ITALIC_SUBSCRIPTS.has(cleaned)) return cleaned;
  if (TEXT_SUBSCRIPT_WORDS.has(cleaned)) return `\\text{${cleaned}}`;
  if (cleaned.length === 1 && /^[A-Za-z]$/.test(cleaned)) return cleaned;
  return cleaned;
}

function normalizeSymbolAtom(atom: string): string {
  // Handle combining hat (\u0302) and macron (\u0304)
  let out = atom
    .replace(/([A-Za-z])\u0302/g, '\\hat{$1}')
    .replace(/([A-Za-z])\u0304/g, '\\bar{$1}')
    .replace(/σ(?=[A-Za-z])/g, '\\sigma ')
    .replace(/σ/g, '\\sigma')
    .replace(/ρ(?=[A-Za-z])/g, '\\rho ')
    .replace(/ρ/g, '\\rho')
    .replace(/α(?=[A-Za-z])/g, '\\alpha ')
    .replace(/α/g, '\\alpha')
    .replace(/Δ(?=[A-Za-z])/g, '\\Delta ')
    .replace(/Δ/g, '\\Delta')
    .replace(/Σ(?=[A-Za-z])/g, '\\sum ')
    .replace(/Σ/g, '\\sum')
    .replace(/√(?=[A-Za-z])/g, '\\sqrt ')
    .replace(/√/g, '\\sqrt')
    .replace(/−/g, '-')
    .replace(/²/g, '^2')
    .replace(/≈(?=[A-Za-z])/g, '\\approx ')
    .replace(/≈/g, '\\approx')
    .replace(/↔(?=[A-Za-z])/g, '\\leftrightarrow ')
    .replace(/↔/g, '\\leftrightarrow')
    .replace(/·(?=[A-Za-z])/g, '\\cdot ')
    .replace(/·/g, '\\cdot')
    .replace(/×(?=[A-Za-z])/g, '\\times ')
    .replace(/×/g, '\\times')
    .replace(/÷(?=[A-Za-z])/g, '\\div ')
    .replace(/÷/g, '\\div');

  // Escape literal %
  out = out.replace(/(?<!\\)%/g, '\\%');

  // Wrap Est. prefix nicely
  out = out.replace(/Est\.\s*/g, '\\text{Est. }');

  // Wrap known multi-letter text base identifiers with subscript/standalone
  out = out.replace(/EFF\\%/g, '\\text{EFF\\%}');
  out = out.replace(
    /\b(BegBal|EndBal|Bal|Int|Prin|Sharpe|NonOp|WACC|NPV|IRR|MIRR)(?=_|\b)/g,
    '\\text{$1}'
  );

  // Format subscripts: _{...} or _word
  out = out.replace(/_(\{[^}]+\}|[A-Za-z0-9,+\\-]+(?:\/[0-9]+)?)/g, (_m, sub: string) => {
    const inner = formatSubscriptPart(sub);
    return inner.length === 1 ? `_${inner}` : `_{${inner}}`;
  });

  // Handle r* -> r^*
  out = out.replace(/r\*/g, 'r^*');

  return out;
}

/**
 * Converts a plain-text math symbol or short expression (like `r̂_i`, `σ_p`, `r_RF`,
 * `I_NOM`, `P̂_0`, `CF_t`, `E[r_p]`, `ρ_12`) into KaTeX LaTeX so it renders identically
 * to display equations. Returns null for plain English acronyms like `CAPM`, `NPV`, `WACC`.
 */
export function proseSymbolToLatex(raw: string): string | null {
  const s = raw.trim();
  if (!s) return null;

  // Detect whether this token genuinely contains math notation
  const hasMath =
    /[\u0302\u0304_σραΔ²^*≈↔]/.test(s) ||
    /^E\[/.test(s) ||
    s === 'Est. σ' ||
    /^r\*/.test(s);

  if (!hasMath) return null;

  // Handle E[...] notation such as E[r_HT], E[r_p], E[r]
  if (/^E\[(.+)\]$/.test(s)) {
    const inner = s.slice(2, -1);
    return `E[${normalizeSymbolAtom(inner)}]`;
  }

  // Don't accidentally treat plain snake_case words if passed in
  if (TEXT_BASE_WORDS.has(s)) return null;

  return normalizeSymbolAtom(s);
}
