export type FormulaLabPageNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7;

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
    | 'fcf-tcja'
    | 'risk-return'
    | 'stocks-valuation'
    | 'cost-of-capital'
    | 'corporate-valuation'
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
    shortTab: '1. TVM',
    chapterTitle: 'Chapter 5: Time Value of Money',
    chapterBadge: 'Whiteboard Ch 5 · Brigham & Houston 15e Ch 5',
    summary:
      'Complete Brigham & Houston 15e Chapter 5 Appendix C equations and manual algebraic rearrangements: lump sums, ordinary vs. due annuities, perpetuities, uneven cash flows, subannual compounding / EFF%, loan amortization, fractional periods, and inflation-adjusted growing streams.',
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
            latex:
              '\\begin{gathered} I = \\left(\\frac{FV_N}{PV}\\right)^{1/N} - 1 \\qquad N = \\frac{\\ln(FV_N / PV)}{\\ln(1 + I)} \\\\[6pt] \\text{Rule of 72: } N_{\\text{double}} \\approx \\frac{72}{I\\%} \\end{gathered}',
            variables: [
              { symbol: '(FV/PV)^{1/N} - 1', meaning: 'Exact N-th root compound annual growth rate' },
              { symbol: 'ln(·)', meaning: 'Natural logarithm evaluated directly from the ratio' },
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
            title: 'Ordinary Annuity FVA & PVA (−N Mirror Twin)',
            tag: '15e Eq. 5.3–5.5',
            latex:
              'FVA_N = PMT\\left[\\frac{(1 + I)^{+N} - 1}{+I}\\right] \\qquad PVA_N = PMT\\left[\\frac{(1 + I)^{-N} - 1}{-I}\\right]',
            variables: [
              { symbol: 'PMT', meaning: 'Equal periodic payment at END of each period (t = 1..N)' },
              { symbol: '−N Twin', meaning: 'Take FVA and just change +N → −N and +I → −I (identical to FVA / (1+I)^N)' },
            ],
            examRule:
              'Memorize ONLY FVA: replace +N with −N and divide by −I! Both [(1+I)^−N − 1]/(−I) and [1 − (1+I)^−N]/I and FVA/(1+I)^N produce the exact same number.',
          },
          {
            id: 'fl-tvm-solve-pmt-n',
            title: 'Solving Ordinary Annuity Payment (PMT) & Periods (N)',
            tag: '15e Sec. 5-8 / 5-10',
            latex:
              '\\begin{gathered} PMT = \\frac{PVA_N}{\\left[\\frac{(1+I)^{-N}-1}{-I}\\right]} = \\frac{FVA_N}{\\left[\\frac{(1+I)^N-1}{I}\\right]} \\\\[6pt] N = \\frac{-\\ln\\left(1 - \\frac{PVA \\cdot I}{PMT}\\right)}{\\ln(1+I)} = \\frac{\\ln\\left(1 + \\frac{FVA \\cdot I}{PMT}\\right)}{\\ln(1+I)} \\end{gathered}',
            variables: [
              { symbol: 'PMT', meaning: 'Required constant installment for loan repayment or savings goal' },
              { symbol: 'N', meaning: 'Number of equal payments required to amortize PV or reach FV' },
            ],
            examRule:
              'For sinking fund gaps (lump sum + deposits), compound the existing lump sum to FV_N first, subtract from the target goal, then divide remaining gap by FVIFA.',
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
        groupTitle: 'C. Perpetuities & Uneven Cash Flow Streams',
        items: [
          {
            id: 'fl-tvm-perp',
            title: 'Level & Growing Perpetuities (PVA as N → ∞)',
            tag: '15e Eq. 5.6 ↔ Eq. 9.2',
            latex:
              'PV_{\\text{Perp}} = \\frac{PMT}{I} \\qquad PV_{\\text{Growing Perp}} = \\frac{PMT_1}{I - g} \\;\\; (I > g)',
            variables: [
              { symbol: 'PMT', meaning: 'Constant payment occurring at the end of every period forever' },
              { symbol: 'g', meaning: 'Constant growth rate (< I) — replace I with (I − g); exact same form as Ch 9 Gordon P_0!' },
            ],
            examRule:
              'Perpetuity is NOT a separate formula—as N → ∞, (1+I)^−N vanishes to 0 leaving PMT / I. Replace PMT with D_1 and I with (r_s − g) for Ch 9 stocks!',
          },
          {
            id: 'fl-tvm-uneven',
            title: 'Uneven Cash Flow Stream (PV & FV)',
            tag: '15e Eq. 5.7 / 5.8',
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
        groupTitle: 'D. Nonannual Compounding, EFF%, Amortization & Growing Streams',
        items: [
          {
            id: 'fl-tvm-ear',
            title: 'APR ↔ EFF% Exact Power-Inverse Twins (+M ↔ 1/M)',
            tag: '15e Eq. 5.9–5.10 / App. C',
            latex:
              '\\begin{gathered} \\text{EFF\\%} = \\left(1 + \\frac{I_{\\text{NOM}}}{M}\\right)^{+M} - 1 \\quad\\Longleftrightarrow\\quad I_{\\text{NOM}} = M\\left[(1 + \\text{EFF\\%})^{1/M} - 1\\right] \\\\[6pt] I_{\\text{PER}} = \\frac{I_{\\text{NOM}}}{M}, \\quad N_{\\text{total}} = NM, \\quad FV_N = PV\\left(1 + \\frac{I_{\\text{NOM}}}{M}\\right)^{MN} \\end{gathered}',
            variables: [
              { symbol: 'M', meaning: 'Compounding periods per year (2 = semi, 4 = quarterly, 12 = monthly, 365 = daily)' },
              { symbol: '+M ↔ 1/M', meaning: 'APR → EFF% raises to +M; EFF% → APR reverses with 1/M power and × M!' },
              { symbol: 'EFF% vs APR', meaning: 'EFF% (EAR) includes intra-year compounding; APR = I_PER × M' },
            ],
            examRule:
              'Notice the exact +M ↔ 1/M symmetry (same inversion used in Lump-Sum FV vs solving rate I!). When payments are annual but rate is monthly, discount by EFF%.',
          },
          {
            id: 'fl-tvm-amort',
            title: 'Amortized Loan PMT & Remaining Balance (Same PVIFA Twin = Ch 12-7 EAA)',
            tag: '15e Sec. 5-18 ↔ Sec. 12-7',
            latex:
              '\\begin{gathered} PMT = \\frac{\\text{Loan}}{\\left[\\frac{(1+I_{\\text{PER}})^{-N} - 1}{-I_{\\text{PER}}}\\right]} \\qquad \\text{Bal}_t = PMT\\left[\\frac{(1+I_{\\text{PER}})^{-(N-t)} - 1}{-I_{\\text{PER}}}\\right] \\\\[6pt] \\text{Int}_t = \\text{BegBal}_t \\times I_{\\text{PER}} \\qquad \\text{Prin}_t = PMT - \\text{Int}_t \\end{gathered}',
            variables: [
              { symbol: 'BegBal_t', meaning: 'Remaining principal at start of period t (= EndBal_{t-1})' },
              { symbol: 'N - t', meaning: 'Same (−N) PVIFA twin evaluated on remaining (N − t) payments' },
            ],
            examRule:
              'Same formula powers Capital Budgeting EAA in Ch 12-7! Loan Payment = Loan / PVIFA(r, N), Remaining Balance = PMT × PVIFA(r, N − t).',
          },
          {
            id: 'fl-tvm-growing',
            title: 'Fractional Periods & Growing Annuity (PV = FV / (1+I)^N)',
            tag: '15e Sec. 5-17 & Prob 5-33/39/40',
            latex:
              '\\begin{gathered} r_{\\text{real}} = \\frac{1 + I}{1 + g} - 1 \\qquad FVA_{\\text{Grow}} = PMT_1\\left[\\frac{(1+I)^N - (1+g)^N}{I - g}\\right] \\\\[6pt] PVA_{\\text{Grow}} = \\frac{FVA_{\\text{Grow}}}{(1+I)^N} \\qquad FV_t = PV(1 + I)^{t_{\\text{yr}}} \\end{gathered}',
            variables: [
              { symbol: 'I, g', meaning: 'Nominal discount rate & annual payment growth (setting g = 0 returns exact ordinary FVA/PVA!)' },
              { symbol: 'PVA ↔ FVA', meaning: 'Once again, PVA = FVA / (1 + I)^N connects growing streams identically' },
            ],
            examRule:
              'Notice setting g = 0 inside Growing FVA/PVA collapses directly back into Ordinary FVA/PVA! For multi-decade inflation (5-39), inflate need to retirement date first.',
          },
        ],
      },
    ],
  },
  {
    pageNumber: 2,
    moduleId: 'fcf-tcja',
    shortTab: '2. Tax, NOWC & Ratios',
    chapterTitle: 'Module 2: Corporate Tax, NOWC, FCF & Financial Ratios',
    chapterBadge: 'Roadmap Step 2 · Brigham & Houston 15e Ch 3–4',
    summary:
      'Brigham & Houston 15e Chapters 3–4 Foundations: Progressive tax brackets (Tables 3.6 & 3.8), 70% dividend exclusion, 2-yr/20-yr NOLs, Net Operating Working Capital (excluding Notes Payable & Excess Cash), NOPAT, FCF, ROIC, EVA/MVA, 15e Sales/Inventories turnover, DuPont ROE & EV/EBITDA.',
    groups: [
      {
        groupTitle: 'A. Corporate Taxes, Dividend Exclusion & NOL Rules (Ch 3)',
        items: [
          {
            id: 'fl-tcja-tax',
            title: 'Progressive Tax Brackets, 70% Dividend Exclusion & NOL Rule',
            tag: '15e Sec. 3-5 / Tables 3.6 & 3.8',
            latex:
              '\\begin{gathered} \\text{Tax} = \\text{Base Tax} + T_{\\text{marg}}(\\text{Income} - \\text{Bracket Floor}), \\qquad T_{\\text{avg}} = \\frac{\\text{Total Tax}}{\\text{Taxable Income}} \\\\[6pt] \\text{AT Div}_{\\text{corp}} = \\text{Div}(1 - 0.30T) \\quad (\\text{12\\% eff @ } T=40\\%), \\qquad \\text{NOL} = \\text{2-Yr Back / 20-Yr Fwd} \\end{gathered}',
            variables: [
              { symbol: 'T_marg', meaning: 'Marginal tax rate on next dollar (~40% combined Fed+State in Allied); used in WACC r_d(1−T)' },
              { symbol: '0.30T', meaning: '70% of intercorporate dividends excluded (<20% stake) → only 30% taxed' },
            ],
            examRule:
              'Use MARGINAL tax rate T for WACC and capital budgeting decisions; interest paid is 100% deductible while dividends paid give zero tax shield.',
          },
        ],
      },
      {
        groupTitle: 'B. NOWC, Free Cash Flow (FCF), ROIC, EVA & MVA (Ch 3)',
        items: [
          {
            id: 'fl-tcja-nowc-fcf',
            title: 'NOWC, NOPAT & Free Cash Flow (Eq. 3.1–3.3)',
            tag: '15e Eq. 3.1–3.3',
            latex:
              '\\begin{gathered} \\text{NOWC} = \\text{Operating CA} - (\\text{AP} + \\text{Accruals}) \\\\[6pt] \\text{FCF} = \\text{EBIT}(1 - T) - (\\Delta\\text{NOWC} + \\Delta\\text{NFA}) = [\\text{EBIT}(1 - T) + \\text{Depr}] - [\\text{CapEx} + \\Delta\\text{NOWC}] \\end{gathered}',
            variables: [
              { symbol: 'AP + Accruals', meaning: 'Spontaneous non-interest liabilities (exclude Notes Payable!)' },
              { symbol: 'Excess Cash', meaning: 'Exclude Cash if marked "excess" (Arlington); include if operating (Powell Panther)' },
            ],
            examRule:
              'Never subtract Notes Payable in NOWC (and never put AP/Accruals inside WACC!). In FCF, Gross CapEx = ΔNFA + Depr so Depreciation cancels cleanly.',
          },
          {
            id: 'fl-tcja-roic-eva',
            title: 'ROIC, Economic Value Added (EVA) & Market Value Added (MVA)',
            tag: '15e Eq. 3.4–3.6',
            latex:
              '\\text{ROIC} = \\frac{\\text{EBIT}(1 - T)}{\\text{Total Invested Capital}}, \\quad \\text{EVA} = (\\text{ROIC} - \\text{WACC})\\times\\text{Capital}, \\quad \\text{MVA} = (\\text{Sh}\\times P_0) - \\text{Book Eq}',
            variables: [
              { symbol: 'Total Capital', meaning: 'Notes Payable + Long-Term Debt + Preferred + Common Equity (matches NOWC + NFA)' },
              { symbol: 'WACC', meaning: 'Given directly as a % in Ch 3 problems; derived from components in Step 5' },
            ],
            examRule:
              'EVA = NOPAT − (Total Capital × WACC). Positive accounting Net Income can still yield negative EVA if ROIC < WACC.',
          },
        ],
      },
      {
        groupTitle: 'C. Chapter 4 Ratios, DuPont Identity & Enterprise Value',
        items: [
          {
            id: 'fl-tcja-dupont',
            title: '15e Inventory Turnover, DuPont ROE & EV/EBITDA',
            tag: '15e Ch 4 / Eq. 4.1',
            latex:
              '\\begin{gathered} \\text{Inv TO}_{15e} = \\frac{\\text{Sales}}{\\text{Inventories}}, \\qquad \\text{ROE} = \\frac{\\text{NI}}{\\text{Sales}} \\times \\frac{\\text{Sales}}{\\text{TA}} \\times \\frac{\\text{TA}}{\\text{Equity}} = \\text{ROA} \\times \\text{EM} \\\\[6pt] \\text{EV} = \\text{MV Equity} + \\text{Notes Payable} + \\text{LT Debt} - \\text{Cash} \\end{gathered}',
            variables: [
              { symbol: 'Inv TO', meaning: '15e explicitly uses Sales / Inventories (NOT COGS / Inventories!)' },
              { symbol: 'EV/EBITDA', meaning: 'Used in Step 6 Corporate Valuation (TripleJ) to recover equity value' },
            ],
            examRule:
              'Always include Notes Payable inside Total Debt when computing EV, and divide Sales (not COGS) by Inventories in Ch 4 problems.',
          },
        ],
      },
    ],
  },
  {
    pageNumber: 3,
    moduleId: 'risk-return',
    shortTab: '3. Risk & CAPM',
    chapterTitle: 'Module 3: Risk & Rates of Return (CAPM)',
    chapterBadge: 'Roadmap Step 3 · Brigham & Houston 15e Ch 8 (+ Ch 2-7)',
    summary:
      'Brigham & Houston 15e Chapter 8 Appendix C equations: discrete state probability distributions, historical sample SD (N − 1), Coefficient of Variation, Sharpe Ratio, Portfolio Return & Diversification, Beta & Portfolio Beta, CAPM / SML Shifts, EMH (Ch 2-7) & Fama-French Critique (Sec 8-5).',
    groups: [
      {
        groupTitle: 'A. Stand-Alone Return, Volatility, CV & Sharpe Ratio',
        items: [
          {
            id: 'fl-rr-discrete',
            title: 'Discrete Probability Distribution: Expected Return, SD, CV & Sharpe Ratio',
            tag: '15e Eq. 8.1–8.3 / 8-2D',
            latex:
              '\\begin{gathered} \\hat{r} = \\sum_{i=1}^N P_i r_i \\qquad \\sigma = \\sqrt{\\sum_{i=1}^N (r_i - \\hat{r})^2 P_i} \\\\[6pt] CV = \\frac{\\sigma}{\\hat{r}} \\qquad \\text{Sharpe Ratio} = \\frac{\\text{Return} - r_{RF}}{\\sigma} \\end{gathered}',
            variables: [
              { symbol: 'P_i', meaning: 'Probability of economic state i (must sum to 1.00)' },
              { symbol: 'CV', meaning: 'Risk per unit of expected return (LOWER is better)' },
              { symbol: 'Sharpe Ratio', meaning: 'Excess return per unit of stand-alone risk σ (HIGHER is better; T-bill = 0)' },
            ],
            examRule:
              'When probabilities P_i are given, multiply squared deviations directly by P_i—NEVER divide by (N − 1)! Higher Sharpe Ratio and lower CV indicate superior risk-adjusted performance.',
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
              'Always divide historical squared deviations by (N − 1), NOT N! In Chapter 8 problems (ST-2, 8-20, 8-22), compute portfolio annual realized return first, then apply Est. σ.',
          },
        ],
      },
      {
        groupTitle: 'B. Portfolio Return, Correlation & Diversification',
        items: [
          {
            id: 'fl-rr-port-er',
            title: 'Portfolio Expected Return & Historical Realized Portfolio Return',
            tag: '15e Eq. 8.4',
            latex:
              '\\hat{r}_p = \\sum_{i=1}^N w_i \\hat{r}_i = w_1\\hat{r}_1 + w_2\\hat{r}_2 + \\cdots + w_N\\hat{r}_N',
            variables: [
              { symbol: 'w_i', meaning: 'Portfolio dollar weight invested in asset i (Sum w_i = 1.00)' },
              { symbol: 'r_{p,t}', meaning: 'Year-by-year realized return = w_A r_{A,t} + w_B r_{B,t}' },
            ],
            examRule:
              'Compute year-by-year portfolio returns first when given historical tables (like ST-2 or 8-20), then compute average return, Est. σ, CV, and Sharpe Ratio.',
          },
          {
            id: 'fl-rr-div-benefit',
            title: 'Two-Asset Portfolio SD & Total vs. Relevant Risk',
            tag: '15e Sec. 8-3B / 8-3C',
            latex:
              '\\begin{gathered} \\sigma_p = \\sqrt{w_1^2\\sigma_1^2 + w_2^2\\sigma_2^2 + 2w_1w_2\\rho_{12}\\sigma_1\\sigma_2} \\\\[6pt] \\text{Total Risk} = \\text{Diversifiable (Company-Specific)} + \\text{Market (Systematic)} \\end{gathered}',
            variables: [
              { symbol: 'ρ_12', meaning: 'Correlation in [-1.0, +1.0]; ρ = -1 can eliminate risk, ρ < +1 lowers σ_p below weighted avg' },
              { symbol: 'σ_M ≈ 20%', meaning: 'Diversifying across ~40–50 random stocks removes diversifiable risk, leaving market risk' },
            ],
            examRule:
              'Never average individual standard deviations to get portfolio risk—only portfolio expected return and beta are linear weighted averages!',
          },
        ],
      },
      {
        groupTitle: 'C. Systematic Risk (Beta), CAPM / SML & Empirical Tests',
        items: [
          {
            id: 'fl-rr-corr-cov-beta',
            title: 'Beta Coefficient (b_i), Slope Derivation & Portfolio Beta',
            tag: '15e Eq. 8.5 & App. C',
            latex:
              '\\begin{gathered} b_i = \\left(\\frac{\\sigma_i}{\\sigma_M}\\right)\\rho_{i,M} = \\frac{\\sum_{t=1}^N (r_{i,t}-\\bar{r}_i)(r_{M,t}-\\bar{r}_M)}{\\sum_{t=1}^N (r_{M,t}-\\bar{r}_M)^2} \\\\[6pt] b_p = \\sum_{i=1}^N w_i b_i \\qquad \\text{Equal-Weight Swap: } b_{\\text{new}} = b_{\\text{old}} + \\frac{b_{\\text{bought}} - b_{\\text{sold}}}{N} \\end{gathered}',
            variables: [
              { symbol: 'b_i', meaning: 'Relative volatility vs. market portfolio (average stock b_A = 1.0)' },
              { symbol: 'N', meaning: 'Number of equally weighted holdings (e.g., 20 stocks in Prob 8-14)' },
            ],
            examRule:
              'Diversified investors care ONLY about market risk (Beta). Market variance sits in the denominator of Beta.',
          },
          {
            id: 'fl-rr-capm-sml',
            title: 'CAPM Security Market Line (SML), Inflation/Risk-Aversion Shifts & Alpha',
            tag: '15e Eq. 8.6 / 8.7 / App. C',
            latex:
              '\\begin{gathered} RP_M = r_M - r_{RF} \\qquad RP_i = (RP_M)b_i \\\\[6pt] r_i = r_{RF} + (r_M - r_{RF})b_i = r_{RF} + (RP_M)b_i \\qquad \\Delta r_i = \\Delta IP + b_i(\\Delta RP_M) \\end{gathered}',
            variables: [
              { symbol: 'r_RF', meaning: 'Nominal risk-free rate = r* + IP (intercept of SML; shifts SML in parallel)' },
              { symbol: 'RP_M', meaning: 'Market Risk Premium = r_M − r_{RF} (SML slope; steepens when risk aversion rises)' },
              { symbol: 'Alpha (α)', meaning: 'Realized/Expected − Required CAPM return (>0 plots above SML = outperformance/undervalued)' },
            ],
            examRule:
              'Read carefully: "market return r_M = 12%" requires subtracting r_RF! "Market risk premium RP_M = 5%" is ALREADY (r_M − r_RF). Doubling beta doubles ONLY b_i × RP_M, NOT total r_i.',
          },
          {
            id: 'fl-rr-fama-french',
            title: 'EMH (Ch 2-7) & Empirical Concerns About CAPM (Fama-French)',
            tag: '15e Sec. 8-5 & 2-7',
            latex:
              '\\begin{gathered} \\text{EMH: Weak (Past Prices)} \\subset \\text{Semistrong (All Public Info)} \\subset \\text{Strong (All Info)} \\\\[6pt] \\text{Fama-French Factors: Market Beta, Firm Size (Small vs. Big), Market/Book Ratio} \\end{gathered}',
            variables: [
              { symbol: 'Sec. 8-5 Note', meaning: 'Fama & French found Size and M/B ratios empirically linked to returns while historical beta lacked predictive power' },
              { symbol: 'CAPM Exam Rule', meaning: 'Despite multifactor academic models, Ch 8 notes CAPM remains the most widely used model in practice' },
            ],
            examRule:
              'Always compute single-factor CAPM Eq. 8.7 on calculations, and explain Fama-French (size + market/book) and Behavioral Finance (anchoring/herding) conceptually!',
          },
        ],
      },
    ],
  },
  {
    pageNumber: 4,
    moduleId: 'stocks-valuation',
    shortTab: '4. Stocks (DDM & Pref)',
    chapterTitle: 'Module 4: Equity Valuation — Dividends & Preferred Stock',
    chapterBadge: 'Roadmap Step 4 · Brigham & Houston 15e Ch 9 (DDM & Pref)',
    summary:
      'Brigham & Houston 15e Chapter 9 Equity-Level Equations (No WACC required!): General DDM, Gordon Constant Growth (Eq. 9.2), Dividend + Capital Gains Yield (Eq. 9.3), Retention Growth (Eq. 9.4), Nonconstant Horizon P_N (Eq. 9.6), and Perpetual Preferred Stock (Eq. 9.10). Directly unlocks r_p and DCF r_s for Module 5 WACC!',
    groups: [
      {
        groupTitle: 'A. Dividend Discount Models (Constant, Zero-Growth & Yields)',
        items: [
          {
            id: 'fl-stk-gordon',
            title: 'General Dividend Model & Gordon Constant Growth Formula',
            tag: '15e Eq. 9.1 / 9.2',
            latex:
              '\\begin{gathered} \\hat{P}_0 = \\sum_{t=1}^{\\infty} \\frac{D_t}{(1 + r_s)^t} \\qquad \\hat{P}_t = \\hat{P}_0(1 + g)^t \\\\[6pt] \\text{Constant } (g < r_s):\\; \\hat{P}_0 = \\frac{D_1}{r_s - g} = \\frac{D_0(1 + g)}{r_s - g} \\end{gathered}',
            variables: [
              { symbol: 'D_0', meaning: 'Most recent dividend JUST paid (multiply by 1 + g to get D_1!)' },
              { symbol: 'D_1', meaning: 'Expected dividend at end of Year 1 (use directly!)' },
              { symbol: 'r_s', meaning: 'Required rate of return from CAPM (Module 3)' },
              { symbol: 'g', meaning: 'Constant expected annual growth rate (must satisfy g < r_s)' },
            ],
            examRule:
              'Audit D_0 ("just paid") vs. D_1 ("expected next year") immediately. Solving the same equation for r_s gives Module 5 DCF Equity Cost!',
          },
          {
            id: 'fl-stk-yields',
            title: 'Expected Return Decomposition, Retention Growth & Zero-Growth',
            tag: '15e Eq. 9.3–9.5',
            latex:
              '\\begin{gathered} \\hat{r}_s = \\underbrace{\\frac{D_1}{P_0}}_{\\text{Div Yield}} + \\underbrace{g}_{\\text{Cap Gains Yield}} \\qquad g = (1 - \\text{Payout Ratio}) \\times \\text{ROE} \\\\[6pt] \\text{Zero Growth } (g = 0):\\; \\hat{P}_0 = \\frac{D}{r_s} \\end{gathered}',
            variables: [
              { symbol: 'D_1 / P_0', meaning: 'Expected dividend yield during Year 1' },
              { symbol: '(P_1 - P_0)/P_0', meaning: 'Capital gains yield (= g under constant growth)' },
            ],
            examRule:
              'In equilibrium r̂_s = r_s, and Dividend Yield + Capital Gains Yield = r_s in EVERY period—even during supernormal growth years!',
          },
        ],
      },
      {
        groupTitle: 'B. Nonconstant Growth & Preferred Stock',
        items: [
          {
            id: 'fl-stk-multistage',
            title: 'Nonconstant (Supernormal / Delayed) Growth Horizon Value P_N',
            tag: '15e Eq. 9.6 / App. C',
            latex:
              '\\hat{P}_N = \\frac{D_{N+1}}{r_s - g} = \\frac{D_N(1 + g)}{r_s - g} \\qquad \\hat{P}_0 = \\sum_{t=1}^N \\frac{D_t}{(1 + r_s)^t} + \\frac{\\hat{P}_N}{(1 + r_s)^N}',
            variables: [
              { symbol: 'N', meaning: 'Horizon year (final year of nonconstant growth before constant growth g begins)' },
              { symbol: 'D_{N+1}', meaning: 'First steady-state constant-growth dividend = D_N(1 + g)' },
              { symbol: 'P_N', meaning: 'Horizon / continuing value sitting AT date N alongside D_N' },
            ],
            examRule:
              'Even though D_{N+1} sits in the numerator, Horizon Value P̂_N sits AT Year N! Always discount (D_N + P̂_N) by (1 + r_s)^N, NEVER (N + 1).',
          },
          {
            id: 'fl-stk-pref',
            title: 'Perpetual Preferred Stock Value & Expected Return (15e Notation)',
            tag: '15e Eq. 9.10 / 9.10a',
            latex:
              'V_p = \\frac{D_p}{r_p} \\qquad \\hat{r}_p = \\frac{D_p}{V_p} \\qquad D_p = \\text{Stated \\%} \\times \\text{Par}',
            variables: [
              { symbol: 'D_p', meaning: 'Fixed preferred dividend per period (quarterly dividend × 4 for nominal annual)' },
              { symbol: 'V_p, r_p', meaning: 'Value and required return of preferred stock (15e uses subscript p)' },
            ],
            examRule:
              'Preferred Stock V_p = D_p / r_p is simply Gordon Growth with g = 0 (and identical to Step 1 Perpetuity!). For quarterly preferred (Prob 9-9): Nominal = 4D_q/V_p and EAR = (1 + D_q/V_p)^4 − 1.',
          },
        ],
      },
    ],
  },
  {
    pageNumber: 5,
    moduleId: 'cost-of-capital',
    shortTab: '5. WACC',
    chapterTitle: 'Module 5: The Cost of Capital (WACC)',
    chapterBadge: 'Roadmap Step 5 · Brigham & Houston 15e Ch 10',
    summary:
      'Brigham & Houston 15e Chapter 10 Appendix C equations: Target weights (w_d, w_p, w_c excluding AP & accruals), marginal after-tax cost of debt r_d(1 − T) with manual YTM, preferred stock r_p = D_p/P_p, 3 methods for retained earnings r_s, new external equity r_e with flotation F, RE Breakpoint, and Divisional Risk Adjustment.',
    groups: [
      {
        groupTitle: 'A. Composite WACC & Target Weights (15e Notation)',
        items: [
          {
            id: 'fl-coc-wacc',
            title: 'Weighted Average Cost of Capital (WACC)',
            tag: '15e Eq. 10.1',
            latex:
              '\\text{WACC} = w_d r_d(1 - T) + w_p r_p + w_c r_s \\qquad (w_d + w_p + w_c = 1.00)',
            variables: [
              { symbol: 'w_d, w_p, w_c', meaning: 'Target proportions of Debt, Preferred Stock, and Common Equity' },
              { symbol: 'Investor Capital', meaning: 'Notes Payable + L-T Bonds + Preferred + (Shares × P_0) — EXCLUDE AP & Accruals!' },
              { symbol: 'T', meaning: 'Marginal corporate tax rate (e.g., Allied Food uses T = 40% Fed+State)' },
            ],
            examRule:
              '15e notation uses w_p r_p and w_c r_s (swapping to r_e once RE is exhausted). Never include spontaneous Accounts Payable or Accruals in WACC weights!',
          },
        ],
      },
      {
        groupTitle: 'B. Cost of Debt (Manual YTM, Tax Shield) & Preferred Stock',
        items: [
          {
            id: 'fl-coc-debt-ytm',
            title: 'After-Tax Cost of Debt & Manual Bond YTM Solving (No Calculator)',
            tag: '15e Eq. 10.2 / Ch 7',
            latex:
              'r_d(1 - T) = r_d - r_d T, \\quad r_d = 2 \\times r_{\\text{semi}} \\qquad V_B = INT\\left[\\frac{1-(1+r_d)^{-N}}{r_d}\\right] + \\frac{M}{(1+r_d)^N}',
            variables: [
              { symbol: 'Approx YTM', meaning: 'r_approx = [INT + (M − V_B)/N] / [(M + 2V_B)/3]' },
              { symbol: 'Interpolation', meaning: 'Bracket two test rates r_1, r_2: YTM ≈ r_1 + [(V_1 − V_B)/(V_1 − V_2)] × (r_2 − r_1)' },
              { symbol: 'Semiannual', meaning: 'Solve periodic YTM on INT/2 and 2N periods, then DOUBLE (× 2) before multiplying by (1 − T)!' },
            ],
            examRule:
              'Always use YTM on NEW debt / outstanding noncallable bonds—NEVER historical coupon rates! Multiply r_d by (1 − T) ONLY for debt.',
          },
          {
            id: 'fl-coc-debt-flot',
            title: 'Flotation Costs on Debt, Preferred & Projects',
            tag: '15e Sec. 10-6 & fn. 19',
            latex:
              '\\begin{gathered} P_{\\text{net, bond}} = M(1 - F_{\\text{bond}}) = \\sum_{t=1}^N \\frac{INT}{(1+r_{d,\\text{pre}})^t} + \\frac{M}{(1+r_{d,\\text{pre}})^N} \\\\[6pt] r_p = \\frac{D_p}{P_p(1 - F)} \\qquad \\text{or add dollar flotation to Year-0 project cost (10-6A)} \\end{gathered}',
            variables: [
              { symbol: 'F', meaning: 'Percentage underwriting flotation cost deducted from issue price' },
              { symbol: 'P_n = P_0(1-F)', meaning: 'Net proceeds per share or bond received by the issuing company' },
            ],
            examRule:
              '15e Sec. 10-6 footnote 19 deducts bond flotation from $1,000 par to find before-tax yield on net proceeds (e.g., $970), then applies (1 − T).',
          },
          {
            id: 'fl-coc-pref',
            title: 'Cost of Preferred Stock (NO Tax Shield)',
            tag: '15e Eq. 10.3',
            latex:
              'r_p = \\frac{D_p}{P_p} \\qquad \\text{(with flotation } F:\\; r_p = \\frac{D_p}{P_p(1 - F)}\\text{)}',
            variables: [
              { symbol: 'D_p', meaning: 'Annual fixed preferred dividend (Stated % × Par Value; multiply quarterly × 4)' },
              { symbol: 'P_p', meaning: 'Current market price of preferred stock (before deducting flotation)' },
            ],
            examRule:
              'Preferred dividends are NOT tax-deductible—NEVER multiply r_p by (1 − T)! Notice both r_p and r_e use the EXACT same P → P(1 − F) net-proceeds rule.',
          },
        ],
      },
      {
        groupTitle: 'C. Cost of Common Equity (r_s vs. r_e), RE Breakpoint & Risk',
        items: [
          {
            id: 'fl-coc-equity-3',
            title: 'Three Methods for Cost of Retained Earnings (r_s)',
            tag: '15e Eq. 10.4–10.8',
            latex:
              '\\begin{gathered} \\text{CAPM: } r_s = r_{RF} + (RP_M)b_i \\qquad \\text{DCF: } r_s = \\frac{D_1}{P_0} + g \\\\[6pt] \\text{Bond+RP: } r_s = r_d + RP_{\\text{judg (3\\%–5\\%)}} \\qquad g = (1 - \\text{Payout})(ROE) \\end{gathered}',
            variables: [
              { symbol: 'r_RF', meaning: 'Yield on 10-year Treasury bonds (consistent with RP_M)' },
              { symbol: 'RP_judg', meaning: 'Judgmental equity premium over firm’s own bond yield (3%–5%, midpoint 4%)' },
              { symbol: 'Retention g', meaning: '15e Eq. 9.4 growth from retained earnings' },
            ],
            examRule:
              'Retained earnings are NOT free—they carry opportunity cost r_s! Note Bond-Yield+RP judgmental range is 3%–5% (4% midpoint per Sec. 10-5B & Prob 10-6c).',
          },
          {
            id: 'fl-coc-ext-equity',
            title: 'New External Common Stock (r_e), RE Breakpoint & Divisional Hurdle',
            tag: '15e Eq. 10.9–10.10 / Sec. 10-9',
            latex:
              '\\begin{gathered} r_e = \\frac{D_1}{P_0(1 - F)} + g = r_s + \\text{Flotation Adjustment} \\\\[6pt] \\text{RE Breakpoint} = \\frac{\\text{Addition to Retained Earnings}}{w_c} \\qquad r_{\\text{div}} = r_{RF} + (RP_M)b_{\\text{div}} \\end{gathered}',
            variables: [
              { symbol: 'RE Breakpoint', meaning: 'Maximum capital budget before retained earnings run out and new shares (r_e) must be issued' },
              { symbol: 'Addition to RE', meaning: 'Net Income × (1 − Dividend Payout Ratio)' },
            ],
            examRule:
              'Once total capital budget exceeds RE Breakpoint (like Allied $66M/0.53 = $124.5M or ST-2 LEI $40,000), WACC steps UP using r_e instead of r_s! Adjust divisional WACC for higher/lower project risk (Sec. 10-9).',
          },
        ],
      },
    ],
  },
  {
    pageNumber: 6,
    moduleId: 'corporate-valuation',
    shortTab: '6. Corporate FCF & EV',
    chapterTitle: 'Module 6: Corporate (FCF) Valuation & Enterprise Multiples',
    chapterBadge: 'Roadmap Step 6 · Brigham & Houston 15e Ch 9 Sec. 9-7',
    summary:
      'Placed right AFTER Cost of Capital (Module 5) so WACC is already mastered! Combines Free Cash Flow (Module 2) with WACC (Module 5) to value operations (V_op), execute the Entity-to-Equity Bridge, and apply EV/EBITDA multiples.',
    groups: [
      {
        groupTitle: 'A. Corporate Valuation Model (FCF at WACC) & Entity Bridge',
        items: [
          {
            id: 'fl-stk-fcf-vop',
            title: 'Market Value of Operations (V_op) & Horizon Value',
            tag: '15e Sec. 9-7 / App. C',
            latex:
              '\\begin{gathered} V_{\\text{Company\'s Operations}} = \\sum_{t=1}^N \\frac{FCF_t}{(1 + \\text{WACC})^t} + \\frac{HV_N}{(1 + \\text{WACC})^N} \\\\[6pt] HV_N = \\frac{FCF_{N+1}}{\\text{WACC} - g_{FCF}} = \\frac{FCF_N(1 + g_{FCF})}{\\text{WACC} - g_{FCF}} \\end{gathered}',
            variables: [
              { symbol: 'FCF_t', meaning: 'Free cash flow from Module 2 (= [EBIT(1−T)+Depr] − [CapEx+ΔNOWC])' },
              { symbol: 'WACC', meaning: 'Weighted average cost of capital from Module 5 (NEVER discount FCF at r_s!)' },
            ],
            examRule:
              'Horizon Value HV_N sits AT date N alongside FCF_N. Works smoothly even for zero-dividend high-growth firms!',
          },
          {
            id: 'fl-stk-equity-bridge',
            title: 'Total Firm Value to Intrinsic Stock Price Bridge',
            tag: '15e Sec. 9-7 / App. C',
            latex:
              '\\begin{gathered} \\text{Market Value of Company} = V_{\\text{Operations}} + \\text{Non-Operating Assets} \\\\[6pt] \\hat{P}_0 = \\frac{\\text{Market Value of Company} - \\text{Debt} - \\text{Preferred Stock}}{\\text{Shares Outstanding}} \\end{gathered}',
            variables: [
              { symbol: 'Non-Op Assets', meaning: 'Cash / marketable securities / short-term investments above operating needs' },
              { symbol: 'Debt + Pref', meaning: 'Market value of all debt & preferred claims subtracted before dividing by shares' },
            ],
            examRule:
              'Never divide V_op directly by shares when Non-Operating Assets, Debt, or Preferred exist! Add Non-Op Assets and subtract Debt & Preferred first.',
          },
          {
            id: 'fl-stk-drivers',
            title: 'Alternative Multiples: P/E, EV/EBITDA & EVA Equity Value',
            tag: '15e Sec. 9-7 & Ch 4',
            latex:
              '\\begin{gathered} \\text{EV} = \\text{MV Equity} + \\text{MV Debt} - \\text{Cash} \\qquad P_0 \\approx (\\text{Peer P/E}) \\times EPS \\\\[6pt] \\text{MV Equity} = \\text{Book Value of Equity} + \\text{PV(Future EVAs)} \\end{gathered}',
            variables: [
              { symbol: 'EV/EBITDA', meaning: 'Firm-wide multiple used to value firms or divisions (TripleJ Sec. 9-7)' },
              { symbol: 'EVA Link', meaning: 'Value = Book Capital + PV of all future EVAs' },
            ],
            examRule:
              'To extract stock price from Enterprise Value (App. C): MV Equity = EV − MV Debt + Cash & Equivalents, then divide by Shares!',
          },
        ],
      },
    ],
  },
  {
    pageNumber: 7,
    moduleId: 'capital-budgeting',
    shortTab: '7. Cap Budgeting & MACRS',
    chapterTitle: 'Module 7: Capital Budgeting, EAA & MACRS Project Cash Flows',
    chapterBadge: 'Roadmap Step 7 · Brigham & Houston 15e Ch 11, 12-7 & App. 12A',
    summary:
      'Brigham & Houston 15e Chapter 11 & 12 equations: all 5 core evaluation metrics (NPV, IRR with manual interpolation, MIRR, Regular Payback, Discounted Payback), Multiple IRRs, Crossover Rate, Sec. 12-7 Replacement Chain & EAA, plus App. 12A MACRS depreciation & Replacement Cash Flows.',
    groups: [
      {
        groupTitle: 'A. Primary Wealth Criterion: Net Present Value (NPV)',
        items: [
          {
            id: 'fl-cb-npv-pi',
            title: 'Net Present Value (NPV) & Decision Rules',
            tag: '15e Eq. 11.1',
            latex:
              '\\text{NPV} = CF_0 + \\frac{CF_1}{(1+r)^1} + \\cdots + \\frac{CF_N}{(1+r)^N} = \\sum_{t=0}^N \\frac{CF_t}{(1 + r)^t}',
            variables: [
              { symbol: 'CF_0', meaning: 'Initial investment outlay at t = 0 (negative cash flow)' },
              { symbol: 'r', meaning: 'Project risk-adjusted WACC (cost of capital)' },
              { symbol: 'Annuity CF', meaning: 'If CF_1..N are equal: NPV = CF_0 + CF × [1 − (1 + r)^(-N)] / r' },
            ],
            examRule:
              'GOLD STANDARD (Sec. 11-9): Independent → accept if NPV > 0. Mutually exclusive → accept highest positive NPV! (Note: Profitability Index is omitted from 15e Ch 11’s 5 core tools.)',
          },
        ],
      },
      {
        groupTitle: 'B. IRR (Manual Solving!), Multiple IRRs, MIRR & Paybacks',
        items: [
          {
            id: 'fl-cb-irr-manual',
            title: 'Internal Rate of Return (IRR) & Multiple IRRs',
            tag: '15e Eq. 11.2 / Sec. 11-4',
            latex:
              '\\sum_{t=0}^N \\frac{CF_t}{(1 + \\text{IRR})^t} = 0 \\qquad \\text{Interpolation: } \\text{IRR} \\approx r_1 + \\left(\\frac{\\text{NPV}_1}{\\text{NPV}_1 - \\text{NPV}_2}\\right)(r_2 - r_1)',
            variables: [
              { symbol: 'r_1, r_2', meaning: 'Bracketing trial discount rates where NPV_1 > 0 and NPV_2 < 0' },
              { symbol: '2-Yr Project', meaning: 'Solve quadratic CF_0(1+r)^2 + CF_1(1+r) + CF_2 = 0 directly (e.g. Project M 25% & 400%)' },
              { symbol: 'Non-Normal CFs', meaning: 'More than 1 sign change produces multiple IRRs—evaluate using NPV & MIRR!' },
            ],
            examRule:
              'IRR assumes intermediate inflows reinvest at IRR (flawed when IRR ≫ WACC), whereas NPV & MIRR assume realistic reinvestment at WACC.',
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
              'Modified IRR is literally Ch 5 Lump-Sum CAGR [(FV/PV)^(1/N) − 1] applied to Terminal Inflows / PV of Costs! Always yields one unique rate and reinvests at WACC.',
          },
          {
            id: 'fl-cb-payback',
            title: 'Regular Payback & Discounted Payback Periods',
            tag: '15e Sec. 11-8 / App. C',
            latex:
              '\\begin{gathered} \\text{Payback} = \\text{Years prior to full recovery} + \\frac{\\text{Unrecovered cost at start of recovery yr}}{\\text{Cash flow during full recovery yr}} \\\\[6pt] \\text{Disc PB} = k_{\\text{disc}} + \\frac{\\text{Unrecovered DCF at start of yr }(k_{\\text{disc}}+1)}{CF_{k_{\\text{disc}}+1}/(1+r)^{k_{\\text{disc}}+1}} \\end{gathered}',
            variables: [
              { symbol: 'Regular PB', meaning: 'Measures liquidity/speed of breakeven, ignores TVM & post-payback CFs' },
              { symbol: 'Discounted PB', meaning: 'Includes TVM (so any finite DPB implies NPV > 0), still ignores post-recovery CFs!' },
            ],
            examRule:
              'In Table 11.2 & Sec. 11-9, Payback & Discounted Payback gauge liquidity and risk, NEVER shareholder value maximization.',
          },
        ],
      },
      {
        groupTitle: 'C. Crossover Conflicts (Sec. 11-7) & Unequal Lives (Sec. 12-7)',
        items: [
          {
            id: 'fl-cb-crossover',
            title: 'NPV Profiles, Crossover Rate (ΔCF) & Mutually Exclusive Conflicts',
            tag: '15e Sec. 11-7',
            latex:
              '\\Delta CF_t = CF_{S,t} - CF_{L,t} \\qquad \\text{Crossover Rate} = \\text{IRR}(\\Delta CF) \\;\\;\\text{where}\\;\\; \\text{NPV}_S = \\text{NPV}_L',
            variables: [
              { symbol: 'Conflict Zone', meaning: 'Whenever WACC < Crossover Rate, NPV favors long-term L while IRR favors short-term S!' },
              { symbol: 'Project S vs L', meaning: '15e Table 11.1 S vs. L Crossover = 11.975%; ST-2 X vs. Y Crossover = 6.22%' },
            ],
            examRule:
              'Profiles cross from timing or scale differences. Below the crossover rate, ALWAYS pick the higher-NPV project!',
          },
          {
            id: 'fl-cb-unequal-lives',
            title: 'Unequal Project Lives: Replacement Chain & EAA (= Ch 5 Loan PMT Twin)',
            tag: '15e Sec. 12-7 ↔ Sec. 5-18',
            latex:
              '\\begin{gathered} \\text{NPV}_{\\text{Chain}} = \\text{NPV}_1 + \\frac{\\text{NPV}_1}{(1+r)^k} + \\cdots \\qquad \\text{EAA} = \\frac{\\text{NPV}}{\\left[\\frac{(1+r)^{-N} - 1}{-r}\\right]} \\\\[6pt] \\text{Salvage Tax (12A): } \\text{Taxes} = T \\times (SV - BV) \\end{gathered}',
            variables: [
              { symbol: 'k', meaning: 'Single-cycle life repeated to common horizon (e.g., 2 yrs → 4 yrs in Ch 12 ST-3)' },
              { symbol: 'EAA ↔ PMT', meaning: 'Identical to Ch 5 Loan PMT = PV / PVIFA(r, N) — same (−N) factor!' },
            ],
            examRule:
              'Never memorize a separate EAA formula: just divide NPV by PVIFA(r, N) (exact Ch 5 Loan PMT!). If replacement cost inflates (Prob 12-15), use explicit Replacement Chain.',
          },
        ],
      },
      {
        groupTitle: 'D. Project Cash Flows, App. 12A MACRS & Replacement Analysis (Ch 12)',
        items: [
          {
            id: 'fl-cb-macrs',
            title: 'Initial Outlay, Operating CF (Tax Shield) & MACRS Salvage Tax',
            tag: '15e Ch 12 & App. 12A',
            latex:
              '\\begin{gathered} \\text{Basis} = \\text{Cost} + \\text{Install} \\quad (\\text{3-Yr: } 33\\%,45\\%,15\\%,7\\% \\;\\;|\\;\\; \\text{5-Yr: } 20\\%,32\\%,19\\%,12\\%,11\\%,6\\%) \\\\[6pt] \\text{OCF}_t = \\text{EBITDA}(1 - T) + T(\\text{Depr}_t), \\qquad \\text{AT Salv} = SV - T(SV - BV_{\\text{rem}}) \\end{gathered}',
            variables: [
              { symbol: 'Sunk vs Opp', meaning: 'Ignore sunk past R&D; include building after-tax opportunity cost & ΔNOWC' },
              { symbol: 'BV_rem', meaning: 'Undepreciated MACRS basis at disposal (e.g. 7% after Yr 3 of 3-yr MACRS)' },
            ],
            examRule:
              'NEVER subtract expected salvage value from the MACRS depreciable basis! Recover ΔNOWC in the final year, and in replacement problems subtract the forgone old after-tax salvage.',
          },
        ],
      },
    ],
  },
];
