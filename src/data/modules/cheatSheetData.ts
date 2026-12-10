import type { CheatSheetCard } from '../../types';

export interface CalculatorGuideRow {
  topic: string;
  keystrokes: string;
  trapToWatch: string;
}

export const CALCULATOR_CHECKLIST_ROWS: CalculatorGuideRow[] = [
  {
    topic: 'Lump Sum / Annuity (TVM)',
    keystrokes: 'Set END or BGN → Enter N, I/Y, PV, PMT, FV (outflows negative!) → CPT target',
    trapToWatch: 'Clear TVM (2nd CLR TVM) and check BGN indicator before EVERY question.',
  },
  {
    topic: 'Non-Annual Compounding',
    keystrokes: 'N = Years × M; I/Y = Nominal / M; OR 2nd ICONV (NOM, C/Y → CPT EFF)',
    trapToWatch: 'Never mix annual PMT with monthly I/Y! Convert to EAR when payment ≠ compounding freq.',
  },
  {
    topic: 'Loan Amortization',
    keystrokes: 'Solve PMT in TVM → 2nd AMORT → P1=1, P2=1 (or 1..12) → BAL, PRN, INT',
    trapToWatch: 'INT is always BegBalance × I_PER; principal paid = PMT - INT.',
  },
  {
    topic: 'Uneven CF / NPV / IRR / Stock PT',
    keystrokes: 'CF → 2nd CLR WORK → CF0 → C01..C0n (at T: D_T + P_T!) → NPV (I, CPT) / IRR (CPT)',
    trapToWatch: 'Do NOT forget CF0 = 0 for pure dividend streams; for Project CF0 put negative outlay!',
  },
  {
    topic: 'Bond YTM → After-Tax Debt',
    keystrokes: 'Semiannual bond: N = Yrs×2, PV = -Price, PMT = Coupon/2, FV = 1000 → CPT I/Y × 2',
    trapToWatch: 'Multiply semiannual I/Y by 2 for nominal r_d, THEN multiply by (1 - T).',
  },
  {
    topic: 'Historical SD & Beta (STDEV / Cov)',
    keystrokes: '2nd DATA → enter X=Market, Y=Stock → 2nd STAT (LIN) → Sx (T-1!), b (slope?)',
    trapToWatch: 'Use sample SD (Sx, divisor T-1), NEVER population σx (divisor T)!',
  },
];

export const CHEAT_SHEET_CARDS: CheatSheetCard[] = [
  {
    id: 'cs-tvm',
    title: 'Time Value of Money & Compounding',
    badge: 'Syllabus Ch 5 · 16e Ch 4',
    chapterRef: 'Ch 4',
    description:
      'Lump sums, ordinary vs. due annuities, perpetuities, EAR vs. APR, and real growing-annuity conversion.',
    formulas: [
      { label: 'Single Payment', latex: 'FV_N = PV(1+I)^N \\qquad PV = \\frac{FV_N}{(1+I)^N}' },
      { label: 'Ordinary Annuity (END)', latex: 'PVA_N = PMT\\left[\\frac{1 - (1+I)^{-N}}{I}\\right], \\quad FVA_N = PMT\\left[\\frac{(1+I)^N - 1}{I}\\right]' },
      { label: 'Annuity Due (BGN) & Perpetuity', latex: 'PVA_{\\text{Due}} = PVA_{\\text{Ord}}(1+I), \\quad FVA_{\\text{Due}} = FVA_{\\text{Ord}}(1+I), \\quad PV_{\\text{Perp}} = \\frac{PMT}{I}' },
      { label: 'Non-Annual & EAR', latex: 'FV_N = PV\\left(1+\\frac{I_{\\text{NOM}}}{M}\\right)^{MN}, \\quad EAR = \\left(1+\\frac{I_{\\text{NOM}}}{M}\\right)^M - 1' },
    ],
    calcPreset: {
      tab: 'tvm',
      label: 'Load Ch 4 ST-1b in Calc',
      payload: { n: 12, iy: 8, pv: -1000, pmt: 0, fv: 0, py: 4, bgn: false },
    },
  },
  {
    id: 'cs-risk-capm',
    title: 'Risk, Diversification, Beta & CAPM (SML)',
    badge: 'Syllabus Ch 8 · 16e Ch 6',
    chapterRef: 'Ch 6',
    description:
      'Discrete state distributions, sample standard deviation (T-1), beta, portfolio beta, and SML required return.',
    formulas: [
      { label: 'Discrete Mean & SD', latex: '\\hat{r} = \\sum P_i r_i, \\quad \\sigma = \\sqrt{\\sum P_i(r_i - \\hat{r})^2}, \\quad CV = \\frac{\\sigma}{\\hat{r}}' },
      { label: 'Historical Mean & Sample SD', latex: '\\bar{r} = \\frac{1}{T}\\sum r_t, \\quad S = \\sqrt{\\frac{\\sum (r_t - \\bar{r})^2}{T-1}}' },
      { label: 'Beta & Portfolio Beta', latex: 'b_i = \\frac{\\text{Cov}(r_i,r_M)}{\\sigma_M^2} = \\frac{\\sigma_i}{\\sigma_M}\\rho_{i,M}, \\quad b_p = \\sum w_i b_i' },
      { label: 'CAPM / SML', latex: 'r_i = r_{RF} + (r_M - r_{RF})b_i = r_{RF} + (RP_M)b_i' },
    ],
    calcPreset: {
      tab: 'wacc',
      label: 'Load CAPM in Calc',
      payload: { rf: 6, rpm: 5, beta: 1.3 },
    },
  },
  {
    id: 'cs-stocks-fcf',
    title: 'Stocks, Preferred Stock & Corporate FCF Valuation',
    badge: 'Syllabus Ch 9 · 16e Ch 7',
    chapterRef: 'Ch 7',
    description:
      'Gordon constant growth, multistage horizon price P_T, dividend/capital gains yields, preferred stock, and FCF entity valuation.',
    formulas: [
      { label: 'Gordon Model & Return', latex: '\\hat{P}_0 = \\frac{D_1}{r_s - g_L} = \\frac{D_0(1+g_L)}{r_s - g_L}, \\quad \\hat{r}_s = \\frac{D_1}{P_0} + g_L' },
      { label: 'Multistage & Preferred', latex: '\\hat{P}_T = \\frac{D_T(1+g_L)}{r_s - g_L}, \\quad V_{ps} = \\frac{D_{ps}}{r_{ps}}' },
      { label: 'Corporate Operations & Horizon', latex: 'V_{op} = \\sum_{t=1}^T \\frac{FCF_t}{(1+\\text{WACC})^t} + \\frac{HV_T}{(1+\\text{WACC})^T}, \\quad HV_T = \\frac{FCF_T(1+g_L)}{\\text{WACC}-g_L}' },
      { label: 'Equity Bridge', latex: '\\hat{P}_0 = \\frac{V_{op} + \\text{NonOp Assets} - \\text{Debt} - \\text{Preferred}}{\\text{Common Shares}}' },
    ],
  },
  {
    id: 'cs-wacc',
    title: 'Cost of Capital (WACC) & Flotation Costs',
    badge: 'Syllabus Ch 10 · 16e Ch 9',
    chapterRef: 'Ch 9',
    description:
      'Target market-value weights (exclude AP & accruals!), after-tax debt, preferred with flotation, and 3 equity methods.',
    formulas: [
      { label: 'Target WACC', latex: '\\text{WACC} = w_d r_d(1-T) + w_{std} r_{std}(1-T) + w_{ps} r_{ps} + w_s r_s' },
      { label: 'Preferred & New Equity Flotation', latex: 'r_{ps} = \\frac{D_{ps}}{P_{ps}(1-F)}, \\quad r_e = \\frac{D_1}{P_0(1-F)} + g_L' },
      { label: 'Retention Growth & Own-Bond+RP', latex: 'g = (1 - \\text{Payout})(ROE), \\quad r_s = r_d + RP_{\\text{judgmental}}' },
    ],
    calcPreset: {
      tab: 'wacc',
      label: 'Load MicroDrive WACC',
      payload: { rf: 5.6, rpm: 6, beta: 1.2, wd: 24, rd: 9.67, tax: 25, wps: 2, rps: 7.15, ws: 74 },
    },
  },
  {
    id: 'cs-capbud',
    title: 'Capital Budgeting Criteria & Unequal Lives',
    badge: 'Syllabus Ch 11 · 16e Ch 10',
    chapterRef: 'Ch 10',
    description:
      'NPV, IRR, MIRR, Profitability Index, Payback, Discounted Payback, Crossover Rate, and EAA.',
    formulas: [
      { label: 'NPV & Profitability Index', latex: '\\text{NPV} = \\sum_{t=0}^N \\frac{CF_t}{(1+r)^t}, \\quad \\text{PI} = \\frac{\\sum_{t=1}^N CF_t/(1+r)^t}{|CF_0|}' },
      { label: 'MIRR & Crossover Rate', latex: '\\text{MIRR} = \\left(\\frac{\\sum CIF_t(1+r)^{N-t}}{\\sum |COF_t|/(1+r)^t}\\right)^{1/N} - 1, \\quad r_{\\text{cross}} = \\text{IRR}(CF_A - CF_B)' },
      { label: 'Equivalent Annual Annuity', latex: '\\text{EAA} = \\frac{\\text{NPV}}{\\left[\\frac{1-(1+r)^{-N}}{r}\\right]}' },
    ],
    calcPreset: {
      tab: 'cf',
      label: 'Load GPC Project L in Calc',
      payload: { wacc: 10, cfs: [-10000, 1600, 2364, 2469, 8400] },
    },
  },
  {
    id: 'cs-tcja',
    title: '2017 TCJA Tax, NOWC, FCF & Ratio Rules',
    badge: '16e Ch 2–3 & 11A',
    chapterRef: 'Ch 2–3',
    description:
      'Statutory corporate tax provisions, Net Operating Working Capital, Free Cash Flow, ROIC, and DuPont ROE.',
    formulas: [
      { label: 'NOWC & Free Cash Flow', latex: '\\text{NOWC} = (\\text{Cash}+\\text{AR}+\\text{Inv}) - (\\text{AP}+\\text{Accruals}), \\quad \\text{FCF} = \\text{EBIT}(1-T) - \\Delta\\text{OpCap}' },
      { label: 'TCJA Caps & Exclusion', latex: 'T = 21\\% \\text{ flat}, \\; \\text{Int Cap} = 30\\%\\text{ EBIT/EBITDA}, \\; \\text{NOL Cap} = 80\\%, \\; \\text{Div Tax} = 10.5\\%' },
      { label: 'Inventory Turnover & DuPont', latex: '\\text{Inv TO}_{16e} = \\frac{\\text{COGS}}{\\text{Inv}} \\;(\\text{or }\\frac{\\text{Sales}}{\\text{Inv}}), \\quad ROE = \\frac{NI}{\\text{Sales}} \\times \\frac{\\text{Sales}}{TA} \\times \\frac{TA}{E}' },
    ],
  },
];
