export type FormulaLabPageNumber = 1 | 2 | 3 | 4 | 5;

export interface FormulaItem {
  id: string;
  title: string;
  tag: string;
  latex: string;
  variables: { symbol: string; meaning: string }[];
  examRule: string;
}

export interface FormulaGroup {
  groupTitle: string;
  items: FormulaItem[];
}

export interface FormulaLabChapterPage {
  pageNumber: FormulaLabPageNumber;
  moduleId: 'tvm' | 'risk-return' | 'stocks-valuation' | 'cost-of-capital' | 'capital-budgeting';
  shortTab: string;
  chapterTitle: string;
  chapterBadge: string;
  summary: string;
  groups: FormulaGroup[];
}

export const FORMULA_LAB_CHAPTERS: FormulaLabChapterPage[] = [
  {
    pageNumber: 1,
    moduleId: 'tvm',
    shortTab: '1. TVM',
    chapterTitle: 'Chapter 1: Time Value of Money',
    chapterBadge: 'Whiteboard Ch 5 · 16e Ch 4',
    summary:
      'Every single TVM equation and manual algebraic rearrangement needed on paper: lump sums, ordinary vs. due annuities, deferred streams, perpetuities, uneven cash flows, subannual compounding / EAR, loan amortization, and Fisher real-rate growing annuities.',
    groups: [
      {
        groupTitle: 'A. Lump Sums & Manual Inverse Formulas (PMT = 0)',
        items: [
          {
            id: 'fl-tvm-lump-fv-pv',
            title: 'Single Lump-Sum Compounding (FV) & Discounting (PV)',
            tag: 'Eq. 4-1',
            latex: 'FV_N = PV(1 + I)^N \\qquad PV = \\frac{FV_N}{(1 + I)^N} = FV_N(1 + I)^{-N}',
            variables: [
              { symbol: 'PV', meaning: 'Present Value at t = 0 (or start of compounding window)' },
              { symbol: 'FV_N', meaning: 'Future Value at end of period N' },
              { symbol: 'I', meaning: 'Periodic interest rate as decimal (e.g., 8% = 0.08)' },
              { symbol: 'N', meaning: 'Total compounding periods between PV and FV dates' },
            ],
            examRule:
              'Moving cash forward multiplies by (1 + I)^N; moving cash backward divides by (1 + I)^N. Always count timeline intervals (target t − start t).',
          },
          {
            id: 'fl-tvm-solve-i-n',
            title: 'Solving Rate (I) & Periods (N) Algebraically (No Calculator)',
            tag: 'Manual Inverse',
            latex:
              '\\begin{gathered} I = \\left(\\frac{FV_N}{PV}\\right)^{1/N} - 1 \\qquad N = \\frac{\\ln(FV_N / PV)}{\\ln(1 + I)} \\\\[6pt] \\text{Rule of 72: } N_{\\text{double}} \\approx \\frac{72}{I\\%} \\end{gathered}',
            variables: [
              { symbol: '(FV/PV)^{1/N} - 1', meaning: 'Exact N-th root compound annual growth rate (CAGR)' },
              { symbol: 'ln(·)', meaning: 'Natural logarithm (or log base 10) evaluated directly from the ratio' },
            ],
            examRule:
              'Never divide total percentage growth by N! Use the (1/N) power for I and ln(FV/PV) / ln(1+I) for N.',
          },
        ],
      },
      {
        groupTitle: 'B. Ordinary Annuities (Period-End) & Annuity Due (Period-Start)',
        items: [
          {
            id: 'fl-tvm-ord-ann',
            title: 'Ordinary Annuity Present Value & Future Value (Payments at t = 1..N)',
            tag: 'Eq. 4-3 / 4-4',
            latex:
              '\\begin{gathered} PVA_{\\text{Ord}} = PMT\\left[\\frac{1 - (1 + I)^{-N}}{I}\\right] = PMT\\left[\\frac{1}{I} - \\frac{1}{I(1+I)^N}\\right] \\\\[6pt] FVA_{\\text{Ord}} = PMT\\left[\\frac{(1 + I)^N - 1}{I}\\right] \\end{gathered}',
            variables: [
              { symbol: 'PMT', meaning: 'Equal periodic payment occurring at the END of each period (t = 1..N)' },
              { symbol: 'PVIFA_{I,N}', meaning: 'Annuity PV factor = [1 − (1 + I)^(-N)] / I' },
              { symbol: 'FVIFA_{I,N}', meaning: 'Annuity FV factor = [(1 + I)^N − 1] / I' },
            ],
            examRule:
              'PVA_Ord lands ONE period BEFORE the first payment; FVA_Ord lands ON the exact date of the final payment.',
          },
          {
            id: 'fl-tvm-solve-pmt-n',
            title: 'Solving Ordinary Annuity Payment (PMT) & Periods (N)',
            tag: 'Manual Inverse',
            latex:
              '\\begin{gathered} PMT = \\frac{PVA_{\\text{Ord}}}{\\left[\\frac{1-(1+I)^{-N}}{I}\\right]} = \\frac{FVA_{\\text{Ord}}}{\\left[\\frac{(1+I)^N-1}{I}\\right]} \\\\[6pt] N = \\frac{-\\ln\\left(1 - \\frac{PVA \\cdot I}{PMT}\\right)}{\\ln(1+I)} = \\frac{\\ln\\left(1 + \\frac{FVA \\cdot I}{PMT}\\right)}{\\ln(1+I)} \\end{gathered}',
            variables: [
              { symbol: 'PMT', meaning: 'Required constant installment for loan repayment or savings goal' },
              { symbol: 'N', meaning: 'Number of equal payments required to amortize PV or reach FV' },
            ],
            examRule:
              'For sinking fund gaps (lump sum + deposits), grow existing lump sum to FV_N first, subtract from goal, then divide remaining gap by FVIFA.',
          },
          {
            id: 'fl-tvm-ann-due',
            title: 'Annuity Due (Payments at Period-Start t = 0..N−1) & Deferred Annuity',
            tag: 'Due = Ord × (1+I)',
            latex:
              'PVA_{\\text{Due}} = PVA_{\\text{Ord}}(1 + I) \\qquad FVA_{\\text{Due}} = FVA_{\\text{Ord}}(1 + I) \\qquad PMT_{\\text{Due}} = \\frac{PMT_{\\text{Ord}}}{1 + I}',
            variables: [
              { symbol: '(1 + I)', meaning: 'Exact 1-period shift because every payment arrives 1 period earlier' },
              { symbol: 'Deferred PV', meaning: 'If 1st payment is at t = m, discount PVA_Ord back (m − 1) extra periods' },
            ],
            examRule:
              'Always solve the Ordinary Annuity factor FIRST, then multiply PV/FV by (1 + I) (or divide required PMT by (1 + I)) for "beginning of period / today" problems.',
          },
        ],
      },
      {
        groupTitle: 'C. Perpetuities & Uneven Cash Flow Streams',
        items: [
          {
            id: 'fl-tvm-perp',
            title: 'Level Perpetuity & Constant-Growth Perpetuity',
            tag: 'Eq. 4-5',
            latex:
              'PV_{\\text{Perp}} = \\frac{PMT}{I} \\qquad PV_{\\text{Growing Perp}} = \\frac{PMT_1}{I - g} \\;\\; (I > g)',
            variables: [
              { symbol: 'PMT_1', meaning: 'First infinite payment arriving 1 period after valuation date' },
              { symbol: 'g', meaning: 'Constant perpetual growth rate of payments (< I)' },
            ],
            examRule:
              'Doubling the discount rate I cuts a perpetuity’s PV exactly in half. Perpetuities have no finite Future Value.',
          },
          {
            id: 'fl-tvm-uneven',
            title: 'Uneven Cash Flow Stream (PV & FV)',
            tag: 'Eq. 4-6 / 4-7',
            latex:
              'PV_{\\text{Uneven}} = \\sum_{t=1}^N \\frac{CF_t}{(1 + I)^t} \\qquad FV_{\\text{Uneven}} = \\sum_{t=1}^N CF_t(1 + I)^{N - t} = PV_{\\text{Uneven}}(1 + I)^N',
            variables: [
              { symbol: 'CF_t', meaning: 'Specific cash flow at end of period t (include $0 years in exponents!)' },
            ],
            examRule:
              'Shortcut for FV of uneven streams: compute PV at t = 0 term-by-term first, then multiply that single PV by (1 + I)^N!',
          },
        ],
      },
      {
        groupTitle: 'D. Subannual Compounding, EAR, Amortization & Growing Annuities',
        items: [
          {
            id: 'fl-tvm-ear',
            title: 'Periodic Rate (I_PER), Nominal APR, EAR & Equivalent Rate Conversion',
            tag: 'Eq. 4-8 / 4-9',
            latex:
              '\\begin{gathered} I_{\\text{PER}} = \\frac{I_{\\text{NOM}}}{M}, \\quad N_{\\text{total}} = N \\times M, \\quad FV_N = PV\\left(1 + \\frac{I_{\\text{NOM}}}{M}\\right)^{MN} \\\\[6pt] EAR = \\left(1 + \\frac{I_{\\text{NOM}}}{M}\\right)^M - 1 \\end{gathered}',
            variables: [
              { symbol: 'M', meaning: 'Compounding periods per year (2 = semi, 4 = quarterly, 12 = monthly, 365 = daily)' },
              { symbol: 'I_NOM', meaning: 'Inverse from EAR: I_NOM = M × [(1 + EAR)^(1/M) − 1]' },
              { symbol: 'Continuous', meaning: 'As M → ∞: FV_N = PV·e^(I_NOM·N) and EAR = e^(I_NOM) − 1' },
            ],
            examRule:
              'For M > 1 and I > 0: I_PER < I_NOM < EAR. If cash flows are annual while bank rates compound quarterly/monthly, discount annual CFs using EAR!',
          },
          {
            id: 'fl-tvm-amort',
            title: 'Loan Amortization Schedule & Remaining Balance Shortcut',
            tag: 'Amortization',
            latex:
              '\\begin{gathered} PMT = \\frac{\\text{Loan}}{\\left[\\frac{1-(1+I_{\\text{PER}})^{-N}}{I_{\\text{PER}}}\\right]} \\qquad \\text{Bal}_t = PMT\\left[\\frac{1-(1+I_{\\text{PER}})^{-(N-t)}}{I_{\\text{PER}}}\\right] \\\\[6pt] \\text{Int}_t = \\text{BegBal}_t \\times I_{\\text{PER}} \\qquad \\text{Prin}_t = PMT - \\text{Int}_t \\end{gathered}',
            variables: [
              { symbol: 'BegBal_t', meaning: 'Unpaid loan balance at start of period t (= EndBal_{t-1})' },
              { symbol: 'N - t', meaning: 'Remaining number of payments left after period t' },
            ],
            examRule:
              'Never double Period 1 interest for a full year on a monthly/semiannual loan—step row by row or subtract total principal repaid (Loan − Bal_t) from total payments (t × PMT)!',
          },
          {
            id: 'fl-tvm-growing',
            title: 'Growing Annuity & Exact Fisher Real Rate Conversion',
            tag: 'Sec. 4-15',
            latex:
              '\\begin{gathered} r_{\\text{real}} = \\frac{1 + I}{1 + g} - 1 \\qquad FV_{\\text{real}} = \\frac{FV_{\\text{nom}}}{(1 + g)^N} \\\\[6pt] FVA_{\\text{Grow,Ord}} = PMT_1\\left[\\frac{(1+I)^N - (1+g)^N}{I - g}\\right] \\end{gathered}',
            variables: [
              { symbol: 'g', meaning: 'Annual payment step-up rate (or inflation rate)' },
              { symbol: 'PMT_1', meaning: 'First payment; if starting TODAY (t = 0..N−1), solve in real terms and multiply FVA_Ord(r_real) by (1 + r_real)' },
            ],
            examRule:
              'Never approximate r_real ≈ I − g on long horizons! Always compute exact (1 + I)/(1 + g) − 1.',
          },
        ],
      },
    ],
  },
  {
    pageNumber: 2,
    moduleId: 'risk-return',
    shortTab: '2. Risk & CAPM',
    chapterTitle: 'Chapter 2: Risk & Rates of Return',
    chapterBadge: 'Whiteboard Ch 8 · 16e Ch 6',
    summary:
      'All discrete state probability formulas, historical sample statistics (T − 1), two-asset portfolio variance and diversification reduction, covariance/correlation regression Beta, Portfolio Beta, CAPM Security Market Line (SML) shifts, and Fama-French 3-Factor model.',
    groups: [
      {
        groupTitle: 'A. Single-Asset Returns & Stand-Alone Volatility',
        items: [
          {
            id: 'fl-rr-hpr',
            title: 'Single-Period Holding Return (Price + Dividend)',
            tag: 'Return',
            latex: 'r_t = \\frac{P_t - P_{t-1} + D_t}{P_{t-1}} = \\frac{D_t}{P_{t-1}} + \\frac{P_t - P_{t-1}}{P_{t-1}}',
            variables: [
              { symbol: 'P_t, P_{t-1}', meaning: 'Ending and beginning share / index prices' },
              { symbol: 'D_t', meaning: 'Cash dividend paid during period t' },
            ],
            examRule:
              'Total return = Dividend Yield + Capital Gains Yield. Monthly returns annualize arithmetically (r_avg × 12) and SD scales by √12.',
          },
          {
            id: 'fl-rr-discrete',
            title: 'Discrete Probability Distribution: Expected Return, Variance, SD & CV',
            tag: 'Eq. 6-1 to 6-3',
            latex:
              '\\hat{r} = \\sum_{i=1}^n P_i r_i \\qquad \\sigma^2 = \\sum_{i=1}^n P_i(r_i - \\hat{r})^2 \\qquad \\sigma = \\sqrt{\\sigma^2} \\qquad CV = \\frac{\\sigma}{\\hat{r}}',
            variables: [
              { symbol: 'P_i', meaning: 'Probability of state i (must sum to 1.00)' },
              { symbol: 'CV', meaning: 'Coefficient of Variation = stand-alone risk per unit of expected return' },
            ],
            examRule:
              'When state probabilities P_i are given, multiply directly by P_i—NEVER divide by (n − 1)! Keep returns consistently as % or decimals.',
          },
          {
            id: 'fl-rr-historical',
            title: 'Historical Average, Geometric Mean (CAGR) & Sample SD (T − 1 Rule)',
            tag: 'Eq. 6-4 / 6-5',
            latex:
              '\\begin{gathered} \\bar{r}_{\\text{Avg}} = \\frac{1}{T}\\sum_{t=1}^T r_t \\qquad S = \\sqrt{\\frac{\\sum_{t=1}^T (r_t - \\bar{r}_{\\text{Avg}})^2}{T - 1}} \\\\[6pt] \\bar{r}_{\\text{Geo}} = \\left[\\prod_{t=1}^T (1 + r_t)\\right]^{1/T} - 1 \\end{gathered}',
            variables: [
              { symbol: 'T', meaning: 'Number of historical years/months observed' },
              { symbol: 'T - 1', meaning: 'Degrees-of-freedom denominator for unbiased sample SD (matches STDEV.S)' },
            ],
            examRule:
              'Always divide historical squared deviations by (T − 1), NOT T! Geometric mean compounds multi-year wealth and is ≤ arithmetic mean.',
          },
        ],
      },
      {
        groupTitle: 'B. Portfolio Return, Diversification & Correlation',
        items: [
          {
            id: 'fl-rr-port-er',
            title: 'Portfolio Expected Return & Two-Asset Portfolio Standard Deviation',
            tag: 'Eq. 6-6 / 6-7',
            latex:
              '\\hat{r}_p = \\sum_{i=1}^n w_i \\hat{r}_i \\qquad \\sigma_p = \\sqrt{w_1^2\\sigma_1^2 + w_2^2\\sigma_2^2 + 2w_1w_2\\rho_{12}\\sigma_1\\sigma_2}',
            variables: [
              { symbol: 'w_i', meaning: 'Fraction of portfolio dollars in asset i (Sum w_i = 1.0)' },
              { symbol: 'ρ_12', meaning: 'Correlation coefficient in [-1.0, +1.0]; Cov_{12} = ρ_{12} σ_1 σ_2' },
            ],
            examRule:
              'If given year-by-year historical returns for A and B, compute r_{p,t} = w_A r_{A,t} + w_B r_{B,t} each year first, then apply sample SD (T − 1)!',
          },
          {
            id: 'fl-rr-div-benefit',
            title: 'Quantifying Diversification Benefit & Weighted-Average SD',
            tag: 'MPT Risk Reduction',
            latex:
              '\\sigma_{\\text{weighted avg}} = \\sum_{i=1}^n w_i \\sigma_i \\qquad \\text{\\% Risk Reduction} = \\frac{\\sigma_{\\text{weighted avg}} - \\sigma_p}{\\sigma_{\\text{weighted avg}}} \\times 100\\%',
            variables: [
              { symbol: 'σ_p < σ_w.avg', meaning: 'Strictly smaller whenever pairwise correlation ρ < +1.0' },
            ],
            examRule:
              'Never average individual standard deviations to get portfolio risk—only portfolio expected return is linear!',
          },
        ],
      },
      {
        groupTitle: 'C. Systematic Risk (Beta), CAPM & Security Market Line',
        items: [
          {
            id: 'fl-rr-corr-cov-beta',
            title: 'Historical Correlation, Covariance & Equity Beta (b_i)',
            tag: 'Eq. 6-8 / 6-9',
            latex:
              '\\begin{gathered} b_i = \\frac{\\text{Cov}(r_i, r_M)}{\\sigma_M^2} = \\left(\\frac{\\sigma_i}{\\sigma_M}\\right)\\rho_{i,M} \\\\[6pt] b_i = \\frac{\\sum_{t=1}^T (r_{i,t}-\\bar{r}_i)(r_{M,t}-\\bar{r}_M)}{\\sum_{t=1}^T (r_{M,t}-\\bar{r}_M)^2} \\end{gathered}',
            variables: [
              { symbol: 'b_i', meaning: 'Market sensitivity (slope regressing stock r_i on market r_M); b_M = 1.0' },
              { symbol: 'Cov(r_i, r_M)', meaning: 'Sample covariance = Sum[(r_{i,t} − r_i,avg)(r_{M,t} − r_M,avg)] / (T − 1) = ρ_{i,M} σ_i σ_M' },
            ],
            examRule:
              'Market variance σ_M² ALWAYS sits in the denominator of Beta! Note the (T − 1) cancels out between Cov numerator and Var_M denominator.',
          },
          {
            id: 'fl-rr-port-beta',
            title: 'Portfolio Beta & Equal-Weight Rebalancing Shortcut',
            tag: 'Eq. 6-10',
            latex:
              'b_p = \\sum_{i=1}^n w_i b_i \\qquad \\text{Equal-Weight Swap: } b_{\\text{new}} = b_{\\text{old}} + \\frac{b_{\\text{bought}} - b_{\\text{sold}}}{N}',
            variables: [
              { symbol: 'w_i', meaning: 'Dollar weight of stock i in portfolio' },
              { symbol: 'N', meaning: 'Total stocks in an equal-weighted portfolio' },
            ],
            examRule:
              'Unlike SD, Portfolio Beta IS an exact weighted average! Negative-beta stocks reduce portfolio market risk.',
          },
          {
            id: 'fl-rr-capm-sml',
            title: 'CAPM Security Market Line (SML), Shifts & Alpha',
            tag: 'Eq. 6-11 / SML',
            latex:
              '\\begin{gathered} r_i = r_{RF} + (r_M - r_{RF})b_i = r_{RF} + (RP_M)b_i \\\\[6pt] \\Delta r_i = \\Delta r_{RF} + b_i(\\Delta RP_M) \\qquad \\alpha_i = \\hat{r}_i - r_i \\end{gathered}',
            variables: [
              { symbol: 'r_RF', meaning: 'Risk-free yield (long-term T-bond intercept); increases with expected inflation ΔIP' },
              { symbol: 'RP_M', meaning: 'Market Risk Premium = r_M − r_{RF} (SML slope); increases with risk aversion' },
              { symbol: 'α_i', meaning: 'Positive α (> 0, above SML) = undervalued; Negative α (< 0, below SML) = overvalued' },
            ],
            examRule:
              'Read carefully: "market return r_M = 12%" requires subtracting r_RF! "Market risk premium RP_M = 6%" is ALREADY (r_M − r_RF). Doubling beta doubles ONLY b_i × RP_M, NOT total return.',
          },
          {
            id: 'fl-rr-fama-french',
            title: 'Fama-French Three-Factor Model',
            tag: 'Eq. 6-21',
            latex:
              'r_{i,t} - r_{RF,t} = a_i + b_i(r_{M,t} - r_{RF,t}) + c_i r_{SMB,t} + d_i r_{HML,t} + e_{i,t}',
            variables: [
              { symbol: 'SMB', meaning: 'Small-Minus-Big size factor return' },
              { symbol: 'HML', meaning: 'High-Minus-Low book-to-market value factor return' },
            ],
            examRule:
              'Extends single-factor CAPM by adding Size (c_i) and Value (d_i) systematic risk premiums.',
          },
        ],
      },
    ],
  },
  {
    pageNumber: 3,
    moduleId: 'stocks-valuation',
    shortTab: '3. Stocks & FCF',
    chapterTitle: 'Chapter 3: Stocks & Their Valuation',
    chapterBadge: 'Whiteboard Ch 9 · 16e Ch 7',
    summary:
      'Complete dividend valuation toolkit (general DDM, Gordon constant growth, dividend & capital gains yields, zero-growth, multistage horizon P_T, preferred stock) plus the full Corporate Free Cash Flow (FCF) entity valuation model, NOWC/ROIC drivers, and market multiples.',
    groups: [
      {
        groupTitle: 'A. Dividend Growth Models (Constant, Zero-Growth & Yields)',
        items: [
          {
            id: 'fl-stk-gordon',
            title: 'General Dividend Discount Model & Gordon Constant Growth',
            tag: 'Eq. 7-1 / 7-2',
            latex:
              '\\begin{gathered} \\hat{P}_0 = \\sum_{t=1}^{\\infty} \\frac{D_t}{(1 + r_s)^t} \\qquad \\hat{P}_t = \\hat{P}_0(1 + g_L)^t \\\\[6pt] \\text{Constant } (g_L < r_s):\\; \\hat{P}_0 = \\frac{D_1}{r_s - g_L} = \\frac{D_0(1 + g_L)}{r_s - g_L} \\end{gathered}',
            variables: [
              { symbol: 'D_0', meaning: 'Dividend JUST paid yesterday (multiply by 1 + g_L to get D_1!)' },
              { symbol: 'D_1', meaning: 'Expected dividend at end of Year 1 (use directly!)' },
              { symbol: 'r_s', meaning: 'Required return on common stock (from CAPM)' },
              { symbol: 'g_L', meaning: 'Constant long-run dividend & price growth rate (must be < r_s)' },
            ],
            examRule:
              'First audit D_0 ("just paid") vs. D_1 ("next year"). Under constant growth, dividends AND stock price both grow at g_L forever.',
          },
          {
            id: 'fl-stk-yields',
            title: 'Expected Return Decomposition, Implied Growth & Zero-Growth Stock',
            tag: 'Eq. 7-3 / 7-4',
            latex:
              '\\begin{gathered} \\hat{r}_s = \\underbrace{\\frac{D_{t+1}}{\\hat{P}_t}}_{\\text{Div Yield}} + \\underbrace{\\frac{\\hat{P}_{t+1} - \\hat{P}_t}{\\hat{P}_t}}_{\\text{Cap Gains Yield}} \\\\[6pt] \\text{Constant: } \\hat{r}_s = \\frac{D_1}{P_0} + g_L \\implies g_L = r_s - \\frac{D_1}{P_0} \\qquad \\text{Zero } g:\\; \\hat{P}_0 = \\frac{D}{r_s} \\end{gathered}',
            variables: [
              { symbol: 'D_1 / P_0', meaning: 'Expected Year 1 Dividend Yield' },
              { symbol: 'g_L', meaning: 'Expected Capital Gains Yield ONLY under constant growth' },
            ],
            examRule:
              'In equilibrium, Dividend Yield + Capital Gains Yield = r_s in EVERY year—even during nonconstant growth!',
          },
        ],
      },
      {
        groupTitle: 'B. Nonconstant (Multistage) Dividends & Preferred Stock',
        items: [
          {
            id: 'fl-stk-multistage',
            title: 'Multistage / Supernormal / Delayed Dividend Horizon Model',
            tag: 'Eq. 7-5',
            latex:
              '\\hat{P}_T = \\frac{D_{T+1}}{r_s - g_L} = \\frac{D_T(1 + g_L)}{r_s - g_L} \\qquad \\hat{P}_0 = \\sum_{t=1}^T \\frac{D_t}{(1 + r_s)^t} + \\frac{\\hat{P}_T}{(1 + r_s)^T}',
            variables: [
              { symbol: 'T', meaning: 'Final nonconstant year before constant growth g_L begins' },
              { symbol: 'D_{T+1}', meaning: 'First constant-growth dividend = D_T(1 + g_L)' },
              { symbol: 'P_T', meaning: 'Horizon Price sitting AT date T alongside D_T' },
            ],
            examRule:
              'Even though D_{T+1} sits in the numerator, P_T is located AT date T! Always discount (D_T + P_T) together by (1 + r_s)^T, NEVER (T + 1).',
          },
          {
            id: 'fl-stk-pref',
            title: 'Perpetual & Finite-Maturity Preferred Stock',
            tag: 'Eq. 7-6',
            latex:
              '\\begin{gathered} V_{ps} = \\frac{D_{ps}}{r_{ps}} \\qquad \\hat{r}_{ps} = \\frac{D_{ps}}{V_{ps}} \\qquad D_{ps} = \\text{Stated \\%} \\times \\text{Par} \\\\[6pt] \\text{Finite } N:\\; V_{ps} = D_{ps}\\left[\\frac{1-(1+r_{ps})^{-N}}{r_{ps}}\\right] + \\frac{\\text{Par}}{(1+r_{ps})^N} \\end{gathered}',
            variables: [
              { symbol: 'D_ps', meaning: 'Fixed annual preferred dividend (stated % ALWAYS multiplies Par Value, not market price)' },
              { symbol: 'V_ps', meaning: 'Intrinsic value / market price of preferred share' },
            ],
            examRule:
              'For quarterly preferred dividends, annualize D_{ps} = 4 × D_q (or convert periodic rate to EAR when comparing against annual yields).',
          },
        ],
      },
      {
        groupTitle: 'C. Corporate Free Cash Flow (FCF) Valuation & Value Drivers',
        items: [
          {
            id: 'fl-stk-fcf-vop',
            title: 'Value of Operations (V_op) & Horizon Value (HV_T)',
            tag: 'Eq. 7-7 / 7-8',
            latex:
              '\\begin{gathered} V_{op} = \\sum_{t=1}^T \\frac{FCF_t}{(1 + \\text{WACC})^t} + \\frac{HV_T}{(1 + \\text{WACC})^T} \\qquad HV_T = \\frac{FCF_T(1 + g_L)}{\\text{WACC} - g_L} \\\\[6pt] \\text{Constant } FCF:\\; V_{op} = \\frac{FCF_0(1 + g_L)}{\\text{WACC} - g_L} \\end{gathered}',
            variables: [
              { symbol: 'FCF_t', meaning: 'Free cash flow available to ALL investors (debt + preferred + equity)' },
              { symbol: 'WACC', meaning: 'Discount rate matching firm-wide cash flows (never use r_s here!)' },
            ],
            examRule:
              'If FCF is constant forever with zero growth (g_L = 0), V_op = FCF / WACC. Horizon Value HV_T sits at date T alongside FCF_T.',
          },
          {
            id: 'fl-stk-equity-bridge',
            title: 'Entity-to-Share Intrinsic Stock Price Bridge',
            tag: 'Eq. 7-9',
            latex:
              '\\begin{gathered} \\text{Total Entity Value} = V_{op} + \\text{Nonoperating Assets (ST Inv)} \\\\[6pt] \\hat{P}_0 = \\frac{V_{op} + \\text{NonOp Assets} - \\text{Debt} - \\text{Preferred Stock}}{n_{\\text{shares}}} \\end{gathered}',
            variables: [
              { symbol: 'NonOp Assets', meaning: 'Marketable securities / short-term investments excluded from operations' },
              { symbol: 'Debt + Pref', meaning: 'Market value of all debt & preferred claims subtracted before dividing by common shares' },
            ],
            examRule:
              'Never divide V_op directly by shares! Always ADD Nonoperating Assets and SUBTRACT Debt and Preferred Stock first.',
          },
          {
            id: 'fl-stk-drivers',
            title: 'Operating FCF Engine, ROIC Value Drivers & Market Multiples',
            tag: 'Ch 2 & Sec 7-6',
            latex:
              '\\begin{gathered} \\text{NOWC} = (\\text{Cash}+\\text{AR}+\\text{Inv}) - (\\text{AP}+\\text{Accruals}) \\qquad \\text{OpCap} = \\text{NOWC} + \\text{Net FA} \\\\[6pt] \\text{FCF} = \\text{EBIT}(1-T) - \\Delta\\text{OpCap} \\qquad \\text{ROIC} = \\frac{\\text{NOPAT}}{\\text{OpCap}} = \\frac{OP}{CR} \\end{gathered}',
            variables: [
              { symbol: 'OP, CR', meaning: 'Operating Profitability = NOPAT/Sales; Capital Requirement = OpCap/Sales' },
              { symbol: 'Value Creation', meaning: 'Higher sales growth g increases V_op ONLY when ROIC > WACC; EVA = OpCap(ROIC − WACC)' },
              { symbol: 'Multiples', meaning: 'Comparable share price = (Peer P/E) × EPS; Entity value = (Peer V/EBITDA) × EBITDA' },
            ],
            examRule:
              'Exclude Short-Term Investments and Notes Payable from NOWC! Growth destroys value whenever ROIC < WACC.',
          },
        ],
      },
    ],
  },
  {
    pageNumber: 4,
    moduleId: 'cost-of-capital',
    shortTab: '4. WACC',
    chapterTitle: 'Chapter 4: Cost of Capital (WACC)',
    chapterBadge: 'Whiteboard Ch 10 · 16e Ch 9',
    summary:
      'Target market-value weights (excluding AP & accruals), marginal after-tax cost of debt with manual Bond YTM + linear interpolation, constant-yield debt flotation, preferred stock with flotation (zero tax shield), 3 equity estimation methods, external equity flotation, and divisional betas.',
    groups: [
      {
        groupTitle: 'A. Target WACC & Market-Value Weights',
        items: [
          {
            id: 'fl-coc-wacc',
            title: 'Weighted Average Cost of Capital (WACC)',
            tag: 'Eq. 9-10',
            latex:
              '\\text{WACC} = w_d r_d(1 - T) + w_{std} r_{std}(1 - T) + w_{ps} r_{ps} + w_s r_s \\qquad \\sum w = 1.00',
            variables: [
              { symbol: 'w_d, w_std', meaning: 'Target market-value weights of L-T debt & permanent short-term notes payable' },
              { symbol: 'w_ps, w_s', meaning: 'Target market-value weights of preferred stock & common equity' },
              { symbol: 'V_investor', meaning: 'Market Debt + Market Preferred + (Shares × P_0) — EXCLUDE AP & Accruals!' },
            ],
            examRule:
              'Never include Accounts Payable, Accruals, or Book Retained Earnings separately! Market Cap (Shares × P_0) already captures all common equity + retained earnings.',
          },
        ],
      },
      {
        groupTitle: 'B. Cost of Debt (Manual YTM, Tax Shield & Flotation) & Preferred Stock',
        items: [
          {
            id: 'fl-coc-debt-ytm',
            title: 'After-Tax Cost of Debt & Manual Bond YTM Solving (No Calculator)',
            tag: 'Eq. 9-1 / Manual YTM',
            latex:
              'r_{d,\\text{AT}} = r_d(1 - T), \\quad r_d = 2 \\times r_{\\text{semi}} \\qquad V_B = INT\\left[\\frac{1-(1+r_d)^{-N}}{r_d}\\right] + \\frac{M}{(1+r_d)^N}',
            variables: [
              { symbol: 'Approx YTM', meaning: 'r_approx = [INT + (M − V_B)/N] / [(M + 2V_B)/3] (or (M + V_B)/2)' },
              { symbol: 'Interpolation', meaning: 'Test bracketing rates r_1, r_2: YTM ≈ r_1 + [(V_1 − V_B)/(V_1 − V_2)] × (r_2 − r_1)' },
              { symbol: 'Semiannual', meaning: 'Use half-year INT/2 and 2N periods to solve r_semi, then DOUBLE (× 2) before multiplying by (1 − T)!' },
            ],
            examRule:
              'Always use current marginal YTM, NEVER old historical coupon rates! Federal TCJA corporate tax T = 21% (or stated federal+state, e.g., 25%).',
          },
          {
            id: 'fl-coc-debt-flot',
            title: 'Debt With Material Flotation Costs (Constant-Yield Method)',
            tag: 'Eq. 9-2',
            latex:
              '\\begin{gathered} M(1 - F) = \\sum_{t=1}^N \\frac{INT(1 - T)}{[1 + r_d(1 - T)]^t} + \\frac{M}{[1 + r_d(1 - T)]^N} \\\\[6pt] \\text{Or solve pre-tax YTM on } P_{\\text{net}} = M(1-F), \\text{ then } \\times(1-T) \\end{gathered}',
            variables: [
              { symbol: 'F', meaning: 'Bond flotation cost fraction (material when > 0.25% × maturity years)' },
              { symbol: 'M(1 - F)', meaning: 'Net bond proceeds received by issuer at t = 0' },
            ],
            examRule:
              'Solve the pre-tax bond YTM on net proceeds M(1 − F) via Approx YTM + 2-rate interpolation, then apply (1 − T) (or solve Eq. 9-2 directly on after-tax coupons).',
          },
          {
            id: 'fl-coc-pref',
            title: 'Cost of Preferred Stock (With Flotation F, NO Tax Shield)',
            tag: 'Eq. 9-3',
            latex:
              'r_{ps} = \\frac{D_{ps}}{P_{ps}(1 - F)} \\qquad \\text{or} \\qquad r_{ps} = \\frac{D_{ps}}{P_{ps} - \\text{Dollar Flotation}}',
            variables: [
              { symbol: 'D_ps', meaning: 'Annual dividend = Stated % × Par Value (annualize quarterly dividends × 4!)' },
              { symbol: 'P_ps(1 - F)', meaning: 'Net proceeds per preferred share after underwriting fee F' },
            ],
            examRule:
              'Preferred dividends are NOT tax-deductible—NEVER multiply r_ps by (1 − T)!',
          },
        ],
      },
      {
        groupTitle: 'C. Cost of Common Equity (r_s vs. New External r_e) & Project Risk',
        items: [
          {
            id: 'fl-coc-equity-3',
            title: 'Three Methods for Internal Equity Cost (r_s) & Retention Growth',
            tag: 'Eq. 9-4 to 9-8',
            latex:
              '\\begin{gathered} \\text{CAPM: } r_s = r_{RF} + (RP_M)b_i \\qquad \\text{DCF: } r_s = \\frac{D_1}{P_0} + g_L \\\\[6pt] \\text{Bond+RP: } r_s = r_d + RP_{\\text{judg}} \\qquad g_L = (1 - \\text{Payout})(ROE) \\end{gathered}',
            variables: [
              { symbol: 'r_RF', meaning: 'Use 10-year Treasury bond yield (NOT 3-month T-bill!)' },
              { symbol: '1 - Payout', meaning: 'Retention ratio = 1 − (DPS / EPS)' },
              { symbol: 'RP_judg', meaning: 'Judgmental equity premium over company’s own bond yield (typically 3%–5%)' },
            ],
            examRule:
              'Internal retained earnings are NOT free—they carry opportunity cost r_s! If Payout = 40% and ROE = 15%, Retention = 60% → g = 0.60 × 15% = 9%.',
          },
          {
            id: 'fl-coc-ext-equity',
            title: 'Cost of New External Common Equity (r_e) & Divisional Hurdle',
            tag: 'Eq. 9-9 / Pure Play',
            latex:
              '\\begin{gathered} r_e = \\frac{D_1}{P_0(1 - F)} + g_L \\qquad \\Delta_{\\text{flotation}} = r_{e,\\text{DCF}} - r_{s,\\text{DCF}} \\\\[6pt] r_{\\text{project}} = r_{RF} + (RP_M)b_{\\text{division}} \\end{gathered}',
            variables: [
              { symbol: 'F', meaning: 'External stock underwriting flotation % (ONLY applied when issuing NEW shares!)' },
              { symbol: 'Hamada', meaning: 'Unlever/relever Pure-Play proxy betas: b_L = b_U[1 + (1 − T)(D/S)]' },
            ],
            examRule:
              'Never apply corporate-wide WACC blindly to safer or riskier divisions—adjust hurdle rate to match the specific project’s systematic beta risk!',
          },
        ],
      },
    ],
  },
  {
    pageNumber: 5,
    moduleId: 'capital-budgeting',
    shortTab: '5. Cap Budgeting',
    chapterTitle: 'Chapter 5: The Basics of Capital Budgeting',
    chapterBadge: 'Whiteboard Ch 11 · 16e Ch 10',
    summary:
      'All six capital appraisal criteria (NPV, PI, IRR with manual quadratic / linear interpolation, MIRR, Regular Payback, Discounted Payback), NPV profile crossover rate conflicts, Descartes’ multiple IRRs, and unequal-life Replacement Chain vs. EAA + Economic Life.',
    groups: [
      {
        groupTitle: 'A. Primary Wealth & Efficiency Rules (NPV & Profitability Index)',
        items: [
          {
            id: 'fl-cb-npv-pi',
            title: 'Net Present Value (NPV) & Profitability Index (PI)',
            tag: 'Eq. 10-1 / 10-4',
            latex:
              '\\text{NPV} = CF_0 + \\sum_{t=1}^N \\frac{CF_t}{(1 + r)^t} \\qquad \\text{PI} = \\frac{\\sum_{t=1}^N \\frac{CF_t}{(1+r)^t}}{|CF_0|} = 1 + \\frac{\\text{NPV}}{|CF_0|}',
            variables: [
              { symbol: 'CF_0', meaning: 'Initial investment outlay at t = 0 (negative sign)' },
              { symbol: 'r', meaning: 'Project risk-adjusted WACC (cost of capital)' },
              { symbol: 'Annuity CF', meaning: 'If CF_1..N are equal: NPV = CF_0 + CF × [1 − (1 + r)^(-N)] / r' },
            ],
            examRule:
              'GOLD STANDARD: Accept independent projects if NPV > 0 (PI > 1.0). On mutually exclusive choices, ALWAYS pick the highest positive NPV!',
          },
        ],
      },
      {
        groupTitle: 'B. IRR (Manual Solving!), MIRR & Payback Periods',
        items: [
          {
            id: 'fl-cb-irr-manual',
            title: 'Internal Rate of Return (IRR) & Manual Solving (No Calculator)',
            tag: 'Eq. 10-2 / Manual',
            latex:
              '\\sum_{t=0}^N \\frac{CF_t}{(1 + \\text{IRR})^t} = 0 \\qquad \\text{Interpolation: } \\text{IRR} \\approx r_1 + \\left(\\frac{\\text{NPV}_1}{\\text{NPV}_1 - \\text{NPV}_2}\\right)(r_2 - r_1)',
            variables: [
              { symbol: 'r_1, r_2', meaning: 'Two bracketing test rates where NPV_1 > 0 and NPV_2 < 0' },
              { symbol: '2-Yr Project', meaning: 'Solve quadratic CF_0(1+r)^2 + CF_1(1+r) + CF_2 = 0 exactly via [-b ± √(b² − 4ac)] / 2a' },
              { symbol: 'Level Annuity', meaning: 'Set PVIFA(IRR, N) = |CF_0| / CF, bracket adjacent integer rates, then interpolate' },
            ],
            examRule:
              'IRR assumes intermediate inflows reinvest at IRR (unrealistic if IRR ≫ WACC) and breaks with multiple roots when cash flows change sign ≥ 2 times.',
          },
          {
            id: 'fl-cb-mirr',
            title: 'Modified Internal Rate of Return (MIRR)',
            tag: 'Eq. 10-3',
            latex:
              '\\begin{gathered} PV_{\\text{Outflows}} = \\sum_{t=0}^N \\frac{|COF_t|}{(1 + r)^t} \\qquad TV_{\\text{Inflows}} = \\sum_{t=0}^N CIF_t(1 + r)^{N - t} \\\\[6pt] \\text{MIRR} = \\left(\\frac{TV_{\\text{Inflows}}}{PV_{\\text{Outflows}}}\\right)^{1/N} - 1 \\end{gathered}',
            variables: [
              { symbol: 'COF_t', meaning: 'Any NEGATIVE cash outflow at period t (discounted to t = 0 at WACC)' },
              { symbol: 'CIF_t', meaning: 'Any POSITIVE cash inflow at period t (compounded to Year N at WACC)' },
            ],
            examRule:
              'Always produces ONE unique rate (even for nonnormal CFs!) and assumes realistic reinvestment at WACC. Matches NPV on equal-scale, equal-life projects.',
          },
          {
            id: 'fl-cb-payback',
            title: 'Regular Payback & Discounted Payback Periods',
            tag: 'Eq. 10-5 / Liquidity',
            latex:
              '\\begin{gathered} \\text{Payback} = k + \\frac{\\text{Unrecovered Cost at Start of Yr }(k+1)}{CF_{k+1}} \\\\[6pt] \\text{Disc PB} = k_{\\text{disc}} + \\frac{\\text{Unrecovered DCF at Start of Yr }(k_{\\text{disc}}+1)}{CF_{k_{\\text{disc}}+1}/(1+r)^{k_{\\text{disc}}+1}} \\end{gathered}',
            variables: [
              { symbol: 'k', meaning: 'Last full year before cumulative recovery crosses $0' },
              { symbol: 'Level Annuity', meaning: 'Regular Payback = |CF_0| / Annual CF directly' },
            ],
            examRule:
              'Regular PB ignores TVM and post-payback cash flows; Discounted PB includes TVM (so finite DPB ⇒ NPV > 0) yet still ignores post-recovery cash flows!',
          },
        ],
      },
      {
        groupTitle: 'C. Crossover Conflicts, Unequal Lives & Optimal Economic Life',
        items: [
          {
            id: 'fl-cb-crossover',
            title: 'Crossover Rate (Incremental ΔCF) & Mutually Exclusive Conflicts',
            tag: 'NPV Profiles',
            latex:
              '\\Delta CF_t = CF_{A,t} - CF_{B,t} \\qquad \\text{Crossover Rate} = \\text{IRR}(\\Delta CF) \\;\\;\\text{where}\\;\\; \\text{NPV}_A = \\text{NPV}_B',
            variables: [
              { symbol: 'Conflict Zone', meaning: 'Whenever WACC < Crossover Rate, NPV and IRR rank the two projects OPPOSITELY' },
              { symbol: 'Manual Solve', meaning: 'Compute ΔCF_t period-by-period, test rates r_1, r_2 where NPV_Δ flips sign, and linearly interpolate' },
            ],
            examRule:
              'NPV profiles cross due to TIMING or SCALE differences. Above the crossover rate, NPV and IRR agree; below it, ALWAYS obey NPV!',
          },
          {
            id: 'fl-cb-unequal-lives',
            title: 'Unequal Lives (Replacement Chain & EAA) + Optimal Economic Life',
            tag: 'Sec. 10-9 / 10-10',
            latex:
              '\\begin{gathered} \\text{NPV}_{\\text{Extended}} = \\text{NPV}_1 + \\frac{\\text{NPV}_1}{(1+r)^k} + \\cdots \\qquad \\text{EAA} = \\frac{\\text{NPV}}{\\left[\\frac{1-(1+r)^{-N}}{r}\\right]} \\\\[6pt] \\text{NPV}_k = CF_0 + \\sum_{t=1}^k \\frac{OCF_t}{(1+r)^t} + \\frac{\\text{Salvage}_k}{(1+r)^k} \\end{gathered}',
            variables: [
              { symbol: 'k', meaning: 'Single-cycle life repeated to least common multiple horizon (e.g., 4 yrs → 8 yrs)' },
              { symbol: 'EAA', meaning: 'Equivalent Annual Annuity (always selects the same winner as Replacement Chain under constant prices)' },
              { symbol: 'Economic Life', meaning: 'Operating horizon k* maximizing NPV_k including Year-k after-tax salvage value' },
            ],
            examRule:
              'Apply Replacement Chain / EAA ONLY when unequal-life projects are mutually exclusive AND repeatable! Otherwise compare raw single-cycle NPVs.',
          },
        ],
      },
    ],
  },
];
