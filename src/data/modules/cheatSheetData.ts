import type { CheatSheetCard } from '../../types';

export interface ManualGuideRow {
  topic: string;
  manualMethod: string;
  trapToWatch: string;
}

export interface InterrelatedFormulaTwin {
  id: string;
  title: string;
  chapters: string;
  memoryTrick: string;
  latex: string;
  whyIdentical: string;
}

export const INTERRELATED_FORMULA_TWINS: InterrelatedFormulaTwin[] = [
  {
    id: 'twin-lump',
    title: 'Lump Sum FV ↔ PV (Just Flip +N to −N)',
    chapters: 'Ch 5',
    memoryTrick: 'Memorize FV = PV(1 + I)^N → flip exponent +N to −N to get PV!',
    latex: 'FV_N = PV(1 + I)^{+N} \\quad\\Longleftrightarrow\\quad PV = FV_N(1 + I)^{-N} = \\frac{FV_N}{(1 + I)^N}',
    whyIdentical: 'Solving the exact same base power for I gives (FV/PV)^(1/N) − 1, and for N gives ln(FV/PV)/ln(1 + I).',
  },
  {
    id: 'twin-annuity',
    title: 'Annuity FVA ↔ PVA (Friend’s −N Twin & FVA / (1+I)^N)',
    chapters: 'Ch 5',
    memoryTrick: 'Take FVA, swap +N → −N (with −I on bottom, or flip numerator to 1 − (1+I)^−N), OR divide FVA by (1+I)^N!',
    latex: 'FVA_N = PMT\\left[\\frac{(1+I)^{+N}-1}{+I}\\right] \\;\\Longleftrightarrow\\; PVA_N = PMT\\left[\\frac{(1+I)^{-N}-1}{-I}\\right] = PMT\\left[\\frac{1-(1+I)^{-N}}{I}\\right] = \\frac{FVA_N}{(1+I)^N}',
    whyIdentical: 'Factoring (1+I)^−N out of [(1+I)^N − 1]/I turns it directly into [1 − (1+I)^−N]/I — zero difference in answer!',
  },
  {
    id: 'twin-due-perp',
    title: 'Ordinary ↔ Annuity Due ↔ Perpetuity (×(1+I) & N → ∞)',
    chapters: 'Ch 5 → Ch 9',
    memoryTrick: 'Add (1+I) for Beginning-of-Period (Due); let N → ∞ to erase (1+I)^−N into Perpetuity PMT / I!',
    latex: 'PVA_{\\text{due}} = PVA_{\\text{ord}}(1+I), \\quad FVA_{\\text{due}} = FVA_{\\text{ord}}(1+I), \\quad \\lim_{N\\to\\infty} PVA_{\\text{ord}} = \\frac{PMT}{I}',
    whyIdentical: 'Every Due payment shifts 1 period left (+I% extra value). Infinite N makes (1+I)^−∞ = 0, leaving PMT/I.',
  },
  {
    id: 'twin-pmt-eaa',
    title: 'Loan PMT ↔ Remaining Balance ↔ Capital Budgeting EAA',
    chapters: 'Ch 5 ↔ Ch 12-7',
    memoryTrick: 'Divide ANY lump sum or NPV by PVIFA(r, n) = [1 − (1+r)^−n]/r to spread it into equal annual payments!',
    latex: 'PMT = \\frac{\\text{Loan}}{\\text{PVIFA}(I, N)}, \\qquad \\text{Bal}_t = PMT\\times\\text{PVIFA}(I, N-t), \\qquad \\text{EAA} = \\frac{\\text{NPV}_{1\\text{-cycle}}}{\\text{PVIFA}(\\text{WACC}, n)}',
    whyIdentical: 'Amortized loan payments and EAA are the exact same equation converting a Year-0 PV into an n-year level annuity.',
  },
  {
    id: 'twin-gordon-family',
    title: 'One Perpetuity Fraction → Preferred, Gordon Stock, HV_N & DCF r_s',
    chapters: 'Ch 5, 9 & 10',
    memoryTrick: 'One master equation CF_1 / (r − g) powers Preferred (g = 0), Common P_0, Horizon HV_N, AND WACC r_s!',
    latex: '\\frac{D_p}{r_p - 0} \\;\\Big|\\; \\hat{P}_0 = \\frac{D_1}{r_s - g} \\;\\Big|\\; HV_N = \\frac{FCF_{N+1}}{\\text{WACC} - g_{FCF}} \\;\\Longleftrightarrow\\; r_s = \\frac{D_1}{P_0} + g',
    whyIdentical: 'Swap g = 0 for preferred, shift 0 → N for Horizon Value, swap D → FCF for corporate V_op, or isolate r_s for WACC!',
  },
  {
    id: 'twin-flotation',
    title: 'Flotation Cost Twin (Just Swap P → P(1 − F) Everywhere)',
    chapters: 'Ch 10',
    memoryTrick: 'Never change g or (1 − T): simply reduce issuing price P by underwriting fee fraction (1 − F)!',
    latex: 'r_p = \\frac{D_p}{P_p} \\to \\frac{D_p}{P_p(1-F)} \\qquad\\Big|\\qquad r_s = \\frac{D_1}{P_0} + g \\to r_e = \\frac{D_1}{P_0(1-F)} + g',
    whyIdentical: 'Net proceeds per share equal P(1 − F); investors still expect the exact same dividends D_1 and growth g.',
  },
  {
    id: 'twin-eff-cagr-mirr',
    title: 'Rate Power Twins: Lump-Sum CAGR ↔ MIRR & APR ↔ EFF%',
    chapters: 'Ch 5 ↔ Ch 11',
    memoryTrick: 'MIRR is literally Ch 5 CAGR [(FV/PV)^(1/N) − 1]! APR ↔ EFF% simply swaps +M ↔ 1/M!',
    latex: '\\text{MIRR} = \\left(\\frac{TV}{PV_{\\text{Costs}}}\\right)^{1/N} - 1 \\;\\equiv\\; I = \\left(\\frac{FV_N}{PV}\\right)^{1/N} - 1 \\qquad\\Big|\\qquad \\text{EFF\\%} = \\left(1+\\frac{I_{\\text{NOM}}}{M}\\right)^{M}-1 \\;\\Leftrightarrow\\; I_{\\text{NOM}} = M\\left[(1+\\text{EFF\\%})^{1/M}-1\\right]',
    whyIdentical: 'Both CAGR and MIRR find the single compound rate linking a Year-0 PV to a Year-N FV.',
  },
  {
    id: 'twin-risk-eva',
    title: 'Linear Risk Sums (r̂_p ↔ b_p) & Profit Twins (EVA ↔ ROIC & FCF)',
    chapters: 'Ch 3, 4 & 8',
    memoryTrick: 'Expectations & Betas use Σ w_i x_i; EVA = (ROIC − WACC) × Capital; ROE = ROA × Equity Multiplier!',
    latex: '\\hat{r}_p = \\sum w_i\\hat{r}_i \\;\\leftrightarrow\\; b_p = \\sum w_i b_i \\qquad\\Big|\\qquad \\text{EVA} = (\\text{ROIC} - \\text{WACC})\\times\\text{Capital}',
    whyIdentical: 'Since NOPAT = ROIC × Capital, NOPAT − Capital×WACC factors cleanly into (ROIC − WACC) × Capital.',
  },
];

export const MANUAL_SOLVING_ROWS: ManualGuideRow[] = [
  {
    topic: 'Lump Sums (FV, PV, I, N)',
    manualMethod: 'FV = PV(1+I)^N  |  PV = FV/(1+I)^N  |  I = (FV/PV)^(1/N) - 1  |  N = ln(FV/PV) / ln(1+I)',
    trapToWatch: 'Do not divide total growth % by N—always solve compound growth using the N-th root or ln().',
  },
  {
    topic: 'Annuities (Ordinary vs. Due)',
    manualMethod: 'FVIFA = [(1+I)^N − 1]/I  |  PVIFA (−N Twin) = [(1+I)^(-N) − 1]/(−I) = [1 − (1+I)^(-N)]/I = FVIFA/(1+I)^N  |  Due: × (1+I)',
    trapToWatch: 'Same FV formula! Flip +N to −N with −I (or write 1 − (1+I)^−N), or divide FVA by (1+I)^N. Check END (t=1..N) vs START (t=0..N-1)!',
  },
  {
    topic: 'Nonannual Compounding & EFF%',
    manualMethod: 'Periodic rate I_PER = I_NOM / M; Periods = N × M; EFF% = (1 + I_NOM/M)^M - 1.0',
    trapToWatch: 'Never mix annual payments with subannual nominal rates—match rate period to payment spacing or use EFF%!',
  },
  {
    topic: 'Loan Amortization (By Hand)',
    manualMethod: '1) PMT = Loan / PVIFA(I_PER, N)  2) Int_t = BegBal_t × I_PER  3) Prin_t = PMT - Int_t  4) EndBal = BegBal - Prin_t',
    trapToWatch: 'Interest is deducted FIRST from fixed PMT; remaining dollars reduce principal each period (Sec. 5-18).',
  },
  {
    topic: 'Bond YTM (Manual Shortcut + Interp.)',
    manualMethod: 'Approx YTM = [INT + (M - V_B)/N] / [(M + 2V_B)/3]; test 2 bracketing rates r1, r2 & linearly interpolate; semiannual × 2!',
    trapToWatch: 'For semiannual bonds: use 2N periods and INT/2, solve periodic rate, then DOUBLE (×2) before multiplying by (1 - T)!',
  },
  {
    topic: 'Uneven CFs, NPV & Manual IRR',
    manualMethod: 'NPV = Sum[ CF_t / (1+r)^t ] term-by-term; solve 2-yr IRR via quadratic formula or test r1, r2 where NPV flips sign and interpolate',
    trapToWatch: 'Linear interpolation formula: IRR ≈ r1 + [NPV1 / (NPV1 - NPV2)] × (r2 - r1). Below Crossover Rate, obey NPV!',
  },
  {
    topic: 'Est. σ (N - 1), Sharpe & Beta',
    manualMethod: 'Est. σ = sqrt[ Sum(r_t - r_avg)^2 / (N - 1) ]  |  Sharpe = (Return - r_RF)/σ  |  b_i = (σ_i/σ_M)ρ',
    trapToWatch: 'Divide historical squared deviations by (N - 1), NOT N (Eq. 8.2a)! Discrete state SD multiplies directly by P_i.',
  },
];

export const CHEAT_SHEET_CARDS: CheatSheetCard[] = [
  {
    id: 'cs-tvm',
    title: 'Time Value of Money & Compounding',
    badge: 'Syllabus Ch 5 · 15e Ch 5',
    chapterRef: 'Ch 5',
    description:
      'Lump sums, ordinary vs. start-of-period annuities, perpetuities, EFF% (EAR) vs. APR, loan amortization, and growing/inflation streams.',
    formulas: [
      { label: 'Single Payment (+N ↔ −N) & Inverse Forms', latex: 'FV_N = PV(1+I)^{+N} \\quad\\Longleftrightarrow\\quad PV = FV_N(1+I)^{-N} \\qquad I = \\left(\\frac{FV_N}{PV}\\right)^{1/N}-1 \\qquad N = \\frac{\\ln(FV_N/PV)}{\\ln(1+I)}' },
      { label: 'Ordinary Annuity (−N Mirror Twin & PV = FV/(1+I)^N)', latex: 'FVA_N = PMT\\left[\\frac{(1+I)^{+N} - 1}{+I}\\right] \\;\\Longleftrightarrow\\; PVA_N = PMT\\left[\\frac{(1+I)^{-N} - 1}{-I}\\right] = PMT\\left[\\frac{1 - (1+I)^{-N}}{I}\\right] = \\frac{FVA_N}{(1+I)^N}' },
      { label: 'Annuity Due & Perpetuity (N → ∞ Limit)', latex: 'PVA_{\\text{due}} = PVA_{\\text{ord}}(1+I), \\quad FVA_{\\text{due}} = FVA_{\\text{ord}}(1+I), \\quad PV_{\\text{Perp}} = \\lim_{N\\to\\infty} PVA_{\\text{ord}} = \\frac{PMT}{I}' },
      { label: 'APR ↔ EFF% (+M ↔ 1/M Inverse) & Real Rate', latex: '\\text{EFF\\%} = \\left(1+\\frac{I_{\\text{NOM}}}{M}\\right)^M - 1 \\;\\Longleftrightarrow\\; I_{\\text{NOM}} = M\\left[(1+\\text{EFF\\%})^{1/M}-1\\right], \\quad r_{\\text{real}} = \\frac{1+I}{1+g}-1' },
    ],
    formulaLabPage: {
      chapterPage: 1,
      label: 'Open Ch 5 Page in Formula Lab',
    },
  },
  {
    id: 'cs-risk-capm',
    title: 'Risk, Sharpe Ratio, Beta & CAPM (SML)',
    badge: 'Syllabus Ch 8 · 15e Ch 8 (+ Ch 2-7)',
    chapterRef: 'Ch 8',
    description:
      'Discrete state distributions, historical Est. σ (N−1), CV, Sharpe Ratio, Portfolio Beta, CAPM required return, SML shifts, and Fama-French/EMH.',
    formulas: [
      { label: 'Discrete Mean, SD, CV & Sharpe', latex: '\\hat{r} = \\sum P_i r_i, \\quad \\sigma = \\sqrt{\\sum (r_i - \\hat{r})^2 P_i}, \\quad CV = \\frac{\\sigma}{\\hat{r}}, \\quad \\text{Sharpe} = \\frac{\\text{Return} - r_{RF}}{\\sigma}' },
      { label: 'Historical Mean & Est. σ (N−1)', latex: '\\bar{r}_{\\text{Avg}} = \\frac{1}{N}\\sum r_t, \\quad \\text{Est. } \\sigma = \\sqrt{\\frac{\\sum (r_t - \\bar{r}_{\\text{Avg}})^2}{N-1}}' },
      { label: 'Beta, Two-Asset σ_p & Portfolio Beta', latex: 'b_i = \\frac{\\sum(r_{i,t}-\\bar{r}_i)(r_{M,t}-\\bar{r}_M)}{\\sum(r_{M,t}-\\bar{r}_M)^2} = \\left(\\frac{\\sigma_i}{\\sigma_M}\\right)\\rho_{i,M}, \\quad b_p = \\sum w_i b_i' },
      { label: 'CAPM / Security Market Line', latex: 'r_i = r_{RF} + (r_M - r_{RF})b_i = r_{RF} + (RP_M)b_i' },
    ],
    formulaLabPage: {
      chapterPage: 2,
      label: 'Open Ch 8 Page in Formula Lab',
    },
  },
  {
    id: 'cs-stocks-fcf',
    title: 'Stocks, Preferred Stock & Corporate Valuation Model',
    badge: 'Syllabus Ch 9 · 15e Ch 9',
    chapterRef: 'Ch 9',
    description:
      'Gordon constant growth, dividend + capital gains yield, retention g, nonconstant horizon value P_N, preferred stock, and Allied FCF corporate model.',
    formulas: [
      { label: 'Gordon Model & Total Return', latex: '\\hat{P}_0 = \\frac{D_1}{r_s - g} = \\frac{D_0(1+g)}{r_s - g}, \\quad \\hat{r}_s = \\frac{D_1}{P_0} + g, \\quad g = (1 - \\text{Payout})ROE' },
      { label: 'Nonconstant Horizon & Preferred', latex: '\\hat{P}_N = \\frac{D_N(1+g)}{r_s - g}, \\quad V_p = \\frac{D_p}{r_p}, \\quad \\hat{r}_p = \\frac{D_p}{V_p}' },
      { label: 'Corporate Operations & Horizon Value', latex: 'V_{\\text{op}} = \\sum_{t=1}^N \\frac{FCF_t}{(1+\\text{WACC})^t} + \\frac{HV_N}{(1+\\text{WACC})^N}, \\quad HV_N = \\frac{FCF_N(1+g_{FCF})}{\\text{WACC}-g_{FCF}}' },
      { label: 'Company-to-Share Equity Bridge', latex: '\\hat{P}_0 = \\frac{V_{\\text{op}} + \\text{Non-Op Assets} - \\text{Debt} - \\text{Preferred Stock}}{\\text{Shares Outstanding}}' },
    ],
    formulaLabPage: {
      chapterPage: 3,
      label: 'Open Ch 9 Page in Formula Lab',
    },
  },
  {
    id: 'cs-wacc',
    title: 'The Cost of Capital (WACC) & RE Breakpoint',
    badge: 'Syllabus Ch 10 · 15e Ch 10',
    chapterRef: 'Ch 10',
    description:
      '15e target weights w_d, w_p, w_c (exclude AP & accruals!), after-tax debt r_d(1−T), preferred r_p, 3 methods for r_s, new equity r_e, and BP_RE.',
    formulas: [
      { label: 'Target WACC & Manual Bond YTM', latex: '\\text{WACC} = w_d r_d(1-T) + w_p r_p + w_c r_s, \\quad r_{d,\\text{approx}} = \\frac{INT + (M-V_B)/N}{(M+2V_B)/3}' },
      { label: 'Preferred, New Equity & RE Breakpoint', latex: 'r_p = \\frac{D_p}{P_p(1-F)}, \\quad r_e = \\frac{D_1}{P_0(1-F)} + g, \\quad BP_{RE} = \\frac{\\text{Addition to RE}}{w_c}' },
      { label: 'Own-Bond+RP & CAPM/DCF Equity', latex: 'r_s = r_{RF} + (RP_M)b_i = \\frac{D_1}{P_0} + g = \\text{Bond Yield} + RP_{3\\%\\text{–}5\\%}' },
    ],
    formulaLabPage: {
      chapterPage: 4,
      label: 'Open Ch 10 Page in Formula Lab',
    },
  },
  {
    id: 'cs-capbud',
    title: 'Capital Budgeting Criteria & Ch 12-7 Unequal Lives',
    badge: 'Syllabus Ch 11 · 15e Ch 11 (+ 12-7)',
    chapterRef: 'Ch 11',
    description:
      'Five 15e Ch 11 criteria (NPV, IRR with manual interpolation, MIRR, Payback, Discounted Payback), Crossover Rate, plus Ch 12-7 Replacement Chain & EAA.',
    formulas: [
      { label: 'NPV & Manual IRR Interpolation', latex: '\\text{NPV} = \\sum_{t=0}^N \\frac{CF_t}{(1+r)^t}, \\quad \\text{IRR} \\approx r_1 + \\frac{\\text{NPV}_1}{\\text{NPV}_1 - \\text{NPV}_2}(r_2 - r_1)' },
      { label: 'MIRR & Payback Equations', latex: '\\text{MIRR} = \\left(\\frac{\\sum CIF_t(1+r)^{N-t}}{\\sum |COF_t|/(1+r)^t}\\right)^{1/N} - 1, \\quad \\text{PB} = k + \\frac{\\text{Unrecovered}}{CF_{k+1}}' },
      { label: 'Ch 12-7 EAA (= Ch 5 Loan PMT) & Replacement Chain', latex: '\\text{EAA} = \\frac{\\text{NPV}}{\\left[\\frac{1-(1+r)^{-N}}{r}\\right]} = \\frac{\\text{NPV}}{\\left[\\frac{(1+r)^{-N}-1}{-r}\\right]}, \\quad \\text{NPV}_{\\text{Chain}} = \\text{NPV}_1 + \\frac{\\text{NPV}_1}{(1+r)^k}' },
    ],
    formulaLabPage: {
      chapterPage: 5,
      label: 'Open Ch 11 Page in Formula Lab',
    },
  },
  {
    id: 'cs-tax-fcf',
    title: '2017 Tax Rules, NOWC, FCF, Ratios & MACRS',
    badge: '15e Ch 3, Ch 4 & App. 12A',
    chapterRef: 'Ch 3–4 & 12A',
    description:
      'Brigham & Houston 15e 2017 progressive corporate tax brackets, 70% dividend exclusion, 2/20 NOL rules, NOWC, FCF, Sales/Inv turnover, DuPont & MACRS.',
    formulas: [
      { label: 'NOWC & Free Cash Flow (15e Eq. 3.1/3.3)', latex: '\\text{NOWC} = (\\text{CA}-\\text{Excess Cash})-(\\text{CL}-\\text{NP}), \\quad \\text{FCF} = [\\text{EBIT}(1-T)+\\text{Depr}] - [\\text{CapEx}+\\Delta\\text{NOWC}]' },
      { label: '15e 2017 Tax & Loss Rules (Sec. 3-9)', latex: '\\text{Fed 15\\%–35\\% (Allied } T=40\\%\\text{)}, \\; \\text{70\\% Div Excl } (12\\%\\text{ @ }40\\%), \\; \\text{NOL: 2-Yr Back / 20-Yr Fwd}' },
      { label: 'Ch 4 Inventory Turnover, ROIC & DuPont', latex: '\\text{Inv TO}_{15e} = \\frac{\\text{Sales}}{\\text{Inv}}, \\; \\text{ROIC} = \\frac{\\text{EBIT}(1-T)}{\\text{Debt}+\\text{Equity}}, \\; ROE = \\frac{NI}{\\text{Sales}} \\times \\frac{\\text{Sales}}{TA} \\times \\frac{TA}{E}' },
      { label: 'App. 12A MACRS & Salvage Tax', latex: '\\text{3-Yr: } 33\\%,45\\%,15\\%,7\\% \\;|\\; \\text{5-Yr: } 20\\%,32\\%,19\\%,12\\%,11\\%,6\\% \\;|\\; \\text{Tax}_{\\text{sv}} = T(SV - BV)' },
    ],
  },
];
