import type { CheatSheetCard } from '../../types';

export interface ManualGuideRow {
  topic: string;
  manualMethod: string;
  trapToWatch: string;
}

export const MANUAL_SOLVING_ROWS: ManualGuideRow[] = [
  {
    topic: 'Lump Sums (FV, PV, I, N)',
    manualMethod: 'FV = PV(1+I)^N  |  PV = FV/(1+I)^N  |  I = (FV/PV)^(1/N) - 1  |  N = ln(FV/PV) / ln(1+I)',
    trapToWatch: 'Do not divide total growth % by N—always solve compound growth using the N-th root or ln().',
  },
  {
    topic: 'Annuities (Ordinary vs. Due)',
    manualMethod: 'PVIFA = [1 - (1+I)^(-N)] / I  |  FVIFA = [(1+I)^N - 1] / I  |  If start-of-period (Due): multiply by (1+I)',
    trapToWatch: 'Always confirm whether payments happen at END (t=1..N) or START (t=0..N-1) before solving!',
  },
  {
    topic: 'Non-Annual Compounding & EAR',
    manualMethod: 'Periodic rate I_per = I_nom / M; Periods = Years × M; EAR = (1 + I_nom/M)^M - 1',
    trapToWatch: 'Never mix annual payments with subannual nominal rates—match rate period to payment spacing or use EAR!',
  },
  {
    topic: 'Loan Amortization (By Hand)',
    manualMethod: '1) PMT = Loan / PVIFA(I_per, N)  2) Int_t = BegBal_t × I_per  3) Prin_t = PMT - Int_t  4) EndBal = BegBal - Prin_t',
    trapToWatch: 'Interest is deducted FIRST from fixed PMT; remaining dollars shrink principal each period.',
  },
  {
    topic: 'Bond YTM (Manual Shortcut + Interp.)',
    manualMethod: 'Approx YTM = [INT + (M - V_B)/N] / [(M + 2V_B)/3]; test 2 bracketing rates r1, r2 & linearly interpolate; semiannual × 2!',
    trapToWatch: 'For semiannual coupons: use N_total = 2×Yrs and half-year INT, solve half-year YTM, then DOUBLE (×2) before (1 - T)!',
  },
  {
    topic: 'Uneven CFs, NPV & Manual IRR',
    manualMethod: 'NPV = Sum[ CF_t / (1+r)^t ] term-by-term; solve 2-yr IRR via quadratic formula or test r1, r2 where NPV switches sign and interpolate',
    trapToWatch: 'Linear interpolation formula: IRR ≈ r1 + [NPV1 / (NPV1 - NPV2)] × (r2 - r1). Never use IRR for mutually exclusive conflicts!',
  },
  {
    topic: 'Sample SD (T - 1) & Historical Beta',
    manualMethod: 'S = sqrt[ Sum(r_t - r_avg)^2 / (T - 1) ]  |  b_i = Sum[(r_i - avg_i)(r_M - avg_M)] / Sum[(r_M - avg_M)^2]',
    trapToWatch: 'Divide historical squared deviations by (T - 1), NOT T! State probability SD uses P_i directly (no division by n-1).',
  },
];

export const CHEAT_SHEET_CARDS: CheatSheetCard[] = [
  {
    id: 'cs-tvm',
    title: 'Time Value of Money & Compounding',
    badge: 'Syllabus Ch 5 · 16e Ch 4',
    chapterRef: 'Ch 4',
    description:
      'Lump sums, ordinary vs. start-of-period annuities, perpetuities, EAR vs. APR, loan amortization, and Fisher real conversion.',
    formulas: [
      { label: 'Single Payment & Inverse Forms', latex: 'FV_N = PV(1+I)^N \\qquad PV = \\frac{FV_N}{(1+I)^N} \\qquad I = \\left(\\frac{FV_N}{PV}\\right)^{1/N}-1 \\qquad N = \\frac{\\ln(FV_N/PV)}{\\ln(1+I)}' },
      { label: 'Ordinary Annuity (Period-End)', latex: 'PVA_N = PMT\\left[\\frac{1 - (1+I)^{-N}}{I}\\right], \\quad FVA_N = PMT\\left[\\frac{(1+I)^N - 1}{I}\\right]' },
      { label: 'Annuity Due (Period-Start) & Perpetuity', latex: 'PVA_{\\text{Due}} = PVA_{\\text{Ord}}(1+I), \\quad FVA_{\\text{Due}} = FVA_{\\text{Ord}}(1+I), \\quad PV_{\\text{Perp}} = \\frac{PMT}{I}' },
      { label: 'Subannual Compounding & EAR', latex: 'FV_N = PV\\left(1+\\frac{I_{\\text{NOM}}}{M}\\right)^{MN}, \\quad EAR = \\left(1+\\frac{I_{\\text{NOM}}}{M}\\right)^M - 1, \\quad r_{\\text{real}} = \\frac{1+I}{1+g}-1' },
    ],
    formulaLabPage: {
      chapterPage: 1,
      label: 'Open Ch 1 Page in Formula Lab',
    },
  },
  {
    id: 'cs-risk-capm',
    title: 'Risk, Diversification, Beta & CAPM (SML)',
    badge: 'Syllabus Ch 8 · 16e Ch 6',
    chapterRef: 'Ch 6',
    description:
      'Discrete state distributions, historical sample SD (T-1), manual covariance/beta, portfolio beta, and CAPM required return.',
    formulas: [
      { label: 'Discrete Mean, SD & CV', latex: '\\hat{r} = \\sum P_i r_i, \\quad \\sigma = \\sqrt{\\sum P_i(r_i - \\hat{r})^2}, \\quad CV = \\frac{\\sigma}{\\hat{r}}' },
      { label: 'Historical Mean & Sample SD (T-1)', latex: '\\bar{r} = \\frac{1}{T}\\sum r_t, \\quad S = \\sqrt{\\frac{\\sum (r_t - \\bar{r})^2}{T-1}}' },
      { label: 'Covariance Slope Beta & Portfolio Beta', latex: 'b_i = \\frac{\\sum(r_{i,t}-\\bar{r}_i)(r_{M,t}-\\bar{r}_M)}{\\sum(r_{M,t}-\\bar{r}_M)^2} = \\frac{\\sigma_i}{\\sigma_M}\\rho_{i,M}, \\quad b_p = \\sum w_i b_i' },
      { label: 'CAPM / Security Market Line', latex: 'r_i = r_{RF} + (r_M - r_{RF})b_i = r_{RF} + (RP_M)b_i' },
    ],
    formulaLabPage: {
      chapterPage: 2,
      label: 'Open Ch 2 Page in Formula Lab',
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
      { label: 'Gordon Model & Total Return', latex: '\\hat{P}_0 = \\frac{D_1}{r_s - g_L} = \\frac{D_0(1+g_L)}{r_s - g_L}, \\quad \\hat{r}_s = \\frac{D_1}{P_0} + g_L' },
      { label: 'Multistage & Preferred', latex: '\\hat{P}_T = \\frac{D_T(1+g_L)}{r_s - g_L}, \\quad V_{ps} = \\frac{D_{ps}}{r_{ps}}' },
      { label: 'Corporate Operations & Horizon Value', latex: 'V_{op} = \\sum_{t=1}^T \\frac{FCF_t}{(1+\\text{WACC})^t} + \\frac{HV_T}{(1+\\text{WACC})^T}, \\quad HV_T = \\frac{FCF_T(1+g_L)}{\\text{WACC}-g_L}' },
      { label: 'Entity-to-Share Equity Bridge', latex: '\\hat{P}_0 = \\frac{V_{op} + \\text{NonOp Assets} - \\text{Debt} - \\text{Preferred}}{\\text{Common Shares}}' },
    ],
    formulaLabPage: {
      chapterPage: 3,
      label: 'Open Ch 3 Page in Formula Lab',
    },
  },
  {
    id: 'cs-wacc',
    title: 'Cost of Capital (WACC) & Flotation Costs',
    badge: 'Syllabus Ch 10 · 16e Ch 9',
    chapterRef: 'Ch 9',
    description:
      'Target market-value weights (exclude AP & accruals!), after-tax debt, preferred with flotation, and 3 equity methods.',
    formulas: [
      { label: 'Target WACC & Manual Bond YTM', latex: '\\text{WACC} = w_d r_d(1-T) + w_{std} r_{std}(1-T) + w_{ps} r_{ps} + w_s r_s, \\quad r_{d,\\text{approx}} = \\frac{INT + (M-V_B)/N}{(M+2V_B)/3}' },
      { label: 'Preferred & New Equity Flotation', latex: 'r_{ps} = \\frac{D_{ps}}{P_{ps}(1-F)}, \\quad r_e = \\frac{D_1}{P_0(1-F)} + g_L' },
      { label: 'Retention Growth & Own-Bond+RP', latex: 'g = (1 - \\text{Payout})(ROE), \\quad r_s = r_d + RP_{\\text{judgmental}}' },
    ],
    formulaLabPage: {
      chapterPage: 4,
      label: 'Open Ch 4 Page in Formula Lab',
    },
  },
  {
    id: 'cs-capbud',
    title: 'Capital Budgeting Criteria & Unequal Lives',
    badge: 'Syllabus Ch 11 · 16e Ch 10',
    chapterRef: 'Ch 10',
    description:
      'NPV, manual IRR interpolation, MIRR, Profitability Index, Payback, Discounted Payback, Crossover Rate, and EAA.',
    formulas: [
      { label: 'NPV & Profitability Index', latex: '\\text{NPV} = \\sum_{t=0}^N \\frac{CF_t}{(1+r)^t}, \\quad \\text{PI} = \\frac{\\sum_{t=1}^N CF_t/(1+r)^t}{|CF_0|}' },
      { label: 'Manual IRR Interpolation & MIRR', latex: '\\text{IRR} \\approx r_1 + \\frac{\\text{NPV}_1}{\\text{NPV}_1 - \\text{NPV}_2}(r_2 - r_1), \\quad \\text{MIRR} = \\left(\\frac{\\sum CIF_t(1+r)^{N-t}}{\\sum |COF_t|/(1+r)^t}\\right)^{1/N} - 1' },
      { label: 'Equivalent Annual Annuity', latex: '\\text{EAA} = \\frac{\\text{NPV}}{\\left[\\frac{1-(1+r)^{-N}}{r}\\right]}' },
    ],
    formulaLabPage: {
      chapterPage: 5,
      label: 'Open Ch 5 Page in Formula Lab',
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
