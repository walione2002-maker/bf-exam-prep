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
    title: 'Lump Sum FV ↔ PV (Flip +N → −N)',
    chapters: 'Ch 5',
    memoryTrick: 'One formula: change +N to −N for Present Value!',
    latex: 'FV_N = PV(1 + I)^{+N} \\qquad PV = FV_N(1 + I)^{-N}',
    whyIdentical: 'Solving for I uses (FV/PV)^(1/N) − 1; solving for N uses ln(FV/PV)/ln(1 + I).',
  },
  {
    id: 'twin-annuity',
    title: 'Annuity FVA ↔ PVA (−N Twin)',
    chapters: 'Ch 5',
    memoryTrick: 'Same formula as FVA—just swap +N → −N and +I → −I (gives exact same answer as FVA/(1+I)^N)!',
    latex: 'FVA_N = PMT\\left[\\frac{(1+I)^{+N}-1}{+I}\\right] \\qquad PVA_N = PMT\\left[\\frac{(1+I)^{-N}-1}{-I}\\right]',
    whyIdentical: 'Flipping both top exponent (+N → −N) and denominator sign (+I → −I) equals [1 − (1+I)^−N]/I and FVA/(1+I)^N.',
  },
  {
    id: 'twin-due-perp',
    title: 'Annuity Due (×(1+I)) & Perpetuity (N → ∞)',
    chapters: 'Ch 5 → Ch 9',
    memoryTrick: 'Multiply ordinary PVA or FVA by (1+I) for Due; set N → ∞ for Perpetuity PMT / I!',
    latex: 'PVA_{\\text{due}} = PVA_{\\text{ord}}(1+I), \\qquad PV_{\\text{Perp}} = \\frac{PMT}{I}',
    whyIdentical: 'As N → ∞, (1+I)^−N disappears to 0, leaving PMT / I.',
  },
  {
    id: 'twin-pmt-eaa',
    title: 'Loan PMT ↔ Balance ↔ Capital Budgeting EAA',
    chapters: 'Ch 5 ↔ Ch 12-7',
    memoryTrick: 'All three divide/multiply by the exact same (−N) PVIFA factor!',
    latex: 'PMT = \\frac{\\text{Loan}}{\\text{PVIFA}(I, N)}, \\qquad \\text{EAA} = \\frac{\\text{NPV}}{\\text{PVIFA}(\\text{WACC}, n)}',
    whyIdentical: 'Remaining loan balance simply changes N to (N − t): Bal_t = PMT × PVIFA(I, N − t).',
  },
  {
    id: 'twin-gordon-family',
    title: 'One Perpetuity Fraction → Preferred, Stock P_0, HV_N & DCF r_s',
    chapters: 'Ch 5, 9 & 10',
    memoryTrick: 'One fraction CF_1 / (r − g) covers Preferred (g = 0), Common P_0, Horizon HV_N, and r_s!',
    latex: '\\hat{P}_0 = \\frac{D_1}{r_s - g} \\qquad HV_N = \\frac{FCF_{N+1}}{\\text{WACC} - g_{FCF}} \\qquad r_s = \\frac{D_1}{P_0} + g',
    whyIdentical: 'Preferred simply puts g = 0 (D_p / r_p); Corporate FCF swaps D → FCF and r_s → WACC.',
  },
  {
    id: 'twin-flotation',
    title: 'Flotation Cost Rule (Swap P → P(1 − F))',
    chapters: 'Ch 10',
    memoryTrick: 'Simply replace market price P with net proceeds P(1 − F) in Preferred and Common!',
    latex: 'r_p = \\frac{D_p}{P_p(1-F)} \\qquad r_e = \\frac{D_1}{P_0(1-F)} + g',
    whyIdentical: 'Growth g and tax rate never get multiplied by (1 − F)—only the net issue price.',
  },
  {
    id: 'twin-eff-cagr-mirr',
    title: 'Rate Power Twins: Ch 5 CAGR ↔ MIRR & APR ↔ EFF%',
    chapters: 'Ch 5 ↔ Ch 11',
    memoryTrick: 'MIRR is literally Ch 5 CAGR [(FV/PV)^(1/N) − 1]; APR ↔ EFF% swaps +M ↔ 1/M!',
    latex: '\\text{MIRR} = \\left(\\frac{TV}{PV_{\\text{Costs}}}\\right)^{1/N} - 1 \\qquad \\text{EFF\\%} = \\left(1+\\frac{I_{\\text{NOM}}}{M}\\right)^{M}-1',
    whyIdentical: 'Inverting EFF% back to APR uses the exact 1/M power: I_NOM = M[(1 + EFF%)^(1/M) − 1].',
  },
  {
    id: 'twin-risk-eva',
    title: 'Weighted Sums (r̂_p ↔ b_p) & Profit Spread (EVA ↔ ROIC)',
    chapters: 'Ch 3, 4 & 8',
    memoryTrick: 'Expectations & Betas share Σ w_i x_i; EVA is just (ROIC − WACC) × Total Capital!',
    latex: 'b_p = \\sum w_i b_i \\;\\;(\\text{same as } \\hat{r}_p) \\qquad \\text{EVA} = (\\text{ROIC} - \\text{WACC})\\times\\text{Capital}',
    whyIdentical: 'Historical SD divides by (N − 1) while state SD weights by P_i.',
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
    manualMethod: 'FVIFA = [(1+I)^N − 1]/I  |  PVIFA (−N Twin) = [(1+I)^(-N) − 1]/(−I)  |  Due: × (1+I)',
    trapToWatch: 'Same FV formula! Just flip +N → −N and +I → −I (same as FVA / (1+I)^N). Check END vs START timing!',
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
    title: '1. Time Value of Money & Compounding',
    badge: 'Step 1 · 15e Ch 5',
    chapterRef: 'Ch 5',
    description:
      'Lump sums, ordinary vs. start-of-period annuities, perpetuities, EFF% (EAR) vs. APR, loan amortization, and growing/inflation streams.',
    formulas: [
      { label: 'Single Payment (+N ↔ −N) & Inverse Forms', latex: 'FV_N = PV(1+I)^{+N} \\qquad PV = FV_N(1+I)^{-N} \\qquad I = \\left(\\frac{FV_N}{PV}\\right)^{1/N}-1 \\qquad N = \\frac{\\ln(FV_N/PV)}{\\ln(1+I)}' },
      { label: 'Ordinary Annuity (−N Mirror Twin)', latex: 'FVA_N = PMT\\left[\\frac{(1+I)^{+N} - 1}{+I}\\right] \\qquad PVA_N = PMT\\left[\\frac{(1+I)^{-N} - 1}{-I}\\right]' },
      { label: 'Annuity Due & Perpetuity', latex: 'PVA_{\\text{due}} = PVA_{\\text{ord}}(1+I), \\quad FVA_{\\text{due}} = FVA_{\\text{ord}}(1+I), \\quad PV_{\\text{Perp}} = \\frac{PMT}{I}' },
      { label: 'Nonannual & Effective Rate (EFF%)', latex: 'FV_N = PV\\left(1+\\frac{I_{\\text{NOM}}}{M}\\right)^{MN}, \\quad \\text{EFF\\%} = \\left(1+\\frac{I_{\\text{NOM}}}{M}\\right)^M - 1, \\quad r_{\\text{real}} = \\frac{1+I}{1+g}-1' },
    ],
    formulaLabPage: {
      chapterPage: 1,
      label: 'Open Step 1 in Formula Lab',
    },
  },
  {
    id: 'cs-tax-fcf',
    title: '2. Corporate Tax, NOWC, FCF & Ratios',
    badge: 'Step 2 · 15e Ch 3–4',
    chapterRef: 'Ch 3–4',
    description:
      'Brigham & Houston 15e progressive corporate brackets, 70% dividend exclusion, 2/20 NOL rules, NOWC (AP & Accruals excluded from WACC), FCF, Sales/Inv turnover & DuPont.',
    formulas: [
      { label: 'NOWC & Free Cash Flow (15e Eq. 3.1/3.3)', latex: '\\text{NOWC} = (\\text{CA}-\\text{Excess Cash})-(\\text{CL}-\\text{NP}), \\quad \\text{FCF} = [\\text{EBIT}(1-T)+\\text{Depr}] - [\\text{CapEx}+\\Delta\\text{NOWC}]' },
      { label: '15e Tax & Loss Rules (Sec. 3-5)', latex: '\\text{Fed 15\\%–35\\% (Allied } T=40\\%\\text{)}, \\; \\text{70\\% Div Excl } (12\\%\\text{ @ }40\\%), \\; \\text{NOL: 2-Yr Back / 20-Yr Fwd}' },
      { label: 'Ch 4 Inventory Turnover, ROIC & DuPont', latex: '\\text{Inv TO}_{15e} = \\frac{\\text{Sales}}{\\text{Inv}}, \\; \\text{ROIC} = \\frac{\\text{EBIT}(1-T)}{\\text{Debt}+\\text{Equity}}, \\; ROE = \\frac{NI}{\\text{Sales}} \\times \\frac{\\text{Sales}}{TA} \\times \\frac{TA}{E}' },
      { label: 'EVA, MVA & Enterprise Value', latex: '\\text{EVA} = (\\text{ROIC} - \\text{WACC})\\times\\text{Capital}, \\quad \\text{EV} = \\text{MV}_{\\text{Eq}} + \\text{Notes} + \\text{LT Debt} - \\text{Cash}' },
    ],
    formulaLabPage: {
      chapterPage: 2,
      label: 'Open Step 2 in Formula Lab',
    },
  },
  {
    id: 'cs-risk-capm',
    title: '3. Risk, Sharpe Ratio, Beta & CAPM (SML)',
    badge: 'Step 3 · 15e Ch 8 (+ Ch 2-7)',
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
      chapterPage: 3,
      label: 'Open Step 3 in Formula Lab',
    },
  },
  {
    id: 'cs-stocks-ddm',
    title: '4. Equity Valuation: Dividends & Preferred Stock',
    badge: 'Step 4 · 15e Ch 9 (DDM & Pref)',
    chapterRef: 'Ch 9 (Pt A)',
    description:
      'Gordon constant growth, dividend + capital gains yield, retention g, nonconstant horizon value P_N, and preferred stock (unlocks DCF r_s & r_p for WACC!).',
    formulas: [
      { label: 'Gordon Model & Total Return', latex: '\\hat{P}_0 = \\frac{D_1}{r_s - g} = \\frac{D_0(1+g)}{r_s - g}, \\quad \\hat{r}_s = \\frac{D_1}{P_0} + g, \\quad g = (1 - \\text{Payout})ROE' },
      { label: 'Nonconstant Horizon & Preferred', latex: '\\hat{P}_N = \\frac{D_N(1+g)}{r_s - g}, \\quad V_p = \\frac{D_p}{r_p}, \\quad \\hat{r}_p = \\frac{D_p}{V_p}' },
      { label: 'Quarterly Preferred EFF%', latex: 'r_{\\text{Nom}} = \\frac{4D_q}{V_p}, \\qquad \\text{EFF\\%} = \\left(1 + \\frac{D_q}{V_p}\\right)^4 - 1' },
    ],
    formulaLabPage: {
      chapterPage: 4,
      label: 'Open Step 4 in Formula Lab',
    },
  },
  {
    id: 'cs-wacc',
    title: '5. The Cost of Capital (WACC) & RE Breakpoint',
    badge: 'Step 5 · 15e Ch 10',
    chapterRef: 'Ch 10',
    description:
      '15e target weights w_d, w_p, w_c (exclude AP & accruals!), after-tax debt r_d(1−T), preferred r_p, 3 methods for r_s, new equity r_e, and BP_RE.',
    formulas: [
      { label: 'Target WACC & Manual Bond YTM', latex: '\\text{WACC} = w_d r_d(1-T) + w_p r_p + w_c r_s, \\quad r_{d,\\text{approx}} = \\frac{INT + (M-V_B)/N}{(M+2V_B)/3}' },
      { label: 'Preferred, New Equity & RE Breakpoint', latex: 'r_p = \\frac{D_p}{P_p(1-F)}, \\quad r_e = \\frac{D_1}{P_0(1-F)} + g, \\quad BP_{RE} = \\frac{\\text{Addition to RE}}{w_c}' },
      { label: 'Own-Bond+RP & CAPM/DCF Equity', latex: 'r_s = r_{RF} + (RP_M)b_i = \\frac{D_1}{P_0} + g = \\text{Bond Yield} + RP_{3\\%\\text{–}5\\%}' },
    ],
    formulaLabPage: {
      chapterPage: 5,
      label: 'Open Step 5 in Formula Lab',
    },
  },
  {
    id: 'cs-corporate-fcf',
    title: '6. Corporate (FCF) Valuation & Enterprise Multiples',
    badge: 'Step 6 · 15e Ch 9 (Sec. 9-7)',
    chapterRef: 'Ch 9 (Pt B)',
    description:
      'Placed after WACC: discount FCF (Step 2) at WACC (Step 5) for Value of Operations V_op, apply the Entity-to-Equity Bridge, and price firms via EV/EBITDA.',
    formulas: [
      { label: 'Corporate Operations & Horizon Value', latex: 'V_{\\text{op}} = \\sum_{t=1}^N \\frac{FCF_t}{(1+\\text{WACC})^t} + \\frac{HV_N}{(1+\\text{WACC})^N}, \\quad HV_N = \\frac{FCF_N(1+g_{FCF})}{\\text{WACC}-g_{FCF}}' },
      { label: 'Company-to-Share Equity Bridge', latex: '\\hat{P}_0 = \\frac{V_{\\text{op}} + \\text{Non-Op Assets} - \\text{Debt} - \\text{Preferred Stock}}{\\text{Shares Outstanding}}' },
      { label: 'EV / EBITDA Equity Recovery', latex: '\\text{EV} = (\\text{EV/EBITDA})_{\\text{ind}}\\times\\text{EBITDA}, \\quad \\hat{P}_0 = \\frac{\\text{EV} + \\text{Cash} - \\text{Total Debt}}{\\text{Shares}}' },
    ],
    formulaLabPage: {
      chapterPage: 6,
      label: 'Open Step 6 in Formula Lab',
    },
  },
  {
    id: 'cs-capbud',
    title: '7. Capital Budgeting, EAA & MACRS Cash Flows',
    badge: 'Step 7 · 15e Ch 11, 12-7 & 12A',
    chapterRef: 'Ch 11 & 12',
    description:
      'Five 15e Ch 11 criteria (NPV, IRR with manual interpolation, MIRR, Payback, Discounted Payback), Crossover Rate, Ch 12-7 Replacement Chain & EAA, plus App. 12A MACRS.',
    formulas: [
      { label: 'NPV & Manual IRR Interpolation', latex: '\\text{NPV} = \\sum_{t=0}^N \\frac{CF_t}{(1+r)^t}, \\quad \\text{IRR} \\approx r_1 + \\frac{\\text{NPV}_1}{\\text{NPV}_1 - \\text{NPV}_2}(r_2 - r_1)' },
      { label: 'MIRR & Payback Equations', latex: '\\text{MIRR} = \\left(\\frac{\\sum CIF_t(1+r)^{N-t}}{\\sum |COF_t|/(1+r)^t}\\right)^{1/N} - 1, \\quad \\text{PB} = k + \\frac{\\text{Unrecovered}}{CF_{k+1}}' },
      { label: 'Ch 12-7 EAA (= Ch 5 Loan PMT) & Replacement Chain', latex: '\\text{EAA} = \\frac{\\text{NPV}}{\\left[\\frac{(1+r)^{-N}-1}{-r}\\right]}, \\quad \\text{NPV}_{\\text{Chain}} = \\text{NPV}_1 + \\frac{\\text{NPV}_1}{(1+r)^k}' },
      { label: 'App. 12A MACRS & Salvage Tax', latex: '\\text{3-Yr: } 33\\%,45\\%,15\\%,7\\% \\;|\\; \\text{5-Yr: } 20\\%,32\\%,19\\%,12\\%,11\\%,6\\% \\;|\\; \\text{AT Salv} = SV - T(SV - BV_{\\text{rem}})' },
    ],
    formulaLabPage: {
      chapterPage: 7,
      label: 'Open Step 7 in Formula Lab',
    },
  },
];
