import type { ModuleSectionContent } from '../../types';

export const corporateValuationData: ModuleSectionContent = {
  id: 'corporate-valuation',
  overview:
    'Corporate Valuation (FCF Model) & Enterprise Multiples (Brigham & Houston 15e · Ch 9 Sec. 9-7 & Table 9.2) belongs AFTER Cost of Capital (Module 5) because firm-wide Free Cash Flows (from Module 2) must be discounted at WACC—not r_s! Learn how to value non-dividend or high-growth companies via Value of Operations (V_op), execute the Entity-to-Equity Bridge, and apply EV/EBITDA multiples.',
  learningGoals: [
    'Compute Value of Operations (V_op) by discounting explicit Free Cash Flows and Horizon Value HV_N = FCF_N(1 + g) / (WACC − g) at the firm’s WACC (Module 5).',
    'Execute the 3-step Entity-to-Equity Bridge: V_op + Nonoperating Assets − Market Value of Debt − Preferred Stock = Common Equity → divide by shares for P_0.',
    'Value constant-growth FCF firms (Scampini 9-5, Abner 9-20) and negative-early-FCF expansion firms (Dantzler 9-15, Bon Temps 9-23j, TTC 9-22d).',
    'Apply Enterprise Value multiples (EV / EBITDA for TripleJ Corp.) and reconcile Market Value Added (MVA) with corporate entity value.',
  ],
  analogy: {
    title: 'Buying the Whole Bakery vs. Buying One Slice of Dividends',
    headline: 'First you need the firm’s FCF (Module 2) AND its WACC (Module 5)—only then can you price the entire enterprise.',
    paragraphs: [
      'In Module 4 (Dividend & Preferred Valuation), you priced stocks by discounting dividend checks at r_s. But what if a fast-growing company like Brandtly Industries (9-19) or Shome Industries (ST-4) reinvests 100% of its cash and pays ZERO dividends?',
      'You value the ENTIRE operating business (the bakery’s cash register = Free Cash Flow from Module 2) using the blended hurdle rate owed to ALL investors (WACC from Module 5). That gives Value of Operations (V_op). Then add spare marketable securities (Nonoperating Assets), pay off the bank (Debt) and Preferred Stockholders, and divide what remains by common shares!',
    ],
    takeaway:
      'FCF discounts at WACC (cash flows belonging to ALL investors → subtract Debt & Preferred at the end). Dividends in Module 4 discount at r_s (cash flows to COMMON stockholders only).',
  },
  keyFormulas: [
    {
      label: 'Corporate (FCF) Valuation Model — Value of Operations (Sec. 9-7)',
      latex: 'V_{\\text{op}} = \\sum_{t=1}^N \\frac{FCF_t}{(1 + \\text{WACC})^t} + \\frac{HV_N}{(1 + \\text{WACC})^N}, \\qquad HV_N = \\frac{FCF_N(1 + g_{FCF})}{\\text{WACC} - g_{FCF}}',
      note: 'Same 2-part skeleton as Nonconstant DDM (swap D → FCF and r_s → WACC)!',
    },
    {
      label: 'Entity-to-Equity Bridge (15e Table 9.2)',
      latex: '\\hat{P}_0 = \\frac{V_{\\text{op}} + \\text{Nonoperating Assets} - \\text{Market Value of Debt} - \\text{Preferred Stock}}{\\text{Common Shares Outstanding}}',
      note: 'Never divide V_op directly by shares when Debt, Preferred, or NonOp Assets exist!',
    },
    {
      label: 'Constant-Growth FCF Special Case (Sec. 9-7)',
      latex: 'V_{\\text{op}} = \\frac{FCF_1}{\\text{WACC} - g_{FCF}} = \\frac{FCF_0(1 + g_{FCF})}{\\text{WACC} - g_{FCF}}',
      note: 'Requires g_FCF < WACC forever; check FCF_0 vs FCF_1 wording just like D_0 vs D_1',
    },
    {
      label: 'Enterprise Value Multiple (EV / EBITDA · TripleJ)',
      latex: '\\text{EV} = (\\text{EV/EBITDA})_{\\text{ind}} \\times \\text{EBITDA}, \\qquad \\text{Equity} = \\text{EV} + \\text{Cash} - \\text{Total Debt}',
      note: 'EV = Equity + Debt − Cash, so adding Cash and subtracting Debt recovers Equity!',
    },
  ],
  mentalModelTitle: '15e Corporate FCF Valuation & Entity Bridge Sequence',
  mentalModelPoints: [
    {
      title: '1. Why This Module Sits Right After Cost of Capital (WACC)',
      detail:
        'In Brigham & Houston 15e Chapter 9, Section 9-7 introduces the Corporate Valuation Model using WACC before Chapter 10 teaches how to compute WACC! By placing Corporate FCF Valuation here after Module 2 (NOWC & FCF) and Module 5 (WACC), every single input in V_op = PV(FCF @ WACC) is already 100% mastered.',
      formulaLatex: '\\text{Mod 2 (FCF)} + \\text{Mod 5 (WACC)} \\implies V_{\\text{op}} = \\sum \\frac{FCF_t}{(1+\\text{WACC})^t} + \\frac{HV_N}{(1+\\text{WACC})^N}',
    },
    {
      title: '2. Free Cash Flow Formula Inside Corporate Valuation (Abner Airlines 9-20)',
      detail:
        'When a problem gives EBIT(1 − T), Depreciation, CapEx, and ΔNOWC instead of FCF directly, pull the exact Module 2 formula: FCF = EBIT(1 − T) + Depr − CapEx − ΔNOWC (or EBIT(1 − T) − ΔNFA − ΔNOWC).',
      formulaLatex: 'FCF = [\\text{EBIT}(1 - T) + \\text{Depr}] - [\\text{CapEx} + \\Delta\\text{NOWC}]',
    },
    {
      title: '3. EV / EBITDA Multiples & Nonoperating Cash Consistency',
      detail:
        'Under EV/EBITDA (TripleJ Corp. & Problem 4-10), Enterprise Value already nets out Cash (EV = Equity + Debt − Cash). So when working backward from EV to Common Equity, ADD Cash back and SUBTRACT Total Debt—mirroring +Nonoperating Assets − Debt in the FCF bridge!',
    },
  ],
  conceptSections: [
    {
      id: 'stk-c4',
      number: '01',
      title: 'Corporate Valuation (FCF) Model & Multiples Alternatives (Sec. 9-7 & Table 9.2)',
      subtitle: 'Discounting firm-wide Free Cash Flow at WACC, bridging to Equity, and EV/EBITDA valuation.',
      intuition: [
        'As shown in Allied Food Products (Table 9.2), firms that retain earnings or pay no dividends cannot be valued easily with dividends. The Corporate (Free Cash Flow) Valuation Model first finds Value of Operations (V_op): discount each explicit year’s FCF (from Module 2) plus Horizon Value HV_N = FCF_N(1 + g) / (WACC - g) back at WACC (from Module 5).',
        'Because FCF belongs to ALL capital providers (bondholders, preferred shareholders, and common shareholders) AND ignores cash/marketable securities sitting outside operations, you MUST execute the 3-step Entity Bridge: Total Firm Value = V_op + Nonoperating Assets → Common Equity = Total Firm Value - Market Value of Debt - Preferred Stock → P_0 = Common Equity / Shares.',
        '15e Section 9-7 also highlights three market-based/accounting alternatives: P/E Multiples, Enterprise Value / EBITDA (TripleJ Corp.), and Economic Value Added (EVA) valuation.',
      ],
      formulaLatex: 'V_{op} = \\sum_{t=1}^N \\frac{FCF_t}{(1+\\text{WACC})^t} + \\frac{HV_N}{(1+\\text{WACC})^N}, \\qquad P_0 = \\frac{V_{op} + \\text{NonOp} - \\text{Debt} - \\text{Pref}}{\\text{Shares}}',
      formulaNote: 'Brigham & Houston 15e Section 9-7 & Table 9.2 Corporate Valuation Model',
      symbolLegend: [
        {
          symbol: 'V_op',
          fullForm: 'Value of Operations',
          meaning: 'Present value of all future operating Free Cash Flows (FCF_t) plus Horizon Value (HV_N), discounted at WACC.',
          formula: 'V_op = Σ FCF_t / (1 + WACC)^t + HV_N / (1 + WACC)^N',
        },
        {
          symbol: 'FCF_t',
          fullForm: 'Free Cash Flow in Year t',
          meaning: 'Operating cash available to all investors in Year t: [EBIT(1 − T) + Depr] − [CapEx + ΔNOWC] (from Ch 3).',
        },
        {
          symbol: 'WACC',
          fullForm: 'Weighted Average Cost of Capital',
          meaning: 'Firm-wide after-tax hurdle rate (from Ch 10) used to discount FCFs — NEVER discount FCF at r_s!',
        },
        {
          symbol: 'HV_N',
          fullForm: 'Horizon (Continuing) Value at Year N',
          meaning: 'Lump-sum value at end of forecast Year N of all FCFs growing forever at constant rate g.',
          formula: 'HV_N = FCF_N(1 + g) / (WACC − g)',
        },
        {
          symbol: 'NonOp',
          fullForm: 'Nonoperating Assets',
          meaning: 'Short-term marketable securities or excess cash outside core operations, added to V_op before subtracting Debt & Preferred.',
        },
        {
          symbol: 'EV / EBITDA',
          fullForm: 'Enterprise Value-to-EBITDA Multiple',
          meaning: 'Market-multiple valuation shortcut: EV = Multiple × EBITDA; Equity Value = EV + Cash − Total Debt.',
        },
        {
          symbol: 'P_0 & Shares',
          fullForm: 'Intrinsic Stock Price & Common Shares',
          meaning: 'Divide residual Common Equity Value (V_op + NonOp − Debt − Pref) by Shares Outstanding to get fair share price P_0.',
        },
      ],
      deepExplanation: [
        'Unlike dividend models (Module 4) that value ONLY common equity, FCF is generated by all operating assets before servicing interest or dividends—so discounting at WACC yields Value of Operations (V_op).',
        '15e Sec. 9-7 extends this exact entity logic to EV/EBITDA multiples (TripleJ): EV measures Debt + Equity - Cash, so backing out Debt and adding back Cash/Equivalents recovers Common Equity Value.',
      ],
      walkthrough: {
        title: 'Enterprise Value (EV / EBITDA) Stock Valuation (TripleJ Corporation)',
        sourceRef: 'Brigham & Houston 15e · Section 9-7 Text Example',
        scenario:
          'TripleJ Corp.’s forecasted EBITDA is $3 billion and its industry average EV/EBITDA multiple is 10x. TripleJ has $11 billion market value of debt, $6 billion cash & equivalents, and 1 billion common shares. Estimate its intrinsic stock price.',
        steps: [
          {
            label: 'Step 1: Estimate Total Enterprise Value via Industry Multiple',
            detail: 'Multiply EBITDA ($3B) by industry EV/EBITDA (10x).',
            formulaLatex: '\\text{EV} = 10 \\times \\$3\\text{B} = \\$30\\text{B}',
          },
          {
            label: 'Step 2: Bridge EV to Market Value of Equity & Share Price',
            detail: 'Add cash ($6B) and subtract debt ($11B) → $25B equity across 1B shares.',
            formulaLatex: '\\text{Equity} = \\$30\\text{B} + \\$6\\text{B} - \\$11\\text{B} = \\$25\\text{B} \\implies \\hat{P}_0 = \\frac{\\$25\\text{B}}{1\\text{B}} = \\$25.00',
          },
        ],
        finalAnswer: 'TripleJ EV = $30B · Common Equity = $25B · Estimated Price = $25.00/share',
      },
      commonMistake: {
        trap: 'Discounting FCFs at r_s instead of WACC, or dividing V_op directly by shares without adjusting for Nonoperating Assets & Debt',
        whyWrong: 'FCF is pre-financing cash flow shared across debt and equity, so discounting at r_s mismatches risk and leaves debt unsubtracted.',
        howToAvoid: 'Always memorize the Corporate Bridge: V_op (@ WACC) + NonOp Assets − Debt − Preferred = Common Equity.',
      },
      practice: {
        mcq: {
          id: 'stk_c4_mcq',
          question:
            'When using the Corporate Valuation Model (15e Question 9-8), how do non-operating assets (such as short-term marketable securities above operating cash needs) affect a firm’s intrinsic equity value?',
          options: [
            'They are added to Value of Operations (V_op) before subtracting Debt and Preferred Stock',
            'They are included inside FCF each year and discounted at WACC twice',
            'They are subtracted from Debt before computing V_op',
            'They have zero impact because only physical plant creates value',
          ],
          correctIndex: 0,
          explanation:
            'V_op captures ONLY operating assets generating FCF. Nonoperating marketable securities are real value owned by the firm, so Total Value = V_op + Nonoperating Assets.',
        },
        numerical: {
          id: 'stk_c4_num',
          title: 'Problems 9-5 & 9-15 · Constant FCF (Scampini) & Multistage FCF (Dantzler)',
          sourceRef: '15e Problems 9-5 & 9-15 (App. B Verified)',
          difficulty: 'Exam Level',
          marks: 9,
          prompt:
            '9-5 CORPORATE VALUATION: Scampini Technologies is expected to generate $25 million in free cash flow next year, and FCF is expected to grow at a constant rate of 4% per year indefinitely. Scampini has no debt or preferred stock, and its WACC is 10%. If Scampini has 40 million shares of stock outstanding, what is the stock’s value per share?\n\n9-15 CORPORATE VALUATION: Dantzler Corporation is a fast-growing supplier of office products. Analysts project the following free cash flows (FCFs) during the next 3 years, after which FCF is expected to grow at a constant 5% rate. Dantzler’s WACC is 11%.\n• Year 1: -$11 million | Year 2: $17 million | Year 3: $45 million\na. What is Dantzler’s horizon, or continuing, value? (Hint: Find the value of all free cash flows beyond Year 3 discounted back to Year 3.)\nb. What is the firm’s market value today? Assume that Dantzler has zero non-operating assets.\nc. Suppose Dantzler has $112.60 million of debt and 25 million shares of stock outstanding. What is your estimate of the current price per share?',
          parts: [
            { id: 'scampini', label: 'A. Scampini share price P_0 ($)', unit: '$', expected: 10.42, tolerance: 0.05, decimals: 2 },
            { id: 'hv3', label: 'B1. Dantzler Horizon Value HV_3 ($M)', unit: '$', expected: 787.5, tolerance: 0.5, decimals: 2 },
            { id: 'vop', label: 'B2. Dantzler Value of Operations V_op ($M)', unit: '$', expected: 612.6, tolerance: 0.5, decimals: 2 },
            { id: 'p0', label: 'B3. Dantzler price per share P_0 ($)', unit: '$', expected: 20.0, tolerance: 0.1, decimals: 2 },
          ],
          hints: [
            'Scampini: FCF_1 is ALREADY next year’s FCF → V_op = $25M / (0.10 - 0.04) = $416.67M.',
            'Dantzler: HV_3 = 45(1.05)/(0.11 - 0.05) = $787.50M. Then discount (-11, +17, 45+787.50) at 11%.',
          ],
          solutionSteps: [
            {
              label: 'Part A (9-5): Scampini Constant-Growth Share Price',
              detail: 'Since $25M is already next year’s FCF (FCF_1), capitalize it at (WACC − g) = 0.10 − 0.04 = 0.06 to get V_op = $416.67M. With zero debt/preferred and 40M shares, divide directly by 40M.',
              formulaLatex: 'V_{\\text{op}} = \\frac{\\$25\\text{M}}{0.10 - 0.04} = \\$416.6667\\text{M} \\implies P_0 = \\frac{\\$416.6667\\text{M}}{40\\text{M}} = \\$10.42',
              result: '$10.42',
            },
            {
              label: 'Part B1 (9-15a): Dantzler Horizon Value at Year 3 (HV_3)',
              detail: 'Grow Year-3 FCF ($45M) by constant growth g = 5% to get FCF_4 = $47.25M, then divide by (WACC − g) = 0.11 − 0.05 = 0.06.',
              formulaLatex: 'HV_3 = \\frac{\\$45\\text{M}(1.05)}{0.11 - 0.05} = \\frac{\\$47.25\\text{M}}{0.06} = \\$787.50\\text{M}',
              result: '$787.50M',
            },
            {
              label: 'Part B2 (9-15b): Dantzler Value of Operations (V_op)',
              detail: 'Discount each explicit FCF (−$11M, +$17M, +$45M) plus HV_3 ($787.50M) back to t = 0 at WACC = 11%: −11/1.11 = −9.910M; 17/1.2321 = 13.798M; (45 + 787.50)/1.367631 = 608.717M.',
              formulaLatex: 'V_{\\text{op}} = \\frac{-11}{1.11} + \\frac{17}{1.11^2} + \\frac{45 + 787.50}{1.11^3} = -9.91 + 13.80 + 608.72 = \\$612.60\\text{M}',
              result: '$612.60M',
            },
            {
              label: 'Part B3 (9-15c): Dantzler Intrinsic Price Per Share (P_0)',
              detail: 'With zero nonoperating assets, subtract $112.60M market value of debt from V_op ($612.60M) to get $500.00M common equity, then divide by 25M shares.',
              formulaLatex: 'P_0 = \\frac{\\$612.60\\text{M} - \\$112.60\\text{M}}{25\\text{M}} = \\frac{\\$500.00\\text{M}}{25\\text{M}} = \\$20.00',
              result: '$20.00',
            },
          ],
        },
      },
    },
  ],
  comparisonTable: {
    title: 'Entity Valuation Methods (Corporate FCF vs. EV/EBITDA vs. DDM)',
    headers: ['Feature', 'Corporate (FCF) Model', 'EV / EBITDA Multiple', 'Dividend Model (Mod 4)'],
    rows: [
      {
        feature: 'Cash Flow / Metric',
        columns: ['Firm-wide FCF_t', 'Industry EV/EBITDA × EBITDA', 'Common dividends (D_t)'],
      },
      {
        feature: 'Discount Rate',
        columns: ['Company WACC (Mod 5)', 'Implicit in market multiple', 'Cost of equity r_s (Mod 3/4)'],
      },
      {
        feature: 'What Formula Produces',
        columns: ['Value of Operations (V_op)', 'Enterprise Value (EV)', 'Share price P_0 directly'],
      },
      {
        feature: 'Bridge to Common P_0',
        columns: ['(V_op + NonOp − Debt − Pref) / Sh', '(EV + Cash − Debt) / Shares', 'Already per common share'],
      },
    ],
  },
  traps: [
    {
      id: 'stk-trap-fcf-nonop',
      title: 'Trap #1: Forgetting Nonoperating Assets or Subtracting Debt Wrong in FCF Valuation',
      summary:
        'Dividing V_op directly by common shares without adding Marketable Securities and subtracting Debt + Preferred Stock.',
      whyItFails:
        'V_op covers only operating assets owed to all investors (debt, preferred, and common) while ignoring nonoperating cash/investments.',
      fixSummary:
        'Common Equity = V_op + Nonoperating Assets - Debt - Preferred Stock → divide by Common Shares.',
    },
    {
      id: 'corp-trap-rs-vs-wacc',
      title: 'Trap #2: Discounting Free Cash Flows at r_s Instead of WACC',
      summary:
        'Using the stockholders’ required return r_s (e.g., 14% in Abner Airlines 9-20) to discount FCF instead of the firm’s 10% WACC.',
      whyItFails:
        'FCF is available to ALL capital providers (bondholders, preferred, and common), so it must be discounted at the blended WACC.',
      fixSummary:
        'Always pair FCF with WACC (Module 5), and pair Dividends with r_s (Module 4).',
    },
  ],
  examples: [
    {
      id: 'corp-ex-1',
      title: 'Corporate FCF Valuation With Negative Early Cash Flows (15e Sec. 9-7 Pattern)',
      sourceRef: 'Brigham & Houston 15e · Ch 9 Sec. 9-7 & Table 9.2',
      description:
        'A fast-growing division projects FCFs of -$10M (Yr 1), +$15M (Yr 2), and +$35M (Yr 3), followed by 5% perpetual growth. WACC = 10% (from Module 5), Nonoperating marketable securities = $20M, Debt + Preferred = $140M, and 10M shares are outstanding. Find HV_3, V_op, and intrinsic share price P_0.',
      givenData: ['FCF = [-10, +15, +35], g = 5%', 'WACC = 10%', 'NonOp = $20M, Debt+Pref = $140M, 10M sh'],
      steps: [
        {
          label: 'Step 1: Compute Horizon Value HV_3 at Year 3',
          detail: 'Use FCF_4 = $35M(1.05) = $36.75M capitalized at (WACC − g) = 0.10 − 0.05 = 0.05.',
          formulaLatex: 'HV_3 = \\frac{\\$35\\text{M}(1.05)}{0.10 - 0.05} = \\$735.00\\text{M}',
        },
        {
          label: 'Step 2: Discount FCFs and HV_3 at WACC = 10% to Find V_op',
          detail: 'PV = -10/1.10 + 15/1.10^2 + (35 + 735)/1.10^3 = -9.09 + 12.40 + 578.51 = $581.82M.',
          formulaLatex: 'V_{\\text{op}} = \\$581.82\\text{M}',
        },
        {
          label: 'Step 3: Execute Entity-to-Equity Bridge',
          detail: 'Total Value = 581.82 + 20 = $601.82M → Equity = 601.82 − 140 = $461.82M ÷ 10M shares.',
          formulaLatex: '\\hat{P}_0 = \\frac{\\$581.82 + \\$20 - \\$140}{10} = \\$46.18',
        },
      ],
      finalAnswer: 'HV_3 = $735.00M · V_op = $581.82M · P_0 = $46.18/share',
    },
  ],
  practiceProblems: [
    {
      id: 'stk_p2',
      title: 'Problems 9-19 & 9-20 · Brandtly Industries & Abner Airlines Corporate FCF Valuation',
      sourceRef: '15e Problems 9-19 & 9-20 (App. B Verified)',
      difficulty: 'Exam Level',
      marks: 10,
      prompt:
        '9-19 CORPORATE VALUATION: Brandtly Industries invests a large sum of money in R&D; as a result, it retains and reinvests all of its earnings. In other words, Brandtly does not pay any dividends, and it has no plans to pay dividends in the near future. A major pension fund is interested in purchasing Brandtly’s stock. The pension fund manager has estimated Brandtly’s free cash flows for the next 4 years as follows: $3 million, $6 million, $8 million, and $16 million. After the fourth year, free cash flow is projected to grow at a constant 3%. Brandtly’s WACC is 9%, the market value of its debt and preferred stock totals $75 million, the firm has $15 million in non-operating assets, and it has 7.5 million shares of common stock outstanding.\na. What is the present value of the free cash flows projected during the next 4 years?\nb. What is the firm’s horizon, or continuing, value?\nc. What is the market value of the company’s operations? What is the firm’s total market value today?\nd. What is an estimate of Brandtly’s price per share?\n\n9-20 CORPORATE VALUE MODEL: Assume that today is December 31, 2018, and that the following information applies to Abner Airlines:\n• After-tax operating income [EBIT(1 − T)] for 2019 is expected to be $400 million.\n• The depreciation expense for 2019 is expected to be $140 million.\n• The capital expenditures for 2019 are expected to be $225 million.\n• No change is expected in net operating working capital.\n• The free cash flow is expected to grow at a constant rate of 6% per year.\n• The required return on equity is 14%.\n• The WACC is 10%.\n• The firm has $200 million of non-operating assets.\n• The market value of the company’s debt is $3.875 billion.\n• 200 million shares of stock are outstanding.\nUsing the corporate valuation model approach, what should be the company’s stock price today?',
      parts: [
        { id: 'hv4', label: 'A1. Brandtly Horizon value HV_4 ($M)', unit: '$', expected: 274.67, tolerance: 0.5, decimals: 2 },
        { id: 'vop19', label: 'A2. Brandtly Value of Operations V_op ($M)', unit: '$', expected: 219.9, tolerance: 0.5, decimals: 2 },
        { id: 'p019', label: 'A3. Brandtly share price P_0 ($)', unit: '$', expected: 21.32, tolerance: 0.1, decimals: 2 },
        { id: 'fcf20', label: 'B1. Abner Airlines 2019 FCF_1 ($M)', unit: '$', expected: 315.0, tolerance: 0.5, decimals: 2 },
        { id: 'p020', label: 'B2. Abner Airlines share price P_0 ($)', unit: '$', expected: 21.0, tolerance: 0.1, decimals: 2 },
      ],
      hints: [
        'Brandtly HV_4 = 16(1.03)/(0.09 - 0.03) = $274.67M. Total value = V_op + $15M; subtract $75M debt/pref.',
        'Abner FCF_1 = EBIT(1-T) + Depr - CapEx - ΔNOWC = 400 + 140 - 225 - 0 = $315M. Discount at 10% WACC (NOT 14% r_s!).',
      ],
      solutionSteps: [
        {
          label: 'Part A1 (9-19b): Brandtly Horizon Value at Year 4 (HV_4)',
          detail: 'After Year 4 (FCF_4 = $16M), FCF grows at g = 3% forever. With WACC = 9%, compute FCF_5 = $16M × 1.03 = $16.48M and divide by (0.09 − 0.03) = 0.06.',
          formulaLatex: 'HV_4 = \\frac{\\$16\\text{M}(1.03)}{0.09 - 0.03} = \\frac{\\$16.48\\text{M}}{0.06} = \\$274.67\\text{M}',
          result: '$274.67M',
        },
        {
          label: 'Part A2 (9-19a,c): Brandtly Value of Operations (V_op)',
          detail: 'Discount FCF_1..4 ($3M, $6M, $8M, $16M) at 9%: 3/1.09 + 6/1.09^2 + 8/1.09^3 + 16/1.09^4 = 2.752 + 5.050 + 6.178 + 11.335 = $25.315M. Discount HV_4 ($274.667M) 4 years back: 274.667 / 1.09^4 = $194.581M. Sum = $219.90M.',
          formulaLatex: 'V_{\\text{op}} = \\$25.315\\text{M} + \\frac{\\$274.667\\text{M}}{(1.09)^4} = \\$25.315\\text{M} + \\$194.581\\text{M} = \\$219.90\\text{M}',
          result: '$219.90M',
        },
        {
          label: 'Part A3 (9-19d): Brandtly Intrinsic Share Price (P_0)',
          detail: 'Add $15M nonoperating assets to V_op ($219.90M + $15M = $234.90M total firm value), subtract $75M debt & preferred stock ($159.90M equity), and divide by 7.5M common shares.',
          formulaLatex: 'P_0 = \\frac{\\$219.90\\text{M} + \\$15\\text{M} - \\$75\\text{M}}{7.5\\text{M}} = \\frac{\\$159.90\\text{M}}{7.5\\text{M}} = \\$21.32',
          result: '$21.32',
        },
        {
          label: 'Part B1 (9-20): Abner Airlines 2019 Free Cash Flow (FCF_1)',
          detail: 'Apply FCF = EBIT(1 − T) + Depreciation − Capital Expenditures − ΔNOWC = $400M + $140M − $225M − $0 = $315M.',
          formulaLatex: 'FCF_1 = \\$400\\text{M} + \\$140\\text{M} - \\$225\\text{M} - \\$0 = \\$315.00\\text{M}',
          result: '$315.00M',
        },
        {
          label: 'Part B2 (9-20): Abner Airlines Intrinsic Share Price (P_0)',
          detail: 'Discount constant-growth FCF_1 ($315M, g = 6%) at WACC = 10% (ignore r_s = 14%!): V_op = 315 / (0.10 − 0.06) = $7,875M. Add $200M nonoperating assets and subtract $3,875M debt → $4,200M equity ÷ 200M shares.',
          formulaLatex: 'V_{\\text{op}} = \\frac{\\$315\\text{M}}{0.10 - 0.06} = \\$7,875\\text{M} \\implies P_0 = \\frac{\\$7,875 + \\$200 - \\$3,875}{200} = \\$21.00',
          result: '$21.00',
        },
      ],
    },
    {
      id: 'stk_p3',
      title: 'Ch 9 ST-4 · Shome Industries Corporate FCF Valuation',
      sourceRef: '15e Ch 9 ST-4 (App. A Verified)',
      difficulty: 'Challenge',
      marks: 10,
      prompt:
        'ST-4 CORPORATE VALUATION: Shome Industries retains and reinvests all its earnings. So, Shome does not pay any dividends, and it has no plans to pay dividends any time soon. A major pension fund is interested in purchasing Shome’s stock. The pension fund manager has estimated Shome’s free cash flows for the next 3 years as follows: $5 million, $9 million, and $12 million. After Year 3, free cash flow is projected to grow at a constant 4%. Shome’s WACC is 10%, the market value of its debt and preferred stock totals $27.2727 million, Shome has $10 million in non-operating assets, and it has 5 million shares of common stock outstanding. What is an estimate of Shome’s stock price?',
      parts: [
        { id: 'shome_hv3', label: 'a. Shome Horizon Value HV_3 ($M)', unit: '$M', expected: 208.0, tolerance: 0.25, decimals: 2 },
        { id: 'shome_vop', label: 'b. Shome Value of Operations V_op ($M)', unit: '$M', expected: 177.27, tolerance: 0.25, decimals: 2 },
        { id: 'shome_p0', label: 'c. Shome share price P_0 ($)', unit: '$', expected: 32.0, tolerance: 0.1, decimals: 2 },
      ],
      hints: [
        'Shome HV_3 = 12(1.04)/(0.10 - 0.04) = $208.00M. Discount (5, 9, 12+208) at 10%.',
        'Total Value = V_op + $10M; Equity = Total Value − $27.2727M.',
      ],
      manualFormula: 'HV_3 = FCF_3(1+g)/(WACC−g); P_0 = (V_op + NonOp − Debt) / Shares',
      solutionSteps: [
        {
          label: 'Part a: Horizon Value at Year 3 (HV_3)',
          detail: 'After Year 3 (FCF_3 = $12M), FCF grows at 4% forever with WACC = 10%. Compute FCF_4 = $12M × 1.04 = $12.48M and divide by (0.10 − 0.04) = 0.06.',
          formulaLatex: 'HV_3 = \\frac{\\$12\\text{M}(1.04)}{0.10 - 0.04} = \\frac{\\$12.48\\text{M}}{0.06} = \\$208.00\\text{M}',
          result: '$208.00M',
        },
        {
          label: 'Part b: Value of Operations (V_op)',
          detail: 'Discount Years 1–3 FCFs ($5M, $9M, $12M) plus Year-3 Horizon Value ($208M) at WACC = 10%: 5/1.10 = 4.5455M; 9/1.21 = 7.4380M; 220/1.331 = 165.2893M.',
          formulaLatex: 'V_{\\text{op}} = \\frac{5}{1.10} + \\frac{9}{1.10^2} + \\frac{12 + 208}{1.10^3} = 4.5455 + 7.4380 + 165.2893 = \\$177.27\\text{M}',
          result: '$177.27M',
        },
        {
          label: 'Part c: Intrinsic Share Price via Equity Bridge (P_0)',
          detail: 'Add $10M nonoperating assets ($177.2727M + $10M = $187.2727M), subtract $27.2727M debt & preferred ($160.00M equity), and divide by 5M common shares.',
          formulaLatex: 'P_0 = \\frac{\\$177.2727\\text{M} + \\$10\\text{M} - \\$27.2727\\text{M}}{5\\text{M}} = \\frac{\\$160.00\\text{M}}{5\\text{M}} = \\$32.00',
          result: '$32.00',
        },
      ],
    },
    {
      id: 'stk_p8',
      title: '10-Year Corporate Valuation Model (FCF Bridge · 9-22d)',
      sourceRef: 'Brigham & Houston 15e, Ch. 9 · Problem 9-22(d)',
      difficulty: 'Challenge',
      marks: 18,
      prompt:
        '9-22 NONCONSTANT GROWTH AND CORPORATE VALUATION (Part d): TTC recently introduced a new line of products that has been wildly successful. On the basis of this success and anticipated future success, the following free cash flows were projected:\n\nAfter the tenth year, TTC’s financial planners anticipate that its free cash flow will grow at a constant rate of 6%. Also, the firm concluded that the new product caused the WACC to fall to 9%. The market value of TTC’s debt is $1,200 million, it uses no preferred stock, it has zero non-operating assets; and there are 20 million shares of common stock outstanding. Use the corporate valuation model to value the stock.',
      givenTable: {
        headers: ['Year', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
        rows: [['FCF ($M)', '$5.5', '$12.1', '$23.8', '$44.1', '$69.0', '$88.8', '$107.5', '$128.9', '$147.1', '$161.3']],
      },
      parts: [
        { id: 'stk_p8_a', label: 'Horizon Value at Year 10 (HV_10, $M)', unit: '$M', expected: 5699.27, tolerance: 3, decimals: 2 },
        { id: 'stk_p8_b', label: 'Value of Operations V_op ($M)', unit: '$M', expected: 2829.44, tolerance: 3, decimals: 2 },
        { id: 'stk_p8_c', label: 'Estimated intrinsic stock price P_0', unit: '$', expected: 81.47, tolerance: 0.25, decimals: 2 },
      ],
      hints: [
        'HV_10 = FCF_10(1 + g) / (WACC − g) = 161.3(1.06) / (0.09 − 0.06) = 170.978 / 0.03.',
        'V_op = PV(FCF_1..FCF_10 @ 9%) [$422.00M] + HV_10 / (1.09)^10 [$2,407.43M]. Then subtract $1,200M debt and divide by 20M shares.',
      ],
      manualFormula: 'HV_10 = FCF_10(1.06)/(0.09−0.06); P_0 = (V_op − Debt) / Shares',
      solutionSteps: [
        {
          label: 'Part a: Horizon Value at Year 10 (HV_10)',
          detail: 'After Year 10 (FCF_10 = $161.3M), FCF grows at g = 6% forever with WACC = 9%. Compute FCF_11 = 161.3 × 1.06 = $170.978M and divide by (0.09 − 0.06) = 0.03.',
          formulaLatex: 'HV_{10} = \\frac{\\$161.3\\text{M}(1.06)}{0.09 - 0.06} = \\frac{\\$170.978\\text{M}}{0.03} = \\$5,699.27\\text{M}',
          result: '$5,699.27M',
        },
        {
          label: 'Part b: Value of Operations (V_op)',
          detail: 'Discount each explicit FCF (Years 1–10) at 9%: 5.5/1.09 + 12.1/1.09^2 + ... + 161.3/1.09^10 = $422.00M. Discount HV_10 back 10 years: 5,699.27 / (1.09)^10 = $2,407.43M. Sum both components.',
          formulaLatex: 'V_{\\text{op}} = \\$422.00\\text{M} + \\frac{\\$5,699.27\\text{M}}{(1.09)^{10}} = \\$422.00\\text{M} + \\$2,407.43\\text{M} = \\$2,829.44\\text{M}',
          result: '$2,829.44M',
        },
        {
          label: 'Part c: Intrinsic Share Price (P_0)',
          detail: 'With zero nonoperating assets and no preferred stock, subtract $1,200M debt from V_op ($2,829.44M − $1,200M = $1,629.44M equity) and divide by 20M shares.',
          formulaLatex: 'P_0 = \\frac{\\$2,829.44\\text{M} - \\$1,200\\text{M}}{20\\text{M}} = \\frac{\\$1,629.44\\text{M}}{20\\text{M}} = \\$81.47',
          result: '$81.47',
        },
      ],
    },
    {
      id: 'stk_p10',
      title: 'Case 9-23(j) · Bon Temps Corporate FCF Expansion Valuation',
      sourceRef: 'Brigham & Houston 15e, Ch. 9 · Integrated Case 9-23(j)',
      difficulty: 'Challenge',
      marks: 12,
      prompt:
        '9-23(j) BON TEMPS CORPORATE FCF EXPANSION: Suppose Bon Temps embarked on an aggressive expansion that requires additional capital. Management decided to finance the expansion by borrowing $40 million and by halting dividend payments to increase retained earnings. Its WACC is now 7%, and the projected free cash flows for the next three years are -$5 million, $10 million, and $20 million. After Year 3, free cash flow is projected to grow at a constant 5%. What is Bon Temps’s market value of operations? If it has 10 million shares of stock, $40 million of debt and preferred stock combined, and $5 million of non-operating assets, what is the price per share?',
      parts: [
        { id: 'stk_p10_a', label: '9-23j: Bon Temps HV_3 ($M)', unit: '$M', expected: 1050.0, tolerance: 2, decimals: 2 },
        { id: 'stk_p10_b', label: '9-23j: Bon Temps Value of Operations ($M)', unit: '$M', expected: 877.5, tolerance: 2, decimals: 2 },
        { id: 'stk_p10_c', label: '9-23j: Bon Temps stock price P_0', unit: '$', expected: 84.25, tolerance: 0.25, decimals: 2 },
      ],
      hints: [
        '9-23j: HV_3 = 20(1.05)/(0.07 − 0.05) = $1,050M! Remember to ADD +$5M nonoperating assets and SUBTRACT -$40M debt before dividing by 10M shares.',
      ],
      manualFormula: 'V_op = Σ FCF_t/(1+WACC)^t + HV_T/(1+WACC)^T; P_0 = (V_op + NonOp − Debt)/Shares',
      solutionSteps: [
        {
          label: 'Part a: Horizon Value at Year 3 (HV_3)',
          detail: 'After Year 3 (FCF_3 = $20M), FCF grows at 5% forever with WACC = 7%. Compute FCF_4 = $20M × 1.05 = $21.00M and divide by (0.07 − 0.05) = 0.02.',
          formulaLatex: 'HV_3 = \\frac{\\$20\\text{M}(1.05)}{0.07 - 0.05} = \\frac{\\$21.00\\text{M}}{0.02} = \\$1,050.00\\text{M}',
          result: '$1,050.00M',
        },
        {
          label: 'Part b: Value of Operations (V_op)',
          detail: 'Discount Years 1–3 FCFs (−$5M, +$10M, +$20M) plus HV_3 ($1,050M) at WACC = 7%: −5/1.07 = −4.673M; 10/1.07^2 = 8.734M; (20 + 1,050)/1.07^3 = 873.440M.',
          formulaLatex: 'V_{\\text{op}} = \\frac{-5}{1.07} + \\frac{10}{1.07^2} + \\frac{20 + 1,050}{1.07^3} = -4.673 + 8.734 + 873.440 = \\$877.50\\text{M}',
          result: '$877.50M',
        },
        {
          label: 'Part c: Intrinsic Share Price via Equity Bridge (P_0)',
          detail: 'Add $5M nonoperating assets ($877.50M + $5M = $882.50M total value), subtract $40M debt & preferred ($842.50M equity), and divide by 10M shares.',
          formulaLatex: 'P_0 = \\frac{\\$877.50\\text{M} + \\$5\\text{M} - \\$40\\text{M}}{10\\text{M}} = \\frac{\\$842.50\\text{M}}{10\\text{M}} = \\$84.25',
          result: '$84.25',
        },
      ],
    },
  ],
};
