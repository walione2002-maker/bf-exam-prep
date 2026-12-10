import type { ModuleSectionContent } from '../../types';

export const stocksValuationData: ModuleSectionContent = {
  id: 'stocks-valuation',
  overview:
    'Stocks & Their Valuation (Syllabus Ch 9 · Brigham & Ehrhardt 16e Ch 7) covers the two foundational equity valuation engines tested on Business Finance finals: the Dividend Growth Model (constant Gordon model, multistage horizon price P_T, and preferred stock) and the Free Cash Flow (FCF) Corporate Entity Valuation Model.',
  learningGoals: [
    'Value constant-growth common stocks using P_0 = D_1 / (r_s - g_L) and decompose expected return into Dividend Yield + Capital Gains Yield.',
    'Value nonconstant (supernormal or delayed) dividend stocks by discounting explicit dividends plus the terminal Horizon Value P_T.',
    'Value perpetual preferred stock (V_ps = D_ps / r_ps) and finite-maturity preferred stock.',
    'Value an entire corporation using FCF discounted at WACC to obtain Value of Operations (V_op), add Nonoperating Assets, subtract Debt & Preferred, and divide by shares.',
  ],
  analogy: {
    title: 'Two Ways to Price a Bakery: Cash Register vs. Owner Dividends',
    headline: 'Either value the whole bakery via FCF and pay off the bank, or discount the owner’s dividend checks directly.',
    paragraphs: [
      'Suppose a bakery earns $200k free cash flow before paying debt. The Free Cash Flow (FCF) model values the ENTIRE bakery operations (V_op), adds spare cash/T-bills (nonoperating assets), subtracts the bank mortgage (debt), and divides what remains by the number of owners to get intrinsic share price.',
      'Alternatively, if the bakery reliably mails growing dividend checks to shareholders, you can simply discount those expected dividend checks at the stockholders’ required return r_s to get the exact same intrinsic share price.',
    ],
    takeaway:
      'FCF discounts at WACC (cash flows to ALL investors → subtract Debt & Preferred at the end). Dividends discount at r_s (cash flows to COMMON equity only). Never mix them up!',
  },
  keyFormulas: [
    {
      label: 'Gordon Constant Growth & Expected Return',
      latex: '\\hat{P}_0 = \\frac{D_0(1 + g_L)}{r_s - g_L} = \\frac{D_1}{r_s - g_L} \\qquad \\hat{r}_s = \\frac{D_1}{P_0} + g_L',
      note: 'Requires constant g_L < r_s; D_1/P_0 = Div Yield, g_L = Cap Gains Yield',
    },
    {
      label: 'Multistage Horizon Stock Price',
      latex: '\\hat{P}_T = \\frac{D_{T+1}}{r_s - g_L} = \\frac{D_T(1 + g_L)}{r_s - g_L} \\qquad \\hat{P}_0 = \\sum_{t=1}^T \\frac{D_t}{(1+r_s)^t} + \\frac{\\hat{P}_T}{(1+r_s)^T}',
      note: 'Discount both D_T and P_T back from horizon year T',
    },
    {
      label: 'Perpetual Preferred Stock',
      latex: 'V_{ps} = \\frac{D_{ps}}{r_{ps}} \\qquad \\hat{r}_{ps} = \\frac{D_{ps}}{V_{ps}}',
      note: 'Zero-growth perpetuity (also works for g = 0 common stock)',
    },
    {
      label: 'Corporate FCF Entity Valuation',
      latex: 'V_{op} = \\sum_{t=1}^T \\frac{FCF_t}{(1+\\text{WACC})^t} + \\frac{HV_T}{(1+\\text{WACC})^T}, \\quad HV_T = \\frac{FCF_T(1+g_L)}{\\text{WACC} - g_L}',
      note: 'P_0 = (V_op + NonOpAssets - Debt - Preferred) / Shares',
    },
  ],
  mentalModelTitle: 'Dividend Models, Yields & FCF Entity Bridge',
  mentalModelPoints: [
    {
      title: '1. D_0 vs. D_1 — Always Check Which Dividend You Were Given',
      detail:
        '"Just paid a dividend" or "last dividend" means D_0, so you MUST grow it by (1 + g) to get D_1 in the numerator. "Expected to pay next year" or "year-end dividend" means D_1 is ALREADY ready to plug into P_0 = D_1 / (r_s - g_L).',
      formulaLatex: 'D_1 = D_0(1 + g) \\implies \\hat{P}_0 = \\frac{D_1}{r_s - g_L}',
    },
    {
      title: '2. Total Return Decomposition During vs. After Supernormal Growth',
      detail:
        'During constant growth, Dividend Yield = D_1/P_0 stays constant and Capital Gains Yield = g_L stays constant. During supernormal growth, Dividend Yield is lower and Capital Gains Yield is higher, yet their sum ALWAYS equals r_s in every single year!',
      formulaLatex: '\\hat{r}_s = \\underbrace{\\frac{D_{t+1}}{\\hat{P}_t}}_{\\text{Dividend Yield}} + \\underbrace{\\frac{\\hat{P}_{t+1} - \\hat{P}_t}{\\hat{P}_t}}_{\\text{Capital Gains Yield}}',
    },
    {
      title: '3. FCF Corporate Valuation (For Non-Dividend & Multi-Asset Firms)',
      detail:
        'When a firm pays zero dividends (like growth tech startups or MicroDrive during expansion), discount FCF_1..FCF_T + Horizon Value HV_T at WACC to get Value of Operations V_op. Add Nonoperating Assets (marketable securities), subtract Debt and Preferred Stock, and divide by shares outstanding.',
      formulaLatex: '\\text{Equity Value} = V_{op} + \\text{NonOp Assets} - \\text{Debt} - \\text{Preferred Stock}',
    },
    {
      title: '4. Market Multiples & Value Drivers',
      detail:
        'Value drivers that boost V_op are higher sales growth (if ROIC > WACC), higher Operating Profitability (OP = NOPAT/Sales), lower Capital Requirement (CR = OpCap/Sales), and lower WACC. Market Multiples estimate equity value via peer P/E, M/B, or Entity/EBITDA ratios.',
      formulaLatex: 'ROIC = \\frac{NOPAT}{\\text{Total Net Operating Capital}} = \\frac{OP}{CR}',
    },
  ],
  comparisonTable: {
    title: 'Dividend Discount vs. Free Cash Flow Valuation',
    headers: ['Feature', 'Dividend Growth Model', 'Corporate FCF Valuation Model'],
    rows: [
      {
        feature: 'Cash Flow Stream',
        columns: ['Common dividends per share (D_t)', 'Firm-wide Free Cash Flow (FCF_t)'],
      },
      {
        feature: 'Discount Rate',
        columns: ['Cost of common equity (r_s)', 'Weighted Average Cost of Capital (WACC)'],
      },
      {
        feature: 'What PV Produces',
        columns: ['Intrinsic price per share directly (P_0)', 'Value of Operations (V_op) of whole entity'],
      },
      {
        feature: 'Bridge to Share Price',
        columns: ['Already per share', '(V_op + ST Inv - Debt - Pref) / Shares'],
      },
      {
        feature: 'Zero-Dividend Firms',
        columns: ['Cannot apply directly until dividends start', 'Works immediately (even with negative early FCF)'],
      },
    ],
  },
  traps: [
    {
      id: 'stk-trap-d0-d1',
      title: 'Trap #1: Plugging D_0 Into the Numerator Instead of D_1',
      summary:
        'Using P_0 = D_0 / (r_s - g) instead of D_0(1 + g) / (r_s - g), or forgetting to grow D_T to D_{T+1} at horizon date T.',
      whyItFails:
        'Both P_0 and horizon price P_T require the NEXT period’s dividend (D_1 and D_{T+1}, respectively). Missing (1 + g) undervalues the stock by g%.',
      fixSummary:
        'Underline whether the problem says "just paid" (D_0 → multiply by 1+g) or "expected next year" (already D_1). At horizon T, ALWAYS multiply D_T by (1 + g_L)!',
      fixFormulaLatex: '\\hat{P}_T = \\frac{D_T(1 + g_L)}{r_s - g_L}',
    },
    {
      id: 'stk-trap-discount-horizon',
      title: 'Trap #2: Discounting Horizon Price P_T Back by (T + 1) Years Instead of T Years',
      summary:
        'Using D_{T+1} to calculate P_T and accidentally discounting P_T by (1 + r_s)^{T+1}.',
      whyItFails:
        'D_{T+1}/(r_s - g_L) produces the stock price AT YEAR T (not Year T+1). So P_T sits at t = T alongside D_T!',
      fixSummary:
        'In the cash flow register: CF_T = D_T + P_T, both discounted by (1 + r_s)^T.',
      fixFormulaLatex: 'CF_T = D_T + \\hat{P}_T \\quad \\text{discounted by } (1 + r_s)^T',
    },
    {
      id: 'stk-trap-fcf-nonop',
      title: 'Trap #3: Forgetting Nonoperating Assets or Subtracting Debt Wrong in FCF Valuation',
      summary:
        'Dividing V_op directly by shares without adding Marketable Securities and subtracting Debt + Preferred Stock.',
      whyItFails:
        'V_op belongs to bondholders, preferred stockholders, and common stockholders combined—and ignores short-term investments.',
      fixSummary:
        'Entity Value = V_op + Short-Term Investments → subtract Total Debt & Preferred Stock → divide by Common Shares.',
    },
  ],
  examples: [
    {
      id: 'stk-ex-1',
      title: 'Constant Growth Solving for g and Future Price P_5',
      sourceRef: 'Brigham & Ehrhardt 16e · Ch 7 ST-1',
      description:
        'Ewald Company’s stock trades at P_0 = $36, last dividend D_0 = $2.40, and required return r_s = 12%. Find the implied constant growth rate g_L and expected stock price 5 years from now (P_5).',
      givenData: ['P_0 = $36', 'D_0 = $2.40', 'r_s = 12%'],
      steps: [
        {
          label: 'Step 1: Solve Implied Growth Rate g_L',
          detail: 'Plug D_1 = 2.40(1 + g_L) into Gordon model.',
          formulaLatex: '\\$36 = \\frac{\\$2.40(1 + g_L)}{0.12 - g_L} \\implies 4.32 - 36g_L = 2.40 + 2.40g_L \\implies 38.4g_L = 1.92 \\implies g_L = 5.0\\%',
        },
        {
          label: 'Step 2: Project P_5',
          detail: 'In constant growth, stock price grows at g_L = 5% every year.',
          formulaLatex: '\\hat{P}_5 = \\$36(1.05)^5 = \\frac{\\$2.40(1.05)^6}{0.12 - 0.05} = \\$45.95',
        },
      ],
      finalAnswer: 'g_L = 5.0% · P_5 = $45.95',
    },
    {
      id: 'stk-ex-2',
      title: 'Nonconstant Multistage Dividend Stock & Yield Split',
      sourceRef: 'Brigham & Ehrhardt 16e · Ch 7 ST-2',
      description:
        'Snyder Computer Chips just paid D_0 = $1.15. Dividends grow 15% in Years 1 & 2, 13% in Year 3, and 6% constantly thereafter. Required return r_s = 12%. Find P_0, P_1, P_2, and Year 1 Dividend/Capital Gains Yields.',
      givenData: ['D_0 = $1.15', 'g_1 = 15%, g_2 = 15%, g_3 = 13%, g_L = 6%', 'r_s = 12%'],
      steps: [
        {
          label: 'Step 1: Project Explicit Dividends D_1, D_2, D_3',
          detail: 'Compound sequentially from D_0 = $1.15.',
          formulaLatex: 'D_1 = 1.15(1.15) = \\$1.3225, \\quad D_2 = 1.3225(1.15) = \\$1.5209, \\quad D_3 = 1.5209(1.13) = \\$1.7186',
        },
        {
          label: 'Step 2: Compute Horizon Price P_3 at t = 3',
          detail: 'Use D_4 = D_3(1.06) = $1.8217.',
          formulaLatex: '\\hat{P}_3 = \\frac{\\$1.7186(1.06)}{0.12 - 0.06} = \\$30.3617',
        },
        {
          label: 'Step 3: Discount D_1, D_2, and (D_3 + P_3) at 12%',
          detail: 'PV(Divs) = $3.6167; PV(P_3) = 30.3617 / 1.12^3 = $21.6108.',
          formulaLatex: '\\hat{P}_0 = \\frac{1.3225}{1.12} + \\frac{1.5209}{1.12^2} + \\frac{1.7186 + 30.3617}{1.12^3} = \\$25.23',
        },
        {
          label: 'Step 4: Expected P_1 and Year 1 Yields',
          detail: 'P_1 = (1.5209/1.12) + (32.0803/1.12^2) = $26.93. Div Yield = 1.3225/25.23 = 5.24%; Cap Gains Yield = (26.93 - 25.23)/25.23 = 6.74%.',
          formulaLatex: '\\text{Div Yield}_1 + \\text{Cap Gains Yield}_1 = 5.24\\% + 6.76\\% = 12.00\\%',
        },
      ],
      finalAnswer: 'P_0 = $25.23 · P_1 = $26.93 · P_2 = $28.64 · P_3 = $30.36',
    },
  ],
  practiceProblems: [
    {
      id: 'stk_p1',
      title: 'Problem 7-24 · Conroy Consulting Multistage Growth',
      sourceRef: '16e Problem 7-24',
      difficulty: 'Challenge',
      marks: 12,
      prompt:
        'Conroy Consulting Corp. (CCC) has a current dividend D_0 = $2.50. Shareholders require r_s = 12%. Dividends will grow at 30% per year for the next 2 years (g_{0,1} = g_{1,2} = 30%) before stabilizing at g_L = 7% indefinitely.\nFind (a) intrinsic stock price today P_0, (b) expected price at Year 1 (P_1), (c1) Year 1 expected dividend yield, and (c2) Year 1 expected capital gains yield.',
      parts: [
        { id: 'p0', label: 'a. Intrinsic price P_0 ($)', unit: '$', expected: 78.35, tolerance: 0.15, decimals: 2 },
        { id: 'p1', label: 'b. Expected price P_1 ($)', unit: '$', expected: 84.50, tolerance: 0.15, decimals: 2 },
        { id: 'dy', label: 'c1. Year 1 expected dividend yield (%)', unit: '%', expected: 4.15, tolerance: 0.05, decimals: 2 },
        { id: 'cgy', label: 'c2. Year 1 expected capital gains yield (%)', unit: '%', expected: 7.85, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        'D_1 = 2.50(1.30) = $3.25; D_2 = 3.25(1.30) = $4.225.',
        'P_2 = D_2(1.07) / (0.12 - 0.07) = $4.52075 / 0.05 = $90.415.',
      ],
      solutionSteps: [
        {
          label: 'a. Explicit Dividends, Horizon P_2 & Today’s Price P_0',
          detail: 'D_1 = $3.25, D_2 = $4.225, P_2 = 4.225(1.07)/(0.12 - 0.07) = $90.415.',
          formulaLatex: '\\hat{P}_0 = \\frac{3.25}{1.12} + \\frac{4.225 + 90.415}{1.12^2} = 2.9018 + 75.4464 = \\$78.3482 \\approx \\$78.35',
        },
        {
          label: 'b. Expected Price at Year 1 (P_1)',
          detail: 'Discount Year 2 cash flows (D_2 + P_2) back one year to t = 1.',
          formulaLatex: '\\hat{P}_1 = \\frac{4.225 + 90.415}{1.12} = \\$84.50',
        },
        {
          label: 'c. Year 1 Yields',
          detail: 'Div Yield = 3.25 / 78.3482 = 4.148%; Cap Gains Yield = (84.50 - 78.3482)/78.3482 = 7.852% (sum = 12.00%).',
          formulaLatex: 'DY_1 = 4.15\\%, \\quad CGY_1 = 7.85\\%',
        },
      ],
    },
    {
      id: 'stk_p2',
      title: 'Problem 7-13 · Dozier Corp FCF Entity Valuation to Share Price',
      sourceRef: '16e Problem 7-13',
      difficulty: 'Exam Level',
      marks: 10,
      prompt:
        'Analysts project Dozier Corp.’s FCFs as Year 1 = -$20M, Year 2 = $30M, Year 3 = $40M, after which FCF grows at 7% constantly. WACC = 13%. Dozier has $10M in marketable securities, $100M in debt, $0 preferred, and 10 million common shares.\nCompute (a) Horizon Value at Year 3 (HV_3, in $M), (b) Value of Operations V_op (in $M), and (c) Intrinsic Price per Share ($).',
      parts: [
        { id: 'hv3', label: 'a. Horizon value HV_3 ($ millions)', unit: '$', expected: 713.33, tolerance: 0.5, decimals: 2 },
        { id: 'vop', label: 'b. Value of operations V_op ($ millions)', unit: '$', expected: 527.89, tolerance: 0.5, decimals: 2 },
        { id: 'p0', label: 'c. Intrinsic price per share ($)', unit: '$', expected: 43.79, tolerance: 0.1, decimals: 2 },
      ],
      hints: [
        'HV_3 = FCF_3(1 + g) / (WACC - g) = 40(1.07) / (0.13 - 0.07).',
        'Do NOT forget to add the $10M marketable securities before subtracting $100M debt!',
      ],
      solutionSteps: [
        {
          label: 'a. Horizon Value at Year 3',
          detail: 'Capitalize Year 4 FCF = 40(1.07) = $42.80M at (WACC - g) = 6%.',
          formulaLatex: 'HV_3 = \\frac{40(1.07)}{0.13 - 0.07} = \\$713.33\\text{M}',
        },
        {
          label: 'b. Value of Operations',
          detail: 'Discount FCF_1..3 and HV_3 at 13%.',
          formulaLatex: 'V_{op} = \\frac{-20}{1.13} + \\frac{30}{1.13^2} + \\frac{40 + 713.3333}{1.13^3} = -17.70 + 23.49 + 522.10 = \\$527.89\\text{M}',
        },
        {
          label: 'c. Intrinsic Equity Value & Stock Price',
          detail: 'Add $10M nonoperating assets and subtract $100M debt.',
          formulaLatex: 'P_0 = \\frac{\\$527.89 + \\$10 - \\$100}{10\\text{M}} = \\frac{\\$437.89\\text{M}}{10\\text{M}} = \\$43.79',
        },
      ],
    },
    {
      id: 'stk_p3',
      title: 'Problems 7-19 & 7-20 · Delayed Dividends & Preferred Stock',
      sourceRef: '16e Problems 7-19 & 7-20',
      difficulty: 'Exam Level',
      marks: 10,
      prompt:
        'Part A (7-19): Simpkins Corp. pays $0 dividends in Years 1 and 2, pays its first dividend D_3 = $0.50 in Year 3, grows dividends by 80% per year in Years 4 and 5, and then grows at 7% forever. If r_s = 16%, what is P_0?\nPart B (7-20): Rolen Riders preferred stock has a $100 par value and pays a 10% annual dividend ($10). Find its value when preferred yield is (b1) 8% and (b2) 12%.',
      parts: [
        { id: 'simp', label: 'A. Simpkins stock price P_0 ($)', unit: '$', expected: 10.76, tolerance: 0.1, decimals: 2 },
        { id: 'ps8', label: 'B1. Preferred stock value at 8% ($)', unit: '$', expected: 125.0, tolerance: 0.1, decimals: 2 },
        { id: 'ps12', label: 'B2. Preferred stock value at 12% ($)', unit: '$', expected: 83.33, tolerance: 0.1, decimals: 2 },
      ],
      hints: [
        'For Simpkins: D_3 = $0.50, D_4 = $0.90, D_5 = $1.62. Then P_5 = D_5(1.07)/(0.16 - 0.07) = $19.26.',
        'Preferred stock value = D_ps / r_ps.',
      ],
      solutionSteps: [
        {
          label: 'Part A: Simpkins Delayed-Dividend Valuation',
          detail: 'D_3 = $0.50, D_4 = 0.50(1.8) = $0.90, D_5 = 0.90(1.8) = $1.62. Horizon P_5 = 1.62(1.07)/(0.16 - 0.07) = $19.26.',
          formulaLatex: '\\hat{P}_0 = \\frac{0.50}{1.16^3} + \\frac{0.90}{1.16^4} + \\frac{1.62 + 19.26}{1.16^5} = 0.320 + 0.497 + 9.941 = \\$10.76',
        },
        {
          label: 'Part B: Rolen Riders Preferred Stock',
          detail: 'D_ps = 10% × $100 = $10.',
          formulaLatex: 'V_{ps}(8\\%) = \\frac{\\$10}{0.08} = \\$125.00, \\quad V_{ps}(12\\%) = \\frac{\\$10}{0.12} = \\$83.33',
        },
      ],
    },
  ],
};
