export interface GlossaryEntry {
  term: string;
  aliases?: string[];
  fullForm: string;
  definition: string;
  formula?: string;
}

export const FINANCE_GLOSSARY: GlossaryEntry[] = [
  // Risk & Return / CAPM
  {
    term: 'CV',
    fullForm: 'Coefficient of Variation',
    definition:
      'Measures standalone risk per unit of expected return. Useful when comparing two investments that have different expected returns — lower CV means better risk-adjusted efficiency.',
    formula: 'CV = σ / r̂ (Standard Deviation ÷ Expected Return)',
  },
  {
    term: 'SD',
    aliases: ['σ'],
    fullForm: 'Standard Deviation',
    definition:
      'Measures total standalone volatility (how widely actual returns scatter around the average return). Use N for probability distributions and (N − 1) for historical sample data.',
    formula: 'σ = √[Σ P_i(r_i − r̂)²]  or  √[Σ (r_t − r̄)² / (N − 1)]',
  },
  {
    term: 'Sharpe',
    fullForm: 'Sharpe Ratio',
    definition:
      'Measures excess return earned above the risk-free rate per unit of total risk (standard deviation). Higher Sharpe ratio means superior risk-adjusted performance.',
    formula: 'Sharpe Ratio = (r̄ − r_RF) / σ',
  },
  {
    term: 'CAPM',
    fullForm: 'Capital Asset Pricing Model',
    definition:
      'Equilibrium model linking a stock’s required return to its systematic market risk (Beta). Only non-diversifiable market risk is rewarded.',
    formula: 'r_i = r_RF + b_i(r_M − r_RF) = r_RF + b_i(RP_M)',
  },
  {
    term: 'SML',
    fullForm: 'Security Market Line',
    definition:
      'Graphical plot of the CAPM equation showing Required Return (vertical axis) against Beta (horizontal axis). Its y-intercept is r_RF and its slope is the Market Risk Premium (RP_M).',
    formula: 'r_i = r_RF + (RP_M) · b_i',
  },
  {
    term: 'RP_M',
    aliases: ['RPM'],
    fullForm: 'Market Risk Premium',
    definition:
      'The extra return investors demand over the risk-free rate for holding an average-risk stock (b = 1.0). Never confuse r_M (total market return) with RP_M = (r_M − r_RF).',
    formula: 'RP_M = r_M − r_RF',
  },
  {
    term: 'r_RF',
    fullForm: 'Risk-Free Rate',
    definition:
      'Return on a default-free government security (such as a U.S. Treasury bill/bond), composed of the real risk-free rate plus expected inflation.',
  },
  {
    term: 'EMH',
    fullForm: 'Efficient Markets Hypothesis',
    definition:
      'Theory stating that stock prices rapidly reflect all available information (Weak: past prices; Semistrong: all public info; Strong: all public + private info), making consistent risk-adjusted outperformance unlikely.',
  },

  // Time Value of Money
  {
    term: 'TVM',
    fullForm: 'Time Value of Money',
    definition:
      'Core finance principle that a dollar received today is worth more than a dollar received in the future because today’s dollar can be invested to earn compound interest.',
  },
  {
    term: 'PV',
    fullForm: 'Present Value',
    definition:
      'The value today (at t = 0) of a future cash flow or stream of cash flows discounted back at the opportunity cost rate.',
    formula: 'PV = FV_N / (1 + I)^N',
  },
  {
    term: 'FV',
    fullForm: 'Future Value',
    definition:
      'The amount an investment today (or a series of payments) will grow to at a future date after earning compound interest.',
    formula: 'FV_N = PV(1 + I)^N',
  },
  {
    term: 'PMT',
    fullForm: 'Periodic Payment',
    definition:
      'Equal dollar cash flow paid or received each period in an annuity or amortized loan.',
  },
  {
    term: 'PVA',
    aliases: ['PVIFA'],
    fullForm: 'Present Value of an Annuity (PVIFA = Annuity PV Factor)',
    definition:
      'Total value today of N equal periodic payments. Multiply ordinary PVA by (1 + I) if payments occur at the beginning of each period (Annuity Due).',
    formula: 'PVA_ord = PMT × [1 − (1 + I)^−N] / I',
  },
  {
    term: 'FVA',
    aliases: ['FVIFA'],
    fullForm: 'Future Value of an Annuity (FVIFA = Annuity FV Factor)',
    definition:
      'Accumulated value at period N of N equal periodic payments. Multiply ordinary FVA by (1 + I) for an Annuity Due.',
    formula: 'FVA_ord = PMT × [(1 + I)^N − 1] / I',
  },
  {
    term: 'EFF%',
    aliases: ['EAR'],
    fullForm: 'Effective Annual Rate (EAR / EFF%)',
    definition:
      'The true annual compound interest rate earned or paid after accounting for intra-year compounding (semiannual, quarterly, monthly, daily). Always compare loans/accounts using EFF%.',
    formula: 'EFF% = (1 + I_NOM / M)^M − 1',
  },
  {
    term: 'APR',
    aliases: ['I_NOM'],
    fullForm: 'Annual Percentage Rate (Nominal Quoted Rate)',
    definition:
      'The stated annual interest rate before intra-year compounding (= Periodic Rate × M). Do not plug APR directly into subannual timelines without dividing by M.',
    formula: 'APR = I_NOM = I_PER × M',
  },
  {
    term: 'I_PER',
    fullForm: 'Periodic Interest Rate',
    definition:
      'The actual interest rate applied during each single compounding period (month, quarter, half-year).',
    formula: 'I_PER = I_NOM / M',
  },

  // Taxes, Statements, FCF & Ratios
  {
    term: 'NOWC',
    fullForm: 'Net Operating Working Capital',
    definition:
      'Investor-funded short-term working capital needed to run operations. Excludes spontaneous supplier credit (Accounts Payable & Accruals), short-term Notes Payable, and any Excess Cash.',
    formula: 'NOWC = Operating CA − (Accounts Payable + Accruals)',
  },
  {
    term: 'NWC',
    fullForm: 'Net Working Capital (GAAP Accounting)',
    definition:
      'Total Current Assets minus Total Current Liabilities (which includes Notes Payable). Different from NOWC because Notes Payable is excluded from NOWC.',
    formula: 'NWC = Total CA − Total CL',
  },
  {
    term: 'NOPAT',
    fullForm: 'Net Operating Profit After Taxes',
    definition:
      'The after-tax operating profit a firm would earn if it had zero debt (no interest deduction), isolating core business profitability.',
    formula: 'NOPAT = EBIT × (1 − T)',
  },
  {
    term: 'FCF',
    fullForm: 'Free Cash Flow',
    definition:
      'Cash flow actually available for distribution to all investors (bondholders and stockholders) after paying operating taxes and funding required new fixed and working capital.',
    formula: 'FCF = EBIT(1 − T) − ΔNOWC − ΔNFA',
  },
  {
    term: 'EBIT',
    fullForm: 'Earnings Before Interest and Taxes (Operating Income)',
    definition:
      'Operating profit earned from core business operations before subtracting interest expense and corporate income taxes.',
  },
  {
    term: 'EBITDA',
    fullForm: 'Earnings Before Interest, Taxes, Depreciation & Amortization',
    definition:
      'Operating cash proxy before non-cash depreciation/amortization, interest, and taxes; widely used in EV/EBITDA valuation multiples.',
  },
  {
    term: 'EBT',
    fullForm: 'Earnings Before Taxes (Taxable Income)',
    definition:
      'Profit remaining after deducting interest expense from EBIT, directly subject to corporate income taxes.',
    formula: 'EBT = EBIT − Interest = Net Income / (1 − T)',
  },
  {
    term: 'ROIC',
    fullForm: 'Return on Invested Capital',
    definition:
      'After-tax operating return earned on all investor-supplied capital (Notes Payable + Long-Term Debt + Preferred + Common Equity). Value is created only when ROIC > WACC.',
    formula: 'ROIC = NOPAT / Total Invested Capital',
  },
  {
    term: 'EVA',
    fullForm: 'Economic Value Added',
    definition:
      'Single-year dollar economic profit after deducting the full dollar cost of all invested capital (both debt and equity).',
    formula: 'EVA = EBIT(1 − T) − (Total Invested Capital × WACC)',
  },
  {
    term: 'MVA',
    fullForm: 'Market Value Added',
    definition:
      'Cumulative shareholder wealth created above total book equity contributed by investors.',
    formula: 'MVA = (Shares × Stock Price) − Book Common Equity',
  },
  {
    term: 'ROE',
    fullForm: 'Return on Equity',
    definition:
      'Net income generated per dollar of common stockholders’ book equity. Decomposed by the DuPont identity into Profit Margin × Total Assets Turnover × Equity Multiplier.',
    formula: 'ROE = Net Income / Common Equity = PM × TAT × EM',
  },
  {
    term: 'ROA',
    fullForm: 'Return on Assets',
    definition:
      'Net income generated per dollar of total firm assets.',
    formula: 'ROA = Net Income / Total Assets = PM × TAT',
  },
  {
    term: 'BEP',
    fullForm: 'Basic Earning Power Ratio',
    definition:
      'Measures the raw operating earning power of a firm’s assets before the distorting effects of debt leverage and taxes.',
    formula: 'BEP = EBIT / Total Assets',
  },
  {
    term: 'TAT',
    aliases: ['TATO'],
    fullForm: 'Total Assets Turnover',
    definition:
      'Measures how many dollars of sales are generated for each dollar of total assets.',
    formula: 'TAT = Sales / Total Assets',
  },
  {
    term: 'EM',
    fullForm: 'Equity Multiplier',
    definition:
      'Financial leverage multiplier in the DuPont equation showing total assets per dollar of common equity.',
    formula: 'EM = Total Assets / Common Equity',
  },
  {
    term: 'PM',
    fullForm: 'Profit Margin',
    definition:
      'Percentage of each sales dollar that remains as Net Income after all expenses, interest, and taxes.',
    formula: 'PM = Net Income / Sales',
  },
  {
    term: 'DSO',
    fullForm: 'Days Sales Outstanding',
    definition:
      'Average number of days it takes to collect cash after making a credit sale (365-day year in Brigham & Houston 15e).',
    formula: 'DSO = Accounts Receivable / (Annual Sales / 365)',
  },
  {
    term: 'EV',
    fullForm: 'Enterprise Value',
    definition:
      'Total market value of a firm’s operating business (Equity Market Cap + Total Debt − Cash & Equivalents).',
    formula: 'EV = Market Cap + Notes Payable + Long-Term Debt − Cash',
  },
  {
    term: 'NOL',
    fullForm: 'Net Operating Loss',
    definition:
      'Negative taxable income in a given year. In 15e, corporations carry NOLs back 2 years for an immediate tax refund and forward up to 20 years.',
  },
  {
    term: 'AP',
    fullForm: 'Accounts Payable',
    definition:
      'Spontaneous trade credit owed to suppliers. Subtracted inside NOWC and therefore EXCLUDED from WACC capital weights.',
  },
  {
    term: 'AR',
    fullForm: 'Accounts Receivable',
    definition:
      'Uncollected customer credit sales included in Operating Current Assets.',
  },
  {
    term: 'NFA',
    fullForm: 'Net Fixed Assets (Net Plant & Equipment)',
    definition:
      'Long-term operating property, plant, and equipment net of accumulated depreciation.',
  },
  {
    term: 'EPS',
    fullForm: 'Earnings Per Share',
    definition:
      'Net income available to common stockholders divided by the number of common shares outstanding.',
    formula: 'EPS = Net Income / Common Shares',
  },
  {
    term: 'P/E',
    fullForm: 'Price-to-Earnings Ratio',
    definition:
      'Stock market price per dollar of earnings per share, reflecting investor growth expectations and risk.',
    formula: 'P/E = Price per Share / EPS',
  },
  {
    term: 'M/B',
    fullForm: 'Market-to-Book Ratio',
    definition:
      'Stock market price divided by book value per share (Book Equity ÷ Shares).',
    formula: 'M/B = P_0 / BVPS',
  },

  // Stocks, Corporate Valuation & Cost of Capital
  {
    term: 'DDM',
    fullForm: 'Dividend Discount Model (Gordon Growth Model)',
    definition:
      'Intrinsic stock valuation model pricing a common share as the present value of all expected future dividends discounted at r_s.',
    formula: 'P_0 = D_1 / (r_s − g)',
  },
  {
    term: 'WACC',
    fullForm: 'Weighted Average Cost of Capital',
    definition:
      'The blended after-tax marginal cost of all investor-supplied capital (Debt, Preferred Stock, and Common Equity) used as the hurdle rate for Corporate Valuation and Capital Budgeting.',
    formula: 'WACC = w_d·r_d(1 − T) + w_p·r_p + w_c·r_s',
  },
  {
    term: 'YTM',
    fullForm: 'Yield to Maturity',
    definition:
      'The current market required annual return on a firm’s bonds (used as pre-tax r_d in WACC — never use the old coupon rate!).',
  },
  {
    term: 'V_op',
    aliases: ['Vop'],
    fullForm: 'Value of Operations',
    definition:
      'Present value of a firm’s expected future Free Cash Flows (and Horizon Value) discounted at WACC.',
    formula: 'V_op = Σ FCF_t/(1 + WACC)^t + HV_N/(1 + WACC)^N',
  },
  {
    term: 'HV',
    fullForm: 'Horizon Value (Continuing / Terminal Value)',
    definition:
      'The lump-sum value at the end of the explicit forecast period (Year N) of all cash flows growing at constant rate g from Year N+1 forever.',
    formula: 'HV_N = FCF_N(1 + g) / (WACC − g)  or  P_N = D_N(1 + g) / (r_s − g)',
  },
  {
    term: 'BP_RE',
    fullForm: 'Retained Earnings Breakpoint',
    definition:
      'Total new capital budget a firm can finance before running out of internal Retained Earnings and having to issue new external stock (which raises WACC due to flotation cost F).',
    formula: 'BP_RE = Expected Retained Earnings / w_c',
  },

  // Capital Budgeting
  {
    term: 'NPV',
    fullForm: 'Net Present Value',
    definition:
      'Present value of all future project cash inflows minus initial investment cost, discounted at WACC. Directly measures dollar shareholder wealth created; always wins mutually exclusive conflicts.',
    formula: 'NPV = Σ CF_t / (1 + WACC)^t',
  },
  {
    term: 'IRR',
    fullForm: 'Internal Rate of Return',
    definition:
      'The discount rate that forces a project’s NPV to equal exactly $0. Can fail on mutually exclusive scale/timing conflicts or give multiple IRRs on non-normal cash flows.',
    formula: 'Σ CF_t / (1 + IRR)^t = 0',
  },
  {
    term: 'MIRR',
    fullForm: 'Modified Internal Rate of Return',
    definition:
      'Superior percentage return metric that discounts all negative cash outflows to t = 0 at WACC, compounds all positive cash inflows to Year N at WACC (Terminal Value), and solves the single implied growth rate.',
    formula: 'PV_costs = TV_inflows / (1 + MIRR)^N  →  MIRR = (TV / PV_costs)^(1/N) − 1',
  },
  {
    term: 'PI',
    fullForm: 'Profitability Index',
    definition:
      'Present value of future cash inflows divided by initial cost (1 + NPV / |CF_0|). Measures bang-for-the-buck per dollar invested.',
    formula: 'PI = PV(Future Cash Flows) / Initial Cost',
  },
  {
    term: 'EAA',
    fullForm: 'Equivalent Annual Annuity',
    definition:
      'Converts a project’s NPV into an equivalent constant annual cash flow over its life so projects with UNEQUAL lives (e.g., 2-yr vs. 4-yr machines) can be compared fairly.',
    formula: 'EAA = NPV / PVIFA(WACC, N)',
  },
  {
    term: 'MACRS',
    fullForm: 'Modified Accelerated Cost Recovery System',
    definition:
      'IRS tax depreciation schedule allowing accelerated front-loaded depreciation deductions (half-year convention in 15e Appendix 12A) that create early tax shields.',
  },
  {
    term: 'BVPS',
    fullForm: 'Book Value Per Share',
    definition:
      'Accounting book value of common equity divided by number of common shares outstanding.',
    formula: 'BVPS = Total Common Equity / Shares Outstanding',
  },
  {
    term: 'CAGR',
    fullForm: 'Compound Annual Growth Rate',
    definition:
      'The true geometric annual growth rate over N years accounting for compounding each year (never divide total % growth by N).',
    formula: 'CAGR = (FV / PV)^(1/N) − 1',
  },
  {
    term: 'r_s',
    fullForm: 'Cost of Internal Common Equity (Retained Earnings)',
    definition:
      'Required rate of return on existing common stock / retained earnings (computed via CAPM, DCF D_1/P_0 + g, or Bond-Yield + Risk Premium).',
  },
  {
    term: 'r_e',
    fullForm: 'Cost of Newly Issued External Common Stock',
    definition:
      'Cost of issuing brand-new common shares after deducting underwriting flotation fee F from the share price.',
    formula: 'r_e = D_1 / [P_0(1 − F)] + g',
  },
  {
    term: 'r_d',
    fullForm: 'Pre-Tax Cost of Debt (Bond Yield to Maturity)',
    definition:
      'Current market yield to maturity on new corporate debt before applying the corporate interest tax shield (1 − T).',
  },
  {
    term: 'r_p',
    fullForm: 'Cost of Preferred Stock',
    definition:
      'Preferred dividend divided by net preferred share proceeds P_p(1 − F). Preferred dividends receive NO corporate tax shield.',
    formula: 'r_p = D_p / [P_p(1 − F_p)]',
  },
];

// Fast lookup map by lowercase term and alias
export const GLOSSARY_MAP: Record<string, GlossaryEntry> = {};
for (const entry of FINANCE_GLOSSARY) {
  GLOSSARY_MAP[entry.term.toLowerCase()] = entry;
  for (const alias of entry.aliases ?? []) {
    GLOSSARY_MAP[alias.toLowerCase()] = entry;
  }
}

const MATCHABLE_TERMS = Array.from(
  new Set(
    FINANCE_GLOSSARY.flatMap((e) => [e.term, ...(e.aliases ?? [])])
  )
)
  .filter((t) => t.length >= 2 && /^[A-Za-z0-9_/%-]+$/.test(t))
  .sort((a, b) => b.length - a.length);

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const TERM_REGEX = new RegExp(
  `(?<![A-Za-z0-9_])(${MATCHABLE_TERMS.map(escapeRegex).join('|')})(?![A-Za-z0-9_])`,
  'g'
);

/**
 * Extracts unique glossary entries mentioned anywhere inside a block of text.
 */
export function extractGlossaryTermsFromText(text: string): GlossaryEntry[] {
  const seen = new Set<string>();
  const found: GlossaryEntry[] = [];
  if (!text) return found;

  let match: RegExpExecArray | null;
  TERM_REGEX.lastIndex = 0;
  while ((match = TERM_REGEX.exec(text)) !== null) {
    const key = match[1].toLowerCase();
    const entry = GLOSSARY_MAP[key];
    if (entry && !seen.has(entry.term)) {
      seen.add(entry.term);
      found.push(entry);
    }
  }
  return found;
}
