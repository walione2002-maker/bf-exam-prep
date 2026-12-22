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
  moduleId:
    | 'tvm'
    | 'risk-return'
    | 'stocks-valuation'
    | 'cost-of-capital'
    | 'capital-budgeting';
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
    shortTab: 'Ch 5 · TVM',
    chapterTitle: 'Chapter 5: Time Value of Money',
    chapterBadge: 'Brigham & Houston 15e · Ch 5 (Sec. 5-1 to 5-18)',
    summary:
      'Complete Brigham & Houston 15e Chapter 5 Appendix C equations and manual algebraic rearrangements: lump sums, ordinary vs. due annuities, perpetuities, uneven cash flows, semiannual/nonannual compounding & EFF%, fractional periods, and amortized loans.',
    groups: [
      {
        groupTitle: 'A. Lump Sums & Manual Inverse Formulas (PMT = 0)',
        items: [
          {
            id: 'fl-tvm-lump-fv-pv',
            title: 'Lump-Sum FV & PV (+N ↔ −N Twin)',
            tag: '15e Eq. 5.1 / 5.2',
            latex: 'FV_N = PV(1 + I)^{+N} \\qquad PV = FV_N(1 + I)^{-N}',
            variables: [
              { symbol: 'PV', meaning: 'Present Value at t = 0 (or start of compounding window)' },
              { symbol: 'FV_N', meaning: 'Future Value at end of period N' },
              { symbol: 'I', meaning: 'Periodic interest rate as decimal (e.g., 8% = 0.08)' },
              { symbol: '+N ↔ −N', meaning: 'Forward uses +N; backward flips ONLY the exponent to −N!' },
            ],
            examRule:
              'Same core formula! Moving cash forward multiplies by (1 + I)^{+N}; moving backward simply flips +N to −N.',
          },
          {
            id: 'fl-tvm-solve-i-n',
            title: 'Solving Rate (I) & Periods (N) Algebraically (No Calculator)',
            tag: '15e Sec. 5-4 / 5-5',
            latex: 'I = \\left(\\frac{FV_N}{PV}\\right)^{1/N} - 1 \\qquad N = \\frac{\\ln(FV_N / PV)}{\\ln(1 + I)}',
            variables: [
              { symbol: '(FV/PV)^{1/N} - 1', meaning: 'Exact N-th root compound annual growth rate' },
              { symbol: 'ln(·)', meaning: 'Natural logarithm evaluated directly from the ratio' },
            ],
            examRule:
              'Never divide total percentage growth by N! Use the (1/N) power for I and ln(FV/PV) / ln(1 + I) for N.',
          },
        ],
      },
      {
        groupTitle: 'B. Ordinary Annuities (Period-End) & Annuity Due (Period-Start)',
        items: [
          {
            id: 'fl-tvm-ord-ann',
            title: 'Ordinary Annuity FVA & PVA (−N Mirror Twin)',
            tag: '15e Eq. 5.3–5.5',
            latex:
              'FVA_N = PMT\\left[\\frac{(1 + I)^{+N} - 1}{+I}\\right] \\qquad PVA_N = PMT\\left[\\frac{(1 + I)^{-N} - 1}{-I}\\right]',
            variables: [
              { symbol: 'PMT', meaning: 'Equal periodic payment at END of each period (t = 1..N)' },
              { symbol: '−N Twin', meaning: 'Take FVA and change +N → −N and +I → −I (identical to FVA / (1+I)^N)' },
            ],
            examRule:
              'Memorize ONLY FVA: replace +N with −N and divide by −I! Both [(1+I)^−N − 1]/(−I) and [1 − (1+I)^−N]/I give the exact same number.',
          },
          {
            id: 'fl-tvm-solve-pmt-n',
            title: 'Solving Ordinary Annuity Payment (PMT) & Periods (N)',
            tag: '15e Sec. 5-10',
            latex:
              '\\begin{gathered} PMT = \\frac{PVA_N}{\\left[\\frac{(1+I)^{-N}-1}{-I}\\right]} = \\frac{FVA_N}{\\left[\\frac{(1+I)^N-1}{I}\\right]} \\\\[6pt] N = \\frac{-\\ln\\left(1 - \\frac{PVA \\cdot I}{PMT}\\right)}{\\ln(1+I)} = \\frac{\\ln\\left(1 + \\frac{FVA \\cdot I}{PMT}\\right)}{\\ln(1+I)} \\end{gathered}',
            variables: [
              { symbol: 'PMT', meaning: 'Required constant installment for loan repayment or savings goal' },
              { symbol: 'N', meaning: 'Number of equal payments required to amortize PV or reach FV' },
            ],
            examRule:
              'For savings targets with an existing lump sum, compound the lump sum to FV_N first, subtract from the goal, then divide the remaining gap by FVIFA.',
          },
          {
            id: 'fl-tvm-ann-due',
            title: 'Annuity Due (Period-Start t = 0..N−1) & Deferred Streams',
            tag: '15e Eq. 5.4 / 5.5a',
            latex:
              'FVA_{\\text{due}} = FVA_{\\text{ordinary}}(1 + I) \\qquad PVA_{\\text{due}} = PVA_{\\text{ordinary}}(1 + I) \\qquad PMT_{\\text{due}} = \\frac{PMT_{\\text{ord}}}{1 + I}',
            variables: [
              { symbol: '(1 + I)', meaning: 'Exact 1-period multiplier because every payment arrives 1 period earlier' },
              { symbol: 'Deferred PV', meaning: 'If 1st payment is at t = m, discount PVA_ordinary back (m − 1) extra periods' },
            ],
            examRule:
              'Always compute the Ordinary Annuity value FIRST, then multiply PV/FV by (1 + I) (or divide required PMT by (1 + I)) when payments start immediately.',
          },
        ],
      },
      {
        groupTitle: 'C. Perpetuities & Uneven Cash Flow Streams (Sec. 5-11 to 5-14)',
        items: [
          {
            id: 'fl-tvm-perp',
            title: 'Level & Growing Perpetuities (PVA as N → ∞)',
            tag: '15e Eq. 5.6 ↔ Eq. 9.2',
            latex:
              'PV_{\\text{Perp}} = \\frac{PMT}{I} \\qquad PV_{\\text{Growing Perp}} = \\frac{PMT_1}{I - g} \\;\\; (I > g)',
            variables: [
              { symbol: 'PMT', meaning: 'Constant payment occurring at the end of every period forever' },
              { symbol: 'g', meaning: 'Constant growth rate (< I) — exact same form as Ch 9 Gordon P_0!' },
            ],
            examRule:
              'Perpetuity is NOT a separate formula—as N → ∞, (1+I)^−N vanishes to 0 leaving PMT / I. Replace PMT with D_1 and I with (r_s − g) for Ch 9 stocks!',
          },
          {
            id: 'fl-tvm-uneven',
            title: 'Uneven Cash Flow Stream (PV & FV)',
            tag: '15e Eq. 5.7',
            latex:
              'PV = \\sum_{t=1}^N \\frac{CF_t}{(1 + I)^t} \\qquad FV = \\sum_{t=1}^N CF_t(1 + I)^{N - t} = PV(1 + I)^N',
            variables: [
              { symbol: 'CF_t', meaning: 'Specific cash flow at end of period t (include $0 years in exponents!)' },
            ],
            examRule:
              'Shortcut for FV of an uneven stream: compute PV at t = 0 term-by-term first, then multiply that single PV by (1 + I)^N!',
          },
        ],
      },
      {
        groupTitle: 'D. Nonannual Compounding, EFF%, Fractional Periods & Amortization',
        items: [
          {
            id: 'fl-tvm-ear',
            title: 'APR ↔ EFF% Exact Power-Inverse Twins (+M ↔ 1/M)',
            tag: '15e Eq. 5.8–5.10 / App. C',
            latex:
              '\\begin{gathered} \\text{EFF\\%} = \\left(1 + \\frac{I_{\\text{NOM}}}{M}\\right)^{+M} - 1 \\quad\\Longleftrightarrow\\quad I_{\\text{NOM}} = M\\left[(1 + \\text{EFF\\%})^{1/M} - 1\\right] \\\\[6pt] I_{\\text{PER}} = \\frac{I_{\\text{NOM}}}{M}, \\quad N_{\\text{total}} = NM, \\quad FV_N = PV\\left(1 + \\frac{I_{\\text{NOM}}}{M}\\right)^{MN} \\end{gathered}',
            variables: [
              { symbol: 'M', meaning: 'Compounding periods per year (2 = semi, 4 = quarterly, 12 = monthly, 365 = daily)' },
              { symbol: '+M ↔ 1/M', meaning: 'APR → EFF% raises to +M; EFF% → APR reverses with 1/M power and × M!' },
              { symbol: 'EFF% vs APR', meaning: 'EFF% (EAR) includes intra-year compounding; APR = I_PER × M' },
            ],
            examRule:
              'When payments are annual but the quoted rate compounds monthly/quarterly, discount using EFF% (or match I_PER to payment frequency)!',
          },
          {
            id: 'fl-tvm-amort',
            title: 'Amortized Loan PMT, Interest/Principal Split & Remaining Balance',
            tag: '15e Sec. 5-18',
            latex:
              '\\begin{gathered} PMT = \\frac{\\text{Loan}}{\\left[\\frac{(1+I_{\\text{PER}})^{-N} - 1}{-I_{\\text{PER}}}\\right]} \\qquad \\text{Bal}_t = PMT\\left[\\frac{(1+I_{\\text{PER}})^{-(N-t)} - 1}{-I_{\\text{PER}}}\\right] \\\\[6pt] \\text{Int}_t = \\text{BegBal}_t \\times I_{\\text{PER}} \\qquad \\text{Prin}_t = PMT - \\text{Int}_t \\end{gathered}',
            variables: [
              { symbol: 'BegBal_t', meaning: 'Remaining principal at start of period t (= EndBal_{t-1})' },
              { symbol: 'N - t', meaning: 'Same (−N) PVIFA twin evaluated on remaining (N − t) payments' },
            ],
            examRule:
              'Interest is deducted FIRST from fixed PMT each period; the remainder reduces principal so interest falls and principal rises over time.',
          },
        ],
      },
    ],
  },
  {
    pageNumber: 2,
    moduleId: 'risk-return',
    shortTab: 'Ch 8 · Risk & CAPM',
    chapterTitle: 'Chapter 8: Risk and Rates of Return',
    chapterBadge: 'Brigham & Houston 15e · Ch 8 (Sec. 8-1 to 8-6)',
    summary:
      'Complete Brigham & Houston 15e Chapter 8 Appendix C equations: discrete state probability distributions, historical sample Est. σ (N − 1), Coefficient of Variation, Sharpe Ratio, Portfolio Return & Diversification, Beta & Portfolio Beta, CAPM / SML Shifts, and Sec. 8-5 Concerns About Beta & CAPM.',
    groups: [
      {
        groupTitle: 'A. Stand-Alone Return, Volatility, CV & Sharpe Ratio',
        items: [
          {
            id: 'fl-rr-discrete',
            title: 'Discrete Probability Distribution: Expected Return, SD, CV & Sharpe Ratio',
            tag: '15e Eq. 8.1–8.3 / Sec. 8-2D',
            latex:
              '\\begin{gathered} \\hat{r} = \\sum_{i=1}^N P_i r_i \\qquad \\sigma = \\sqrt{\\sum_{i=1}^N (r_i - \\hat{r})^2 P_i} \\\\[6pt] CV = \\frac{\\sigma}{\\hat{r}} \\qquad \\text{Sharpe Ratio} = \\frac{\\text{Return} - r_{RF}}{\\sigma} \\end{gathered}',
            variables: [
              { symbol: 'P_i', meaning: 'Probability of economic state i (must sum to 1.00)' },
              { symbol: 'CV', meaning: 'Risk per unit of expected return (LOWER is better)' },
              { symbol: 'Sharpe Ratio', meaning: 'Excess return per unit of stand-alone risk σ (HIGHER is better; T-bill = 0)' },
            ],
            examRule:
              'When probabilities P_i are given, multiply squared deviations directly by P_i—NEVER divide by (N − 1)!',
          },
          {
            id: 'fl-rr-historical',
            title: 'Historical Mean & Estimated Sample Standard Deviation (N − 1 Rule)',
            tag: '15e Eq. 8.2a / Table 8.3',
            latex:
              '\\bar{r}_{\\text{Avg}} = \\frac{1}{N}\\sum_{t=1}^N r_t \\qquad \\text{Est. } \\sigma = \\sqrt{\\frac{\\sum_{t=1}^N (r_t - \\bar{r}_{\\text{Avg}})^2}{N - 1}}',
            variables: [
              { symbol: 'N', meaning: 'Number of historical years/observations in sample (notation per 15e Eq. 8.2a)' },
              { symbol: 'N - 1', meaning: 'Degrees-of-freedom denominator for unbiased sample SD (matches Excel STDEV)' },
            ],
            examRule:
              'Always divide historical squared deviations by (N − 1), NOT N! In historical tables (ST-2, 8-20, 8-22), compute annual portfolio return first, then Est. σ.',
          },
        ],
      },
      {
        groupTitle: 'B. Portfolio Return, Correlation & Diversification',
        items: [
          {
            id: 'fl-rr-port-er',
            title: 'Portfolio Expected Return',
            tag: '15e Eq. 8.4',
            latex:
              '\\hat{r}_p = \\sum_{i=1}^N w_i \\hat{r}_i = w_1\\hat{r}_1 + w_2\\hat{r}_2 + \\cdots + w_N\\hat{r}_N',
            variables: [
              { symbol: 'w_i', meaning: 'Portfolio dollar weight invested in asset i (Sum w_i = 1.00)' },
              { symbol: 'r_{p,t}', meaning: 'Year-by-year realized return = w_A r_{A,t} + w_B r_{B,t}' },
            ],
            examRule:
              'Expected return and Beta are linear weighted averages; standard deviation σ_p is NOT!',
          },
          {
            id: 'fl-rr-div-benefit',
            title: 'Two-Asset Portfolio SD & Diversifiable vs. Market Risk',
            tag: '15e Sec. 8-3B / 8-3C',
            latex:
              '\\begin{gathered} \\sigma_p = \\sqrt{w_1^2\\sigma_1^2 + w_2^2\\sigma_2^2 + 2w_1w_2\\rho_{12}\\sigma_1\\sigma_2} \\\\[6pt] \\text{Total Risk} = \\text{Diversifiable (Company-Specific)} + \\text{Market (Systematic)} \\end{gathered}',
            variables: [
              { symbol: 'ρ_12', meaning: 'Correlation in [−1.0, +1.0]; ρ < +1 lowers σ_p below weighted avg' },
              { symbol: 'σ_M ≈ 20%', meaning: 'Diversifying across ~40–50 random stocks removes diversifiable risk' },
            ],
            examRule:
              'Never average individual standard deviations to get portfolio risk unless ρ = +1.0!',
          },
        ],
      },
      {
        groupTitle: 'C. Systematic Risk (Beta), CAPM / SML & Sec. 8-5 Concerns',
        items: [
          {
            id: 'fl-rr-corr-cov-beta',
            title: 'Beta Coefficient (b_i), Slope Formula & Portfolio Beta',
            tag: '15e Eq. 8.5 & App. C',
            latex:
              '\\begin{gathered} b_i = \\left(\\frac{\\sigma_i}{\\sigma_M}\\right)\\rho_{i,M} = \\frac{\\sum_{t=1}^N (r_{i,t}-\\bar{r}_i)(r_{M,t}-\\bar{r}_M)}{\\sum_{t=1}^N (r_{M,t}-\\bar{r}_M)^2} \\\\[6pt] b_p = \\sum_{i=1}^N w_i b_i \\qquad \\text{Equal-Weight Swap: } b_{\\text{new}} = b_{\\text{old}} + \\frac{b_{\\text{bought}} - b_{\\text{sold}}}{N} \\end{gathered}',
            variables: [
              { symbol: 'b_i', meaning: 'Systematic risk relative to the market portfolio (average stock b = 1.0)' },
              { symbol: 'N', meaning: 'Number of equally weighted holdings (e.g., 20 stocks in Prob 8-14)' },
            ],
            examRule:
              'Diversified investors are compensated ONLY for systematic market risk (Beta).',
          },
          {
            id: 'fl-rr-capm-sml',
            title: 'CAPM Security Market Line (SML), Shifts & Alpha',
            tag: '15e Eq. 8.6 / 8.7 / App. C',
            latex:
              '\\begin{gathered} RP_M = r_M - r_{RF} \\qquad RP_i = (RP_M)b_i \\\\[6pt] r_i = r_{RF} + (r_M - r_{RF})b_i = r_{RF} + (RP_M)b_i \\qquad \\Delta r_i = \\Delta IP + b_i(\\Delta RP_M) \\end{gathered}',
            variables: [
              { symbol: 'r_RF', meaning: 'Nominal risk-free rate = r* + IP (SML intercept; parallel shift)' },
              { symbol: 'RP_M', meaning: 'Market Risk Premium = r_M − r_{RF} (SML slope; rotates with risk aversion)' },
              { symbol: 'Alpha (α)', meaning: 'Expected/Realized − Required CAPM return (> 0 plots above SML)' },
            ],
            examRule:
              'Read carefully: "market return r_M" needs (− r_RF); "market risk premium RP_M" is ALREADY (r_M − r_RF). Doubling beta doubles ONLY b_i × RP_M, NOT total r_i.',
          },
          {
            id: 'fl-rr-fama-french',
            title: 'Concerns About Beta and the CAPM (Fama & French)',
            tag: '15e Sec. 8-5',
            latex: '\\text{Empirical Findings: Firm Size (Small Firms)} \\;\\&\\; \\text{Market/Book Ratio (Low M/B)}',
            variables: [
              { symbol: 'Sec. 8-5 Note', meaning: 'Fama & French found small firms and firms with low market/book ratios earned higher returns, with no historical relationship to beta' },
              { symbol: 'Practical Role', meaning: 'Single-factor CAPM remains the most widely used method for estimating required stock returns' },
            ],
            examRule:
              'Use single-factor CAPM for all calculations; note Fama & French (size + low market/book) when answering conceptual critiques of CAPM.',
          },
        ],
      },
    ],
  },
  {
    pageNumber: 3,
    moduleId: 'stocks-valuation',
    shortTab: 'Ch 9 · Stocks & Valuation',
    chapterTitle: 'Chapter 9: Stocks and Their Valuation',
    chapterBadge: 'Brigham & Houston 15e · Ch 9 (Sec. 9-1 to 9-8 & App. 9A)',
    summary:
      'Complete Brigham & Houston 15e Chapter 9 Appendix C equations: DDM, Constant & Zero Growth, Yields, Retention Growth, Nonconstant Horizon P_N, Sec. 9-7 Enterprise-Based (FCF) Model & EV/EBITDA Bridge, Preferred Stock (Eq. 9.10 & 9.10a), and Appendix 9A Equilibrium.',
    groups: [
      {
        groupTitle: 'A. Dividend Discount Models (Sec. 9-4 to 9-6)',
        items: [
          {
            id: 'fl-stk-gordon',
            title: 'General DDM & Gordon Constant Growth Formula',
            tag: '15e Eq. 9.1 / 9.2',
            latex:
              '\\begin{gathered} \\hat{P}_0 = \\sum_{t=1}^{\\infty} \\frac{D_t}{(1 + r_s)^t} \\qquad \\hat{P}_t = \\hat{P}_0(1 + g)^t \\\\[6pt] \\text{Constant } (g < r_s):\\; \\hat{P}_0 = \\frac{D_1}{r_s - g} = \\frac{D_0(1 + g)}{r_s - g} \\end{gathered}',
            variables: [
              { symbol: 'D_0', meaning: 'Most recent dividend JUST paid (multiply by 1 + g to get D_1!)' },
              { symbol: 'D_1', meaning: 'Expected dividend at end of Year 1 (use directly!)' },
              { symbol: 'r_s', meaning: 'Required rate of return from Ch 8 CAPM' },
              { symbol: 'g', meaning: 'Constant expected annual growth rate (must satisfy g < r_s)' },
            ],
            examRule:
              'Always verify D_0 ("just paid") vs. D_1 ("expected next year"). Rearranging for r_s unlocks the Ch 10 DCF Cost of Equity!',
          },
          {
            id: 'fl-stk-yields',
            title: 'Expected Return Decomposition, Retention Growth & Zero-Growth',
            tag: '15e Eq. 9.3–9.5',
            latex:
              '\\begin{gathered} \\hat{r}_s = \\underbrace{\\frac{D_1}{P_0}}_{\\text{Div Yield}} + \\underbrace{g}_{\\text{Cap Gains Yield}} \\qquad g = (1 - \\text{Payout Ratio}) \\times \\text{ROE} \\\\[6pt] \\text{Zero Growth } (g = 0):\\; \\hat{P}_0 = \\frac{D}{r_s} \\end{gathered}',
            variables: [
              { symbol: 'D_1 / P_0', meaning: 'Expected dividend yield during Year 1' },
              { symbol: '(P_1 − P_0)/P_0', meaning: 'Capital gains yield (= g under constant growth)' },
            ],
            examRule:
              'In equilibrium r̂_s = r_s, and Dividend Yield + Capital Gains Yield = r_s in EVERY year—even during supernormal growth.',
          },
          {
            id: 'fl-stk-multistage',
            title: 'Nonconstant (Supernormal / Delayed) Growth Horizon Value P̂_N',
            tag: '15e Eq. 9.6 / App. C',
            latex:
              '\\hat{P}_N = \\frac{D_{N+1}}{r_s - g} = \\frac{D_N(1 + g)}{r_s - g} \\qquad \\hat{P}_0 = \\sum_{t=1}^N \\frac{D_t}{(1 + r_s)^t} + \\frac{\\hat{P}_N}{(1 + r_s)^N}',
            variables: [
              { symbol: 'N', meaning: 'Horizon year (last year of nonconstant growth before constant g begins)' },
              { symbol: 'D_{N+1}', meaning: 'First steady-state constant-growth dividend = D_N(1 + g)' },
              { symbol: 'P̂_N', meaning: 'Horizon value standing AT date N alongside D_N' },
            ],
            examRule:
              'Discount (D_N + P̂_N) back by (1 + r_s)^N — NEVER (N + 1)!',
          },
        ],
      },
      {
        groupTitle: 'B. Enterprise-Based / Corporate Valuation Model (Sec. 9-7)',
        items: [
          {
            id: 'fl-stk-fcf-vop',
            title: 'Value of Operations (V_op) & Horizon Value (HV_N)',
            tag: '15e Eq. 9.7 / 9.8',
            latex:
              '\\begin{gathered} V_{\\text{Company\'s Operations}} = \\sum_{t=1}^N \\frac{FCF_t}{(1 + \\text{WACC})^t} + \\frac{HV_N}{(1 + \\text{WACC})^N} \\\\[6pt] HV_N = \\frac{FCF_{N+1}}{\\text{WACC} - g_{FCF}} = \\frac{FCF_N(1 + g_{FCF})}{\\text{WACC} - g_{FCF}} \\end{gathered}',
            variables: [
              { symbol: 'FCF_t', meaning: 'Operating free cash flow available to all investors = [EBIT(1−T)+Depr] − [CapEx+ΔNOWC]' },
              { symbol: 'WACC', meaning: 'Weighted average cost of capital from Ch 10 (NEVER discount FCF at r_s!)' },
            ],
            examRule:
              'Works even for high-growth zero-dividend firms! Pair FCF with WACC (and Dividends with r_s).',
          },
          {
            id: 'fl-stk-equity-bridge',
            title: 'Entity-to-Equity Bridge & EV/EBITDA Alternative',
            tag: '15e Eq. 9.9 & Sec. 9-7',
            latex:
              '\\begin{gathered} \\hat{P}_0 = \\frac{V_{\\text{op}} + \\text{Non-Operating Assets} - \\text{Debt} - \\text{Preferred Stock}}{\\text{Shares Outstanding}} \\\\[6pt] \\text{EV} = (\\text{EV/EBITDA})_{\\text{ind}} \\times \\text{EBITDA} \\implies \\text{Equity} = \\text{EV} + \\text{Cash} - \\text{Debt} \\end{gathered}',
            variables: [
              { symbol: 'Non-Op Assets', meaning: 'Short-term marketable securities / cash above operating needs' },
              { symbol: 'Debt + Pref', meaning: 'Market value of all debt & preferred claims subtracted before dividing by shares' },
            ],
            examRule:
              'Never divide V_op directly by shares when Non-Operating Assets, Debt, or Preferred Stock exist!',
          },
        ],
      },
      {
        groupTitle: 'C. Preferred Stock & Equilibrium (Sec. 9-8 & App. 9A)',
        items: [
          {
            id: 'fl-stk-pref',
            title: 'Perpetual Preferred Stock Value & Expected Return',
            tag: '15e Eq. 9.10 / 9.10a',
            latex:
              'V_p = \\frac{D_p}{r_p} \\qquad \\hat{r}_p = \\frac{D_p}{V_p} \\qquad \\text{Quarterly EFF\\%} = \\left(1 + \\frac{D_q}{V_p}\\right)^4 - 1',
            variables: [
              { symbol: 'D_p', meaning: 'Fixed annual preferred dividend (= Stated % × Par; 4 × D_q if quarterly)' },
              { symbol: 'V_p, r_p', meaning: 'Value and required yield of preferred stock (15e subscript p)' },
            ],
            examRule:
              'Preferred stock is Gordon Growth with g = 0 (and identical to Ch 5 Perpetuity!). Check annual vs. quarterly dividends carefully.',
          },
        ],
      },
    ],
  },
  {
    pageNumber: 4,
    moduleId: 'cost-of-capital',
    shortTab: 'Ch 10 · Cost of Capital',
    chapterTitle: 'Chapter 10: The Cost of Capital (WACC)',
    chapterBadge: 'Brigham & Houston 15e · Ch 10 (Sec. 10-1 to 10-10)',
    summary:
      'Complete Brigham & Houston 15e Chapter 10 Appendix C equations: Target/Market-Value weights (excluding AP & accruals), marginal after-tax cost of debt r_d(1 − T), preferred stock r_p = D_p/P_p, 3 methods for retained earnings r_s, new external equity r_e with flotation F, RE Breakpoint, and Divisional Risk Adjustment.',
    groups: [
      {
        groupTitle: 'A. Composite WACC & Capital Weights (Sec. 10-1, 10-2 & 10-7)',
        items: [
          {
            id: 'fl-coc-wacc',
            title: 'Weighted Average Cost of Capital (WACC)',
            tag: '15e Eq. 10.1',
            latex:
              '\\text{WACC} = w_d r_d(1 - T) + w_p r_p + w_c r_s \\qquad (w_d + w_p + w_c = 1.00)',
            variables: [
              { symbol: 'w_d, w_p, w_c', meaning: 'Target or market-value proportions of Debt, Preferred, and Common Equity' },
              { symbol: 'Investor Capital', meaning: 'Notes Payable + L-T Bonds + Preferred + (Shares × P_0) — EXCLUDE AP & Accruals!' },
              { symbol: 'T', meaning: 'Marginal corporate tax rate (used ONLY on debt interest)' },
            ],
            examRule:
              'Exclude spontaneous Accounts Payable and Accruals from WACC weights, and use market values (never book equity) when target weights are not given.',
          },
        ],
      },
      {
        groupTitle: 'B. Cost of Debt (Sec. 10-3) & Preferred Stock (Sec. 10-4)',
        items: [
          {
            id: 'fl-coc-debt-ytm',
            title: 'After-Tax Cost of Debt & Manual Bond YTM Solving',
            tag: '15e Eq. 10.2',
            latex:
              'r_d(1 - T) = r_d - r_d T, \\quad r_d = 2 \\times r_{\\text{semi}} \\qquad V_B = INT\\left[\\frac{1-(1+r_d)^{-N}}{r_d}\\right] + \\frac{M}{(1+r_d)^N}',
            variables: [
              { symbol: 'Approx YTM', meaning: 'r_approx = [INT + (M − V_B)/N] / [(M + 2V_B)/3]' },
              { symbol: 'Interpolation', meaning: 'Bracket trial rates r_1, r_2: YTM ≈ r_1 + [(V_1 − V_B)/(V_1 − V_2)] × (r_2 − r_1)' },
              { symbol: 'Semiannual', meaning: 'Solve periodic YTM on INT/2 and 2N periods, then DOUBLE (× 2) before (1 − T)!' },
            ],
            examRule:
              'Always use YTM on NEW debt — NEVER historical coupon rates! Multiply by (1 − T) ONLY for debt.',
          },
          {
            id: 'fl-coc-pref',
            title: 'Cost of Preferred Stock (NO Tax Shield)',
            tag: '15e Eq. 10.3',
            latex:
              'r_p = \\frac{D_p}{P_p} \\qquad \\text{(with flotation } F_p:\\; r_p = \\frac{D_p}{P_p(1 - F_p)}\\text{)}',
            variables: [
              { symbol: 'D_p', meaning: 'Annual fixed preferred dividend (multiply quarterly × 4)' },
              { symbol: 'P_p', meaning: 'Current market price of preferred stock (before flotation fee F_p)' },
            ],
            examRule:
              'Preferred dividends are NOT tax-deductible — NEVER multiply r_p by (1 − T)!',
          },
        ],
      },
      {
        groupTitle: 'C. Common Equity r_s vs. r_e (Sec. 10-5 & 10-6) & Divisional Risk (Sec. 10-9)',
        items: [
          {
            id: 'fl-coc-equity-3',
            title: 'Three Methods for Cost of Retained Earnings (r_s)',
            tag: '15e Eq. 10.4–10.8',
            latex:
              '\\begin{gathered} \\text{CAPM: } r_s = r_{RF} + (RP_M)b_i \\qquad \\text{DCF: } r_s = \\frac{D_1}{P_0} + g \\\\[6pt] \\text{Bond+RP: } r_s = r_d + RP_{\\text{judg (3\\%–5\\%)}} \\qquad g = (1 - \\text{Payout})(ROE) \\end{gathered}',
            variables: [
              { symbol: 'r_RF', meaning: 'Risk-free Treasury rate consistent with RP_M' },
              { symbol: 'RP_judg', meaning: 'Judgmental equity premium above firm’s own bond yield (3%–5%, midpoint 4%)' },
              { symbol: 'Retention g', meaning: '15e Eq. 9.4 sustainable growth from retained earnings' },
            ],
            examRule:
              'Retained earnings are NOT free — they carry opportunity cost r_s!',
          },
          {
            id: 'fl-coc-ext-equity',
            title: 'New External Common Stock (r_e), RE Breakpoint & Divisional Hurdle',
            tag: '15e Eq. 10.9–10.10 / Sec. 10-9',
            latex:
              '\\begin{gathered} r_e = \\frac{D_1}{P_0(1 - F)} + g = r_s + \\text{Flotation Adjustment} \\\\[6pt] \\text{RE Breakpoint} = \\frac{\\text{Addition to Retained Earnings}}{w_c} \\qquad r_{\\text{div}} = r_{RF} + (RP_M)b_{\\text{div}} \\end{gathered}',
            variables: [
              { symbol: 'RE Breakpoint', meaning: 'Maximum capital budget before retained earnings run out and r_e kicks in' },
              { symbol: 'Addition to RE', meaning: 'Net Income × (1 − Dividend Payout Ratio)' },
            ],
            examRule:
              'Above RE Breakpoint, swap r_s for r_e inside WACC! For divisions with different risk, adjust the hurdle rate upward/downward (Sec. 10-9).',
          },
        ],
      },
    ],
  },
  {
    pageNumber: 5,
    moduleId: 'capital-budgeting',
    shortTab: 'Ch 11 · Capital Budgeting',
    chapterTitle: 'Chapter 11: The Basics of Capital Budgeting',
    chapterBadge: 'Brigham & Houston 15e · Ch 11 (Sec. 11-1 to 11-10)',
    summary:
      'Complete Brigham & Houston 15e Chapter 11 Appendix C equations: all 5 core evaluation metrics (NPV, IRR with manual interpolation, MIRR, Regular Payback, Discounted Payback), Multiple IRRs, Reinvestment Assumptions, and NPV Profiles / Crossover Rate for case-study exam questions.',
    groups: [
      {
        groupTitle: 'A. Primary Wealth Criterion: Net Present Value (Sec. 11-2)',
        items: [
          {
            id: 'fl-cb-npv-pi',
            title: 'Net Present Value (NPV) & Decision Rules',
            tag: '15e Eq. 11.1',
            latex:
              '\\text{NPV} = CF_0 + \\frac{CF_1}{(1+r)^1} + \\cdots + \\frac{CF_N}{(1+r)^N} = \\sum_{t=0}^N \\frac{CF_t}{(1 + r)^t}',
            variables: [
              { symbol: 'CF_0', meaning: 'Initial investment outlay at t = 0 (negative cash flow)' },
              { symbol: 'r', meaning: 'Project risk-adjusted WACC (from Ch 10)' },
              { symbol: 'Annuity CF', meaning: 'If CF_1..N are equal: NPV = CF_0 + CF × [1 − (1 + r)^−N] / r' },
            ],
            examRule:
              'GOLD STANDARD (Sec. 11-9): Independent → accept if NPV > 0. Mutually exclusive → ALWAYS accept highest positive NPV!',
          },
        ],
      },
      {
        groupTitle: 'B. IRR (Sec. 11-3), Multiple IRRs (11-4) & MIRR (11-5 & 11-6)',
        items: [
          {
            id: 'fl-cb-irr-manual',
            title: 'Internal Rate of Return (IRR) & Multiple IRRs',
            tag: '15e Eq. 11.2 / Sec. 11-4',
            latex:
              '\\sum_{t=0}^N \\frac{CF_t}{(1 + \\text{IRR})^t} = 0 \\qquad \\text{Interpolation: } \\text{IRR} \\approx r_1 + \\left(\\frac{\\text{NPV}_1}{\\text{NPV}_1 - \\text{NPV}_2}\\right)(r_2 - r_1)',
            variables: [
              { symbol: 'r_1, r_2', meaning: 'Bracketing trial discount rates where NPV_1 > 0 and NPV_2 < 0' },
              { symbol: '2-Yr Project', meaning: 'Solve quadratic CF_0(1+r)^2 + CF_1(1+r) + CF_2 = 0 (e.g. Project M: 25% & 400%)' },
              { symbol: 'Non-Normal CFs', meaning: 'More than 1 sign change produces multiple IRRs — rely on NPV & MIRR!' },
            ],
            examRule:
              'IRR assumes inflows reinvest at IRR (often unrealistic), whereas NPV & MIRR assume realistic reinvestment at WACC (Sec. 11-5).',
          },
          {
            id: 'fl-cb-mirr',
            title: 'Modified Internal Rate of Return (MIRR)',
            tag: '15e Eq. 11.2a / App. C',
            latex:
              '\\begin{gathered} PV_{\\text{costs}} = \\sum_{t=0}^N \\frac{|COF_t|}{(1 + r)^t} \\qquad TV = \\sum_{t=0}^N CIF_t(1 + r)^{N - t} \\\\[6pt] PV_{\\text{costs}} = \\frac{TV}{(1 + \\text{MIRR})^N} \\implies \\text{MIRR} = \\left(\\frac{TV}{PV_{\\text{costs}}}\\right)^{1/N} - 1 \\end{gathered}',
            variables: [
              { symbol: 'COF_t', meaning: 'Any negative cash outflow at period t (discounted at WACC r to t = 0)' },
              { symbol: 'CIF_t', meaning: 'Any positive cash inflow at period t (compounded at WACC r to terminal Year N)' },
            ],
            examRule:
              'MIRR is literally Ch 5 Lump-Sum CAGR [(FV/PV)^(1/N) − 1] applied to Terminal Inflows / PV of Costs! Always yields one unique rate.',
          },
        ],
      },
      {
        groupTitle: 'C. NPV Profiles / Crossover (Sec. 11-7) & Payback (Sec. 11-8)',
        items: [
          {
            id: 'fl-cb-crossover',
            title: 'NPV Profiles, Crossover Rate (ΔCF) & Ranking Conflicts',
            tag: '15e Sec. 11-7',
            latex:
              '\\Delta CF_t = CF_{S,t} - CF_{L,t} \\qquad \\text{Crossover Rate} = \\text{IRR}(\\Delta CF) \\;\\;\\text{where}\\;\\; \\text{NPV}_S = \\text{NPV}_L',
            variables: [
              { symbol: 'Conflict Zone', meaning: 'Whenever WACC < Crossover Rate, NPV favors L while IRR favors S!' },
              { symbol: 'Examples', meaning: 'Table 11.1 S vs. L Crossover = 11.98%; Case 11-24 = 8.68%; ST-2 X vs. Y = 6.22%' },
            ],
            examRule:
              'Profiles cross from timing or scale differences. Below the crossover rate, ALWAYS pick the higher-NPV project!',
          },
          {
            id: 'fl-cb-payback',
            title: 'Regular Payback & Discounted Payback Periods',
            tag: '15e Sec. 11-8 / Eq. 11.3',
            latex:
              '\\begin{gathered} \\text{Payback} = \\text{Years prior to full recovery} + \\frac{\\text{Unrecovered cost at start of recovery yr}}{\\text{Cash flow during full recovery yr}} \\\\[6pt] \\text{Disc PB} = k_{\\text{disc}} + \\frac{\\text{Unrecovered DCF at start of yr }(k_{\\text{disc}}+1)}{CF_{k_{\\text{disc}}+1}/(1+r)^{k_{\\text{disc}}+1}} \\end{gathered}',
            variables: [
              { symbol: 'Regular PB', meaning: 'Liquidity breakeven; ignores TVM AND post-payback tail cash flows' },
              { symbol: 'Discounted PB', meaning: 'Fixes TVM (finite DPB implies NPV > 0), still ignores tail cash flows!' },
            ],
            examRule:
              'Use Payback & Discounted Payback strictly as secondary liquidity/risk screens (Sec. 11-9), NEVER to override a positive NPV!',
          },
        ],
      },
    ],
  },
];
