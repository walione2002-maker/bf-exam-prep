import type { ModuleSectionContent } from '../../types';

export const costOfCapitalData: ModuleSectionContent = {
  id: 'cost-of-capital',
  overview:
    'The Cost of Capital (Syllabus Ch 10 · Brigham & Ehrhardt 16e Ch 9) determines the Weighted Average Cost of Capital (WACC)—the exact hurdle rate for discounting corporate FCFs and capital budgeting projects. Master target market-value weights (excluding AP & accruals), after-tax debt rd(1 - T), preferred stock with flotation, and the 3 ways to estimate cost of common equity.',
  learningGoals: [
    'Compute investor-supplied target market-value weights (w_d, w_std, w_ps, w_s) and explain why Accounts Payable and Accruals are excluded.',
    'Calculate after-tax cost of debt r_d(1 - T) using marginal yield to maturity (YTM) and the marginal corporate tax rate (21% federal TCJA / 25% federal+state).',
    'Estimate cost of preferred stock r_ps = D_ps / [P_ps(1 - F)] and cost of common stock r_s via CAPM, DCF (D_1/P_0 + g), Retention Growth g = (1 - Payout)(ROE), and Own-Bond-Yield + Risk Premium.',
    'Adjust for new external equity flotation costs (r_e) and adjust WACC for divisional/project risk (Pure Play & Accounting Beta).',
  ],
  analogy: {
    title: 'Your Restaurant’s Blended Funding Cost — And Why Free Supplier Credit Doesn’t Count',
    headline: 'You blend the after-tax bank loan rate, silent partner preferred payout, and common owners’ required return.',
    paragraphs: [
      'Imagine financing a restaurant using 30% bank debt at 8% pre-tax, 10% preferred investors at 9%, and 60% common equity owners requiring 13%. Because the tax authority lets you deduct interest at T = 21%, Uncle Sam absorbs 21% of the bank’s interest—dropping your effective debt cost to 8%(1 - 0.21) = 6.32%.',
      'What about your vegetable supplier who lets you pay in 30 days (Accounts Payable) or unpaid staff wages (Accruals)? Those are operating decisions already subtracted inside Free Cash Flow—never investor-supplied capital in WACC!',
    ],
    takeaway:
      'Use MARGINAL (current market) costs and TARGET market-value weights—never historical coupon rates, never book values, and never Accounts Payable or Accruals.',
  },
  keyFormulas: [
    {
      label: 'Weighted Average Cost of Capital (WACC)',
      latex: '\\text{WACC} = w_d r_d(1 - T) + w_{std} r_{std}(1 - T) + w_{ps} r_{ps} + w_s r_s',
      note: 'Weights sum to 1.0 across investor-supplied capital only (exclude AP & accruals)',
    },
    {
      label: 'After-Tax Debt & Preferred Stock (with Flotation)',
      latex: 'r_{d,\\text{AT}} = r_d(1 - T) \\qquad r_{ps} = \\frac{D_{ps}}{P_{ps}(1 - F)}',
      note: '2017 TCJA federal tax = 21% (many 16e problems add 4% state = 25%)',
    },
    {
      label: 'Three Methods for Cost of Common Equity r_s',
      latex: 'r_s = r_{RF} + b_i(RP_M) \\quad \\Big| \\quad r_s = \\frac{D_1}{P_0} + g_L \\quad \\Big| \\quad r_s = r_d + RP_{\\text{judgmental}}',
      note: 'CAPM, Dividend Growth (DCF) with g = (1 - POR)(ROE), and Own-Bond-Yield + 3–5%',
    },
    {
      label: 'New External Common Stock (Flotation Cost F)',
      latex: 'r_e = \\frac{D_1}{P_0(1 - F)} + g_L',
      note: 'Flotation adjustment is only applied if issuing NEW external stock',
    },
  ],
  mentalModelTitle: 'WACC Component Rules & Common Mistakes',
  mentalModelPoints: [
    {
      title: '1. Weights Rule — Market Value Target Weights, NO Accounts Payable/Accruals',
      detail:
        'Only interest-bearing debt (notes payable if permanent + long-term debt), preferred stock, and common equity belong in WACC. Market value of debt = (Bonds × Market Price per Bond); Market value of equity = (Shares × P_0). Never include Retained Earnings separately—stock price already reflects both common stock and retained earnings!',
      formulaLatex: 'V_{\\text{investor}} = D_{\\text{mkt}} + PS_{\\text{mkt}} + (n_{\\text{shares}} \\times P_0)',
    },
    {
      title: '2. Debt Cost — Current YTM (Not Historical Coupon) Times (1 - T)',
      detail:
        'If existing bonds have an 11% historical coupon but currently trade at an 8.4% YTM, new debt costs 8.4% before taxes! For semiannual bonds, compute the nominal YTM (2 × semiannual rate) and multiply by (1 - T). Note: Under 2017 TCJA, the federal corporate tax rate is a flat 21% (Brigham & Ehrhardt 16e uses 21% federal or 25% federal+state where specified).',
      formulaLatex: 'r_{d,\\text{AT}} = \\text{YTM}_{\\text{nominal}} \\times (1 - T)',
    },
    {
      title: '3. Preferred Stock — Adjust for Flotation Cost F (No Tax Shield!)',
      detail:
        'Preferred dividends are NOT tax-deductible, so NEVER multiply r_ps by (1 - T). Always subtract flotation costs from the offering price: r_ps = D_ps / [P_ps(1 - F)].',
      formulaLatex: 'r_{ps} = \\frac{D_{ps}}{P_{ps}(1 - F)}',
    },
    {
      title: '4. Retained Earnings Have an Opportunity Cost (r_s)',
      detail:
        'Reinvested earnings are NOT free capital! Stockholders could have received those earnings as dividends and earned r_s elsewhere. So internal equity costs r_s; external new stock issues cost r_e = D_1/[P_0(1 - F)] + g_L because of underwriting fees.',
      formulaLatex: 'g = (1 - \\text{Payout Ratio}) \\times ROE = b_{\\text{retention}} \\times ROE',
    },
    {
      title: '5. Divisional & Project Cost of Capital',
      detail:
        'Using one company-wide WACC for every division causes the firm to reject safe low-risk projects and accept dangerous high-risk projects! Use the Pure Play method (peer firms’ betas) or Accounting Beta for risky divisions.',
    },
  ],
  comparisonTable: {
    title: 'Four Classic WACC Mistakes (16e Section 9-13)',
    headers: ['Mistake', 'Why It Is Wrong', 'Correct 16e Rule'],
    rows: [
      {
        feature: 'Using historical coupon rate on old debt',
        columns: ['Old coupon reflects past market rates, not today’s marginal borrowing cost', 'Use current YTM on existing bonds or yield on new bonds'],
      },
      {
        feature: 'Using book-value balance sheet weights',
        columns: ['Common equity book value often severely understates market capitalization', 'Use target weights based on market values'],
      },
      {
        feature: 'Including Accounts Payable & Accruals',
        columns: ['AP and accruals are operating liabilities already deducted in NOWC / FCF', 'Include ONLY investor-supplied debt, preferred, and equity'],
      },
      {
        feature: 'Using corporate WACC for high-risk divisions',
        columns: ['Over-invests in risky divisions and under-invests in safe divisions', 'Adjust hurdle rate to match the specific project’s beta/risk'],
      },
    ],
  },
  traps: [
    {
      id: 'coc-trap-ap',
      title: 'Trap #1: Including Accounts Payable or Accruals in Capital Structure Weights',
      summary:
        'Dividing Long-Term Debt by Total Liabilities & Equity ($100M) instead of Total Investor-Supplied Capital.',
      whyItFails:
        'Accounts payable and accruals are spontaneous operating liabilities, NOT investor-supplied capital. Including them shrinks all weights and understates WACC.',
      fixSummary:
        'Strip out Accounts Payable and Accruals first! Sum ONLY Notes Payable (if permanent), Long-Term Debt, Preferred Stock, and Market Equity.',
    },
    {
      id: 'coc-trap-tax-pref',
      title: 'Trap #2: Multiplying Preferred Stock Cost r_ps by (1 - T)',
      summary:
        'Applying the debt tax shield (1 - T) to preferred stock dividends.',
      whyItFails:
        'Only interest on debt is tax-deductible. Preferred and common dividends are paid out of after-tax income—no tax shield!',
      fixSummary:
        'Apply (1 - T) ONLY to debt (w_d and w_std). Leave r_ps and r_s unadjusted for corporate taxes.',
      fixFormulaLatex: '\\text{WACC} = w_d r_d(1-T) + w_{ps} r_{ps} + w_s r_s',
    },
    {
      id: 'coc-trap-book-shares',
      title: 'Trap #3: Adding Book Retained Earnings on Top of Market Cap (P_0 × Shares)',
      summary:
        'Taking Market Equity = Shares × P_0 and then adding Retained Earnings ($30M) from the balance sheet.',
      whyItFails:
        'Market price P_0 ALREADY reflects all common stock AND retained earnings belonging to shareholders. Adding book retained earnings double-counts equity!',
      fixSummary:
        'Market Value of Common Equity = Shares Outstanding × Current Stock Price P_0.',
    },
  ],
  examples: [
    {
      id: 'coc-ex-1',
      title: 'LCI Component Costs & Full Target WACC',
      sourceRef: 'Brigham & Ehrhardt 16e · Ch 9 ST-1',
      description:
        'Longstreet Communications (LCI) has target weights: 25% debt, 15% preferred, 60% common equity; T = 25%; pre-tax r_d = 9% (Note: Appendix A solution uses r_d = 8% → check!). Wait—let’s inspect the exact ST-1 parameters: Preferred $100 price, $9 dividend, $5 flotation; Common D_0 = $3.70, P_0 = $60, g = 6%; r_RF = 6%, RP_M = 5%, b = 1.3.',
      givenData: [
        'Weights: w_d = 25%, w_ps = 15%, w_s = 60%; T = 25%; r_d = 8%',
        'Preferred: D_ps = $9, P_ps = $100, F = $5 (5%)',
        'Common: r_RF = 6%, RP_M = 5%, b = 1.3; D_0 = $3.70, g = 6%, P_0 = $60',
      ],
      steps: [
        {
          label: 'Step 1: After-Tax Cost of Debt',
          detail: 'Apply tax shield (1 - 0.25) = 0.75 to r_d = 8%.',
          formulaLatex: 'r_d(1 - T) = 8\\%(1 - 0.25) = 6.00\\%',
        },
        {
          label: 'Step 2: Cost of Preferred Stock (Net of Flotation)',
          detail: 'Net proceeds per share = $100 - $5 = $95.',
          formulaLatex: 'r_{ps} = \\frac{\\$9}{\\$100(1 - 0.05)} = \\frac{\\$9}{\\$95} = 9.474\\% \\approx 9.5\\%',
        },
        {
          label: 'Step 3: Cost of Common Equity (CAPM & DCF Agree at ~12.5%)',
          detail: 'CAPM: 6% + 1.3(5%) = 12.5%. DCF: D_1 = 3.70(1.06) = $3.922 → 3.922/60 + 6% = 12.54%.',
          formulaLatex: 'r_s = 6\\% + 1.3(5\\%) = 12.50\\%',
        },
        {
          label: 'Step 4: Combine via WACC',
          detail: 'Weight each after-tax component cost.',
          formulaLatex: '\\text{WACC} = 0.25(6.0\\%) + 0.15(9.474\\%) + 0.60(12.5\\%) = 1.50\\% + 1.421\\% + 7.50\\% = 10.42\\%',
        },
      ],
      finalAnswer: 'r_d(1-T) = 6.0% · r_ps = 9.47% · r_s = 12.5% · WACC = 10.42%',
    },
    {
      id: 'coc-ex-2',
      title: 'MicroDrive Target Market-Value WACC (Excluding AP & Accruals)',
      sourceRef: 'Brigham & Ehrhardt 16e · Sec 9-2 & 9-8',
      description:
        'MicroDrive has Accounts Payable ($200M) and Accruals ($400M) on its balance sheet, alongside Notes Payable ($150M, w_std = 4%, r_std = 8%), Long-Term Debt ($520M, w_d = 20%, r_d = 10%), Preferred ($100M, w_ps = 2%, r_ps = 7.15%), and Common Equity (market value $1,860M, w_s = 74%, r_s = 13%). Marginal tax T = 25%.',
      givenData: [
        'Excluded operating items: AP = $200M, Accruals = $400M',
        'Target weights: w_std = 4%, w_d = 20%, w_ps = 2%, w_s = 74%',
      ],
      steps: [
        {
          label: 'Step 1: Strip Operating Liabilities',
          detail: 'AP ($200M) and Accruals ($400M) are excluded from the $2,630M market investor-supplied capital base.',
          formulaLatex: 'V_{\\text{investor}} = 150 + 520 + 100 + 1,860 = \\$2,630\\text{M}',
        },
        {
          label: 'Step 2: Calculate Target WACC',
          detail: 'Compute weighted sum using target weights (note: under 21% federal-only TCJA tax, debt tax shield uses 0.79 instead of 0.75).',
          formulaLatex: '\\text{WACC} = 0.20(10\\%)(0.75) + 0.04(8\\%)(0.75) + 0.02(7.15\\%) + 0.74(13.0\\%) = 1.50 + 0.24 + 0.143 + 9.62 = 11.50\\%',
        },
      ],
      finalAnswer: 'MicroDrive WACC = 11.50% (at 21% federal-only TCJA T, WACC = 11.60%)',
    },
  ],
  practiceProblems: [
    {
      id: 'coc_p1',
      title: 'Problem 9-9 & 9-13 · Bond YTM After-Tax Debt & External Equity Flotation',
      sourceRef: '16e Problems 9-9 & 9-13',
      difficulty: 'Exam Level',
      marks: 10,
      prompt:
        'Part A (9-9): A company’s 6% coupon, semiannual payment, $1,000 par, 30-year bond sells at $515.16. Its federal-plus-state tax rate is 25%. Find its nominal YTM (r_d) and after-tax cost of debt r_d(1 - T).\nPart B (9-13): Messman Manufacturing will issue NEW common stock at P_0 = $30, D_1 = $3.00, g = 5%, with 10% flotation costs. Find the cost of external equity r_e.',
      parts: [
        { id: 'rd', label: 'A1. Pre-tax nominal bond YTM r_d (%)', unit: '%', expected: 12.0, tolerance: 0.05, decimals: 2 },
        { id: 'rd_at', label: 'A2. After-tax cost of debt r_d(1-T) (%)', unit: '%', expected: 9.0, tolerance: 0.05, decimals: 2 },
        { id: 're', label: 'B. Cost of new external equity r_e (%)', unit: '%', expected: 16.1, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        'For the 30-yr semiannual bond: N = 60, PMT = $30, FV = $1,000, PV = -$515.16 → solve semiannual I/Y = 6%, then multiply by 2!',
        'External equity cost: r_e = D_1 / [P_0(1 - F)] + g = 3.00 / [30(0.90)] + 0.05.',
      ],
      calculatorKeystrokes: 'Bond: N=60, PV=-515.16, PMT=30, FV=1000 → CPT I/Y = 6.00 × 2 = 12.00%',
      solutionSteps: [
        {
          label: 'Part A: Semiannual Bond YTM & Tax Shield',
          detail: 'N = 60 half-years, PMT = $30, PV = -$515.16, FV = $1,000 yields 6.00% per 6 months → nominal r_d = 12.00%.',
          formulaLatex: 'r_d = 2 \\times 6.00\\% = 12.00\\%, \\quad r_d(1-T) = 12.00\\%(1 - 0.25) = 9.00\\%',
        },
        {
          label: 'Part B: External Equity with 10% Flotation',
          detail: 'Net price per share = $30(1 - 0.10) = $27.00.',
          formulaLatex: 'r_e = \\frac{\\$3.00}{\\$30(1 - 0.10)} + 0.05 = 0.1111 + 0.05 = 16.11\\% \\approx 16.1\\%',
        },
      ],
    },
    {
      id: 'coc_p2',
      title: 'Problem 9-17 · Travellers Inn Full Market-Value WACC',
      sourceRef: '16e Problem 9-17',
      difficulty: 'Challenge',
      marks: 15,
      prompt:
        'Travellers Inn (TII) has AP = $10M and Accruals = $15M (Short-term debt = $0). It has 29,412 bonds (20-yr, 7.6% semiannual coupon, $1,000 par, YTM = 11.8%, price = $680.00/bond → $20M market value); 50,000 preferred shares ($2 quarterly div = $8/yr, 10% yield → $80/share = $4M market value, 3.85% flotation); and 3.8M common shares at P_0 = $20 ($76M market value). TII has D_0 = $1, EPS_0 = $5, ROE = 10%, b = 1.6, r_RF = 6%, RP_M = 5%, T = 25%.\nCompute (a) market weights w_d, w_ps, w_s, (b) after-tax r_d, (c) r_ps, (d) CAPM r_s, (e) retention-growth DCF r_s, and (g) WACC using CAPM r_s.',
      parts: [
        { id: 'wd', label: 'a1. Market weight of debt w_d (%)', unit: '%', expected: 20.0, tolerance: 0.1, decimals: 1 },
        { id: 'ws', label: 'a2. Market weight of common equity w_s (%)', unit: '%', expected: 76.0, tolerance: 0.1, decimals: 1 },
        { id: 'rdat', label: 'b. After-tax cost of debt (%)', unit: '%', expected: 8.85, tolerance: 0.05, decimals: 2 },
        { id: 'rps', label: 'c. Cost of preferred stock with flotation (%)', unit: '%', expected: 10.4, tolerance: 0.05, decimals: 2 },
        { id: 'rscapm', label: 'd. CAPM cost of equity (%)', unit: '%', expected: 14.0, tolerance: 0.05, decimals: 2 },
        { id: 'rsdcf', label: 'e. Retention-growth DCF cost of equity (%)', unit: '%', expected: 13.4, tolerance: 0.05, decimals: 2 },
        { id: 'wacc', label: 'g. WACC using CAPM equity cost (%)', unit: '%', expected: 12.83, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        'Total market investor capital = $20M (debt) + $4M (pref) + $76M (common) = $100M. Ignore AP ($10M) & Accruals ($15M)!',
        'Retention growth g = (1 - D_0/EPS_0) × ROE = (1 - 1/5) × 10% = 8%. Then r_s(DCF) = 1(1.08)/20 + 8%.',
      ],
      solutionSteps: [
        {
          label: 'a. Market Value Weights (Total = $100M)',
          detail: 'Debt = 29,412 × $680 = $20M (20%); Pref = 50,000 × $80 = $4M (4%); Common = 3.8M × $20 = $76M (76%).',
          formulaLatex: 'w_d = 20\\%, \\quad w_{ps} = 4\\%, \\quad w_s = 76\\%',
        },
        {
          label: 'b & c. Debt and Preferred Costs',
          detail: 'After-tax debt = 11.8%(1 - 0.25) = 8.85%. Preferred = $8 / [$80(1 - 0.0385)] = 10.40%.',
          formulaLatex: 'r_d(1-T) = 8.85\\%, \\quad r_{ps} = \\frac{8}{76.92} = 10.40\\%',
        },
        {
          label: 'd, e & g. Common Equity & WACC',
          detail: 'CAPM = 6% + 1.6(5%) = 14.0%. Retention g = (1 - 0.20)(10%) = 8% → DCF = 1.08/20 + 8% = 13.4%.',
          formulaLatex: '\\text{WACC} = 0.20(8.85\\%) + 0.04(10.40\\%) + 0.76(14.0\\%) = 1.77 + 0.416 + 10.64 = 12.826\\%',
        },
      ],
    },
    {
      id: 'coc_p3',
      title: '2017 TCJA 21% Corporate Tax WACC & Market Weights Drill',
      sourceRef: '16e Problem 9-16 + TCJA 21%',
      difficulty: 'Exam Level',
      marks: 10,
      prompt:
        'Schoof Company’s balance sheet shows AP & Accruals (Current liabilities) = $20M, permanent bank Notes Payable = $10M (10% rate), 30,000 Long-Term Bonds ($1,000 par, 6% annual coupon, 20-year maturity, current YTM r_d = 10%), and 1,000,000 common shares trading at P_0 = $60 (CAPM r_s = 13.5%). Assume the 2017 TCJA flat 21% federal corporate tax rate.\nFind (a) Market value of each L-T bond ($), (b) Market weight of L-T debt (%), (c) Market weight of Common Equity (%), and (d) Company WACC at 21% tax (%).',
      parts: [
        { id: 'pbond', label: 'a. Market price per L-T bond ($)', unit: '$', expected: 659.46, tolerance: 0.5, decimals: 2 },
        { id: 'wltd', label: 'b. Market weight of L-T debt (%)', unit: '%', expected: 22.03, tolerance: 0.15, decimals: 2 },
        { id: 'weq', label: 'c. Market weight of common equity (%)', unit: '%', expected: 66.83, tolerance: 0.15, decimals: 2 },
        { id: 'wacc21', label: 'd. WACC at 21% TCJA tax rate (%)', unit: '%', expected: 11.64, tolerance: 0.08, decimals: 2 },
      ],
      hints: [
        'Bond price: N = 20, I/Y = 10%, PMT = $60, FV = $1,000 → PV = $659.46 → total L-T debt market value = $19.7837M.',
        'Investor-supplied capital = $10M (Notes Payable) + $19.7837M (L-T Debt) + $60M (Equity) = $89.7837M (AP/Accruals excluded!).',
      ],
      calculatorKeystrokes: 'N=20, I/Y=10, PMT=60, FV=1000 → CPT PV = -659.46',
      solutionSteps: [
        {
          label: 'a. Market Value of Long-Term Bonds',
          detail: 'Discount 20 annual $60 coupons + $1,000 par at 10% YTM = $659.46/bond × 30,000 = $19,783,742.',
          formulaLatex: 'V_B = 60\\left[\\frac{1-1.10^{-20}}{0.10}\\right] + \\frac{1000}{1.10^{20}} = \\$659.46',
        },
        {
          label: 'b & c. Market Capital Structure Weights',
          detail: 'Total market capital = $10M + $19.7837M + $60M = $89.7837M.',
          formulaLatex: 'w_{std} = 11.14\\%, \\quad w_d = 22.03\\%, \\quad w_s = 66.83\\%',
        },
        {
          label: 'd. WACC Under Flat 21% TCJA Rate',
          detail: 'Both Notes Payable (10%) and L-T Debt (10%) get the 21% tax shield: 10%(1 - 0.21) = 7.90%.',
          formulaLatex: '\\text{WACC} = (0.1114 + 0.2203)(7.90\\%) + 0.6683(13.50\\%) = 2.62\\% + 9.02\\% = 11.64\\%',
        },
      ],
    },
  ],
};
