import type { ModuleSectionContent } from '../../types';

export const stocksValuationData: ModuleSectionContent = {
  id: 'stocks-valuation',
  overview:
    'Stocks & Their Valuation (Brigham & Houston 15e · Chapter 9) covers the core equity valuation engines tested on the final exam: the Discounted Dividend Model (constant growth, expected yields, and nonconstant horizon price P_N), the Corporate Valuation (Free Cash Flow) Model, market-multiple and EVA alternatives (TripleJ Corp.), and Preferred Stock valuation (nominal vs. effective return).',
  learningGoals: [
    'Value constant-growth common stocks using P_0 = D_1 / (r_s - g), distinguish D_0 from D_1, and compute Dividend Yield + Capital Gains Yield.',
    'Value nonconstant (supernormal and delayed) dividend stocks by discounting explicit dividends plus the terminal Horizon Price P_N back from Year N.',
    'Apply the Corporate Valuation Model (V_op = PV of FCF + HV_N at WACC), add nonoperating assets, subtract Debt & Preferred Stock, and divide by shares.',
    'Price perpetual preferred stocks (V_p = D_p / r_p) including quarterly-dividend nominal vs. effective rates, and understand Market Equilibrium.',
  ],
  analogy: {
    title: 'Two Ways to Price a Bakery: Cash Register vs. Owner Dividends',
    headline: 'Either value the whole bakery via FCF and pay off the bank, or discount the owner’s dividend checks directly.',
    paragraphs: [
      'Suppose a bakery generates free cash flow before paying its mortgage. The Corporate (FCF) Valuation Model values the ENTIRE bakery operations (V_op), adds spare T-bills/cash (nonoperating assets), subtracts the bank loan and preferred shares, and divides what remains by common shares to get intrinsic stock price.',
      'Alternatively, if the bakery steadily distributes earnings as dividends, you simply discount all expected future dividends back to today at the stockholders’ required return r_s to get the exact same intrinsic value—regardless of how long any individual investor plans to hold the shares.',
    ],
    takeaway:
      'FCF discounts at WACC (cash flows to ALL investors → subtract Debt & Preferred at the end). Dividends discount at r_s (cash flows to COMMON stockholders only).',
  },
  keyFormulas: [
    {
      label: 'Constant Growth & Expected Return (Exact Algebraic Twin)',
      latex: '\\hat{P}_0 = \\frac{D_0(1 + g)}{r_s - g} = \\frac{D_1}{r_s - g} \\;\\Longleftrightarrow\\; \\hat{r}_s = \\frac{D_1}{P_0} + g',
      note: 'Solve same Eq. 9.2 for P_0 or flip P_0 & (r_s − g) to solve r_s! Always g < r_s',
    },
    {
      label: 'Nonconstant Growth Horizon Price (Same Gordon Formula at Year N)',
      latex: '\\hat{P}_N = \\frac{D_{N+1}}{r_s - g} = \\frac{D_N(1 + g)}{r_s - g} \\qquad \\hat{P}_0 = \\sum_{t=1}^N \\frac{D_t}{(1+r_s)^t} + \\frac{\\hat{P}_N}{(1+r_s)^N}',
      note: 'Same Gordon equation shifted from t = 0 to t = N; discount (D_N + P_N) together by (1 + r_s)^N',
    },
    {
      label: 'Perpetual Preferred Stock (Special Case g = 0)',
      latex: 'V_p = \\frac{D_p}{r_p - 0} = \\frac{D_p}{r_p} \\;\\Longleftrightarrow\\; \\hat{r}_p = \\frac{D_p}{V_p}',
      note: 'Identical to Ch 5 Perpetuity & Eq. 9.2 with g = 0; quarterly EFF% = (1 + D_q/V_p)^4 − 1',
    },
    {
      label: 'Corporate (FCF) Model (Same Multistage Formula Using FCF & WACC)',
      latex: 'V_{op} = \\sum_{t=1}^N \\frac{FCF_t}{(1+\\text{WACC})^t} + \\frac{HV_N}{(1+\\text{WACC})^N}, \\quad HV_N = \\frac{FCF_N(1+g)}{\\text{WACC} - g}',
      note: 'Exact same 2-part skeleton as Nonconstant DDM (swap D → FCF, r_s → WACC)!',
    },
  ],
  mentalModelTitle: '15e Dividend Growth, Corporate FCF & Preferred Framework',
  mentalModelPoints: [
    {
      title: '1. D_0 vs. D_1 — The Number One Reading Check in Chapter 9',
      detail:
        '"Just paid a dividend" or "last dividend" means D_0, so you MUST multiply by (1 + g) first to get D_1 in the numerator. "Expected to pay next year" or "at the end of the year" means D_1 is ALREADY given—never multiply it by (1 + g) a second time.',
      formulaLatex: 'D_1 = D_0(1 + g) \\implies \\hat{P}_0 = \\frac{D_1}{r_s - g}',
    },
    {
      title: '2. Holding Period Independence & Yield Decomposition',
      detail:
        'Whether an investor holds a stock for 2 years or 10 years (Question 9-4), today’s price P_0 is identical because the future buyer in Year 2 pays PV of dividends from Year 3 onward. Under constant growth, Dividend Yield = D_1/P_0 and Capital Gains Yield = g every year; under supernormal growth, yields shift each year until Year N, yet their sum ALWAYS equals r_s.',
      formulaLatex: '\\hat{r}_s = \\underbrace{\\frac{D_{t+1}}{\\hat{P}_t}}_{\\text{Dividend Yield}} + \\underbrace{\\frac{\\hat{P}_{t+1} - \\hat{P}_t}{\\hat{P}_t}}_{\\text{Capital Gains Yield}}',
    },
    {
      title: '3. Corporate Valuation (Allied Food Products Table 9.2 & Alternative Multiples)',
      detail:
        'Many growth firms pay zero dividends (like Shome Industries ST-4 or Brandtly 9-19). Discounting FCF at WACC values Operating Assets (V_op). Remember the bridge: add Nonoperating Assets (cash/ST investments), subtract Market Value of Debt and Preferred Stock, and divide by common shares. 15e Sec. 9-7 also links Enterprise Value / EBITDA multiples (TripleJ Corp.) and EVA to equity value.',
    },
  ],
  conceptSections: [
    {
      id: 'stk-c1',
      number: '01',
      title: 'Constant & Declining Growth Stocks (Sec. 9-4 & 9-5, Eq. 9.2)',
      subtitle: 'Valuing Keller Medical Products, zero-growth, and negative-growth common equities.',
      intuition: [
        'As 15e Chapter 9 explains with Keller Medical Products, a stock’s intrinsic price equals the present value of all expected future dividends. When dividends grow forever at a steady rate g (requiring g < r_s), the infinite series collapses cleanly into Gordon’s constant-growth formula: P_0 = D_1 / (r_s - g).',
        'Notice that the same formula handles g = 0% (zero-growth perpetuity, P_0 = D / r_s) and even negative growth (declining reserves like Maxwell Mining in Problem 9-10, where subtracting a negative g makes the denominator r_s - (-g) = r_s + |g|!).',
        'Why must r_s > g hold forever? If a company’s dividend grew faster than investors’ discount rate forever, the infinite PV series would diverge to infinity—making the stock worth more than the entire world economy.',
      ],
      formulaLatex: '\\hat{P}_0 = \\frac{D_0(1 + g)}{r_s - g} = \\frac{D_1}{r_s - g}',
      formulaNote: 'Brigham & Houston 15e Equation 9.2 (Requires constant growth g < r_s)',
      symbolLegend: [
        { symbol: 'D_0', meaning: 'Most recent dividend already paid (must multiply by 1 + g to obtain D_1)' },
        { symbol: 'D_1', meaning: 'Next expected year-end dividend' },
        { symbol: 'r_s, g', meaning: 'Required rate of return on common equity and constant growth rate' },
      ],
      deepExplanation: [
        'Gordon’s Constant-Growth Equation assumes dividends, earnings, and share price all grow at constant rate g in perpetuity. Even if g is negative—such as a depleting mine or shrinking legacy product line—the algebraic identity P_0 = D_0(1 + g) / (r_s - g) still converges cleanly because (r_s - g) becomes (r_s + |g|).',
        'Crucially, because future price P_t = P_0(1 + g)^t grows at the exact same rate g while intermediate buyers price remaining future dividends identically, intrinsic stock value today is 100% independent of your planned holding period (15e Q 9-4).',
      ],
      walkthrough: {
        title: 'Intrinsic Value of Keller Medical Products Stock',
        sourceRef: 'Brigham & Houston 15e · Section 9-5 (Table 9.1)',
        scenario:
          'Keller Medical Products just paid a dividend D_0 = $1.00. Analysts project constant 4% dividend growth forever and require r_s = 9%. Verify Keller’s intrinsic price P_0.',
        steps: [
          {
            label: 'Step 1: Convert Last Dividend D_0 Into Next Year’s Expected Dividend D_1',
            detail: 'Since D_0 = $1.00 was just paid, grow it by (1 + g) = 1.04.',
            formulaLatex: 'D_1 = \\$1.00(1.04) = \\$1.04',
          },
          {
            label: 'Step 2: Apply Constant Growth Valuation Formula (Eq. 9.2)',
            detail: 'Divide D_1 = $1.04 by (r_s - g) = 0.09 - 0.04 = 0.05.',
            formulaLatex: '\\hat{P}_0 = \\frac{\\$1.04}{0.09 - 0.04} = \\frac{\\$1.04}{0.05} = \\$20.80',
          },
        ],
        finalAnswer: 'Keller Medical Products intrinsic value P_0 = $20.80 (matching market price in equilibrium)',
      },
      commonMistake: {
        trap: 'Using D_0 in the numerator instead of D_1 = D_0(1 + g), or dropping the minus sign on negative g',
        whyWrong: 'D_0 was paid yesterday and belongs to the seller; buyers receive D_1 onward. Meanwhile, if g = -6%, r_s - g = 10% - (-6%) = 16%, not 4%!',
        howToAvoid: 'Always write D_1 = D_0(1 + g) on line 1, and explicitly put parentheses around negative growth rates: r_s - (-|g|).',
      },
      practice: {
        mcq: {
          id: 'stk_c1_mcq',
          question:
            'Two investors evaluate GE’s stock and agree on D_1, constant growth g, and required return r_s. Investor A plans to hold GE for 2 years; Investor B plans to hold it for 10 years (15e Question 9-4). How do their intrinsic valuations today compare?',
          options: [
            'Both are willing to pay the exact same price P_0 today',
            'Investor B pays more because she collects 10 years of dividends instead of 2',
            'Investor A pays more because she recovers principal sooner with less discounting',
            'It depends on whether GE uses LIFO or FIFO accounting',
          ],
          correctIndex: 0,
          explanation:
            'In 2 years, Investor A sells the stock at P_2, which equals the PV at t=2 of all dividends from Year 3 to infinity. Discounted back to today, the 2-year total PV equals the exact same infinite dividend stream as a 10-year hold!',
        },
        numerical: {
          id: 'stk_c1_num',
          title: 'Problems 9-2 & 9-10 · Constant Growth (Tresnan) & Declining Growth (Maxwell Mining)',
          sourceRef: '15e Problems 9-2 & 9-10 (App. B Verified)',
          difficulty: 'Core',
          marks: 6,
          prompt:
            'Part A (9-2): Tresnan Brothers is expected to pay a $1.80 dividend at year-end (D_1 = $1.80). Dividends grow at a constant 4% per year, and r_s = 10%. Find P_0.\nPart B (9-10): Maxwell Mining Co.’s ore reserves are depleting, so dividends decline at a constant -6% per year. If D_0 = $3.00 and r_s = 10%, find Maxwell Mining’s stock value today.',
          parts: [
            { id: 'tresnan', label: 'A. Tresnan Brothers stock value P_0 ($)', unit: '$', expected: 30.0, tolerance: 0.05, decimals: 2 },
            { id: 'maxwell', label: 'B. Maxwell Mining declining stock value P_0 ($)', unit: '$', expected: 17.63, tolerance: 0.05, decimals: 2 },
          ],
          hints: [
            'Tresnan gives D_1 directly ($1.80), so do NOT multiply by 1.04!',
            'Maxwell Mining: D_1 = $3.00(1 - 0.06) = $2.82, and r_s - g = 0.10 - (-0.06) = 0.16.',
          ],
          solutionSteps: [
            {
              label: 'Part A (9-2): Direct D_1 Constant Growth',
              detail: 'Since D_1 = $1.80 is already at t = 1, divide directly by (0.10 - 0.04) = 0.06.',
              formulaLatex: '\\hat{P}_0 = \\frac{\\$1.80}{0.10 - 0.04} = \\$30.00',
            },
            {
              label: 'Part B (9-10): Negative Constant Growth',
              detail: 'D_1 = $3.00(0.94) = $2.82; denominator = 0.10 - (-0.06) = 0.16.',
              formulaLatex: '\\hat{P}_0 = \\frac{\\$3.00(0.94)}{0.10 + 0.06} = \\frac{\\$2.82}{0.16} = \\$17.625 \\approx \\$17.63',
            },
          ],
        },
      },
    },
    {
      id: 'stk-c2',
      number: '02',
      title: 'Expected Return, Dividend Yield, Capital Gains Yield & Future Prices (Sec. 9-5)',
      subtitle: 'Rearranging Gordon’s model to solve r_hat_s, implied growth g, and P_t in future years.',
      intuition: [
        'Solving Eq. 9.2 for expected rate of return produces Eq. 9.3: r_hat_s = (D_1 / P_0) + g. The first term (D_1 / P_0) is the Expected Dividend Yield, and the second term g is the Expected Capital Gains Yield.',
        'For any constant-growth stock in equilibrium: (1) Dividends grow at rate g, (2) Stock price grows at the EXACT same rate g every year (so P_t = P_0(1 + g)^t), and (3) Dividend Yield and Capital Gains Yield stay constant year after year.',
        'Exam questions love multi-part chains like Problem 9-13 (Justus Corp.): compute r_s from CAPM first, subtract Dividend Yield D_1/P_0 to isolate implied growth g, and then project P_3 = P_0(1 + g)^3!',
      ],
      formulaLatex: '\\hat{r}_s = \\frac{D_1}{P_0} + g = \\text{Dividend Yield} + \\text{Capital Gains Yield}',
      formulaNote: 'Brigham & Houston 15e Equation 9.3 & Constant-Growth Price Escalation P_t = P_0(1+g)^t',
      symbolLegend: [
        { symbol: 'D_1 / P_0', meaning: 'Expected Dividend Yield over the coming year' },
        { symbol: 'g', meaning: 'Expected Capital Gains Yield (and annual price appreciation rate)' },
      ],
      deepExplanation: [
        'When a constant-growth firm retains a larger slice of net income to reinvest at its ROE, current payout (Dividend Yield D_1/P_0) declines while long-run growth rate (Capital Gains Yield g) increases. In equilibrium, the sum D_1/P_0 + g remains equal to CAPM required return r_s.',
        'Watch the equilibrium bridge in Problem 9-13 (Justus Corp.): because market price equals intrinsic value in equilibrium (r_hat_s = r_s), setting CAPM equal to D_1/P_0 + g immediately reveals market-implied growth g and any future target price P_N = P_0(1 + g)^N.',
      ],
      walkthrough: {
        title: 'Yield Decomposition & Next Year’s Price for Keller Medical Products',
        sourceRef: 'Brigham & Houston 15e · Section 9-5',
        scenario:
          'Using Keller Medical Products (D_0 = $1.00, P_0 = $20.80, g = 4%), decompose expected total return into Dividend Yield and Capital Gains Yield, and find expected stock price P_1.',
        steps: [
          {
            label: 'Step 1: Compute Dividend Yield and Expected Capital Gains Yield',
            detail: 'D_1 = $1.04, so Dividend Yield = $1.04 / $20.80 = 5.00% and Capital Gains Yield = g = 4.00%.',
            formulaLatex: '\\hat{r}_s = \\frac{\\$1.04}{\\$20.80} + 4.0\\% = 5.0\\% + 4.0\\% = 9.0\\%',
          },
          {
            label: 'Step 2: Project Expected Stock Price P_1',
            detail: 'P_1 = D_2 / (r_s - g) = P_0(1 + g). Price gain = $21.632 - $20.80 = $0.832 (4.0% of $20.80!).',
            formulaLatex: '\\hat{P}_1 = \\$20.80(1.04) = \\$21.63',
          },
        ],
        finalAnswer: 'Div Yield = 5.00% · Cap Gains Yield = 4.00% · P_1 = $21.63',
      },
      commonMistake: {
        trap: 'Using D_0 / P_0 instead of D_1 / P_0 when computing Dividend Yield',
        whyWrong: 'Expected return over the coming year depends on the NEXT dividend D_1 you will receive, not last year’s dividend D_0.',
        howToAvoid: 'Check: D_1 / P_0 + g = r_s. Always pair forward D_1 with today’s price P_0.',
      },
      practice: {
        mcq: {
          id: 'stk_c2_mcq',
          question:
            'If a mature company decides to retain and reinvest more of its earnings rather than paying high dividends—raising its long-run growth rate g while keeping total required return r_s unchanged (15e Question 9-3)—what happens to its yield breakdown?',
          options: [
            'Dividend yield falls and capital gains yield rises proportionally so their sum remains r_s',
            'Both dividend yield and capital gains yield increase above r_s',
            'Dividend yield stays fixed while capital gains yield falls',
            'Capital gains yield is unaffected because g does not enter stock price growth',
          ],
          correctIndex: 0,
          explanation:
            'Under constant growth, r_s = D_1/P_0 + g. Reinvesting more lowers the current payout (Dividend Yield D_1/P_0) and raises g (Capital Gains Yield), keeping total return r_s constant.',
        },
        numerical: {
          id: 'stk_c2_num',
          title: 'Problems 9-3 & 9-13 · Required Return (Holtzman) & Equilibrium Future Price P_3 (Justus)',
          sourceRef: '15e Problems 9-3 & 9-13 (App. B Verified)',
          difficulty: 'Exam Level',
          marks: 8,
          prompt:
            'Part A (9-3): Holtzman Clothiers’s stock sells for $38.00, just paid D_0 = $2.00, and grows at a constant 5% per year. Find (a1) expected price P_1 in 1 year and (a2) required return r_s (%).\nPart B (9-13): Justus Corp. will pay D_1 = $2.25, has Beta = 0.9, r_RF = 4.9%, RP_M = 5.0%, and sells at P_0 = $46.00 in equilibrium. Find Justus’s expected price at Year 3 (P_3).',
          parts: [
            { id: 'holtz_p1', label: 'A1. Holtzman expected price P_1 ($)', unit: '$', expected: 39.9, tolerance: 0.05, decimals: 2 },
            { id: 'holtz_rs', label: 'A2. Holtzman required return r_s (%)', unit: '%', expected: 10.53, tolerance: 0.05, decimals: 2 },
            { id: 'justus_p3', label: 'B. Justus expected price at Year 3, P_3 ($)', unit: '$', expected: 52.51, tolerance: 0.1, decimals: 2 },
          ],
          hints: [
            'Holtzman: D_1 = 2.00(1.05) = $2.10; P_1 = $38.00(1.05).',
            'Justus: CAPM gives r_s = 4.9% + 0.9(5%) = 9.40%. Then g = 9.40% - ($2.25/$46.00) = 4.5087%. Grow $46.00 for 3 years!',
          ],
          solutionSteps: [
            {
              label: 'Part A (9-3): Holtzman P_1 & r_s',
              detail: 'D_1 = $2.10; P_1 = 38(1.05) = $39.90; r_s = 2.10/38.00 + 0.05 = 5.526% + 5% = 10.53%.',
              formulaLatex: 'P_1 = \\$39.90, \\qquad r_s = \\frac{\\$2.10}{\\$38.00} + 0.05 = 10.53\\%',
            },
            {
              label: 'Part B (9-13): Equilibrium CAPM → Implied g → P_3',
              detail: 'r_s = 4.9% + 0.9(5%) = 9.40%. g = 0.094 - 2.25/46 = 0.045087 (4.5087%).',
              formulaLatex: '\\hat{P}_3 = \\$46.00(1.045087)^3 = \\$52.51',
            },
          ],
        },
      },
    },
    {
      id: 'stk-c3',
      number: '03',
      title: 'Nonconstant (Supernormal & Delayed) Dividend Valuation (Sec. 9-6)',
      subtitle: 'Discounting explicit transition dividends plus the Horizon Price P_N at Year N.',
      intuition: [
        'Fast-growing firms cannot maintain 20%–35% growth forever. In 15e Section 9-6, you identify the Horizon Date N (the final year of nonconstant growth), forecast dividends D_1, D_2, ..., D_N explicitly, and apply Gordon’s constant-growth formula ONE step ahead at t = N: Horizon Price P_N = D_{N+1} / (r_s - g).',
        'Crucial timeline rule: P_N sits at t = N alongside D_N! So at Year N, total cash flow is (D_N + P_N), discounted back by (1 + r_s)^N—NEVER (1 + r_s)^{N+1}.',
        'The exact same structure solves delayed-dividend startups (like Problem 9-14 Computech, where D_1 = D_2 = $0 and first dividend D_3 = $0.50 starts at Year 3, growing 35% in Years 4 & 5 before stabilizing at 7%): simply anchor P_5 at Year 5 and discount (0, 0, D_3, D_4, D_5 + P_5) to today!',
      ],
      formulaLatex: '\\hat{P}_N = \\frac{D_{N+1}}{r_s - g} = \\frac{D_N(1 + g)}{r_s - g}, \\qquad \\hat{P}_0 = \\sum_{t=1}^N \\frac{D_t}{(1 + r_s)^t} + \\frac{\\hat{P}_N}{(1 + r_s)^N}',
      formulaNote: 'Brigham & Houston 15e Section 9-6 Horizon Date Valuation Model',
      symbolLegend: [
        { symbol: 'N', meaning: 'Horizon date: final year of supernormal/nonconstant growth' },
        { symbol: 'P_N', meaning: 'Continuing / horizon stock price standing at Year N' },
      ],
      deepExplanation: [
        'During supernormal growth years (t ≤ N), Dividend Yield D_t / P_{t-1} starts below steady state while Capital Gains Yield (P_t - P_{t-1}) / P_{t-1} is unusually high. Once growth slows to constant rate g after Year N, Dividend Yield settles up to r_s - g and Capital Gains Yield equals g every year thereafter.',
        'Whether growth begins immediately (Holt 9-4, Snyder ST-3) or is delayed through zero-dividend years (Computech 9-14), N is ALWAYS the last year before constant growth g begins in Year N + 1.',
      ],
      walkthrough: {
        title: 'Two-Year Supernormal Growth Stock (Problem 9-4 · Holt Enterprises)',
        sourceRef: 'Brigham & Houston 15e · Problem 9-4 (App. B Verified)',
        scenario:
          'Holt Enterprises recently paid D_0 = $2.75. Dividends will grow 18% for 2 years, then 6% forever thereafter. If r_s = 12%, find Horizon Date N, Horizon Price P_2, and Intrinsic Value P_0.',
        steps: [
          {
            label: 'Step 1: Project Explicit Dividends Through Horizon Date N = 2',
            detail: 'Nonconstant growth ends after Year 2, so N = 2 is the horizon date.',
            formulaLatex: 'D_1 = \\$2.75(1.18) = \\$3.2450, \\qquad D_2 = \\$3.2450(1.18) = \\$3.8291',
          },
          {
            label: 'Step 2: Compute Horizon Price P_2 at t = 2 Using D_3',
            detail: 'Grow D_2 by constant g = 6% to get D_3 = 3.8291(1.06) = $4.0588, then capitalize at (0.12 - 0.06).',
            formulaLatex: '\\hat{P}_2 = \\frac{\\$3.8291(1.06)}{0.12 - 0.06} = \\$67.6474 \\approx \\$67.65',
          },
          {
            label: 'Step 3: Discount D_1 and (D_2 + P_2) at r_s = 12%',
            detail: '2.8973 + 63.8482(0.79719...) = $59.88.',
            formulaLatex: '\\hat{P}_0 = \\frac{\\$3.2450}{1.12} + \\frac{\\$3.8291 + \\$67.6474}{1.12^2} = \\$2.8973 + \\$56.9806 = \\$59.88',
          },
        ],
        finalAnswer: 'Horizon N = 2 years · P_2 = $67.65 · P_0 = $59.88',
      },
      commonMistake: {
        trap: 'Discounting Horizon Price P_N by (1 + r_s)^{N+1} because D_{N+1} was in its numerator',
        whyWrong: 'D_{N+1} / (r_s - g) values the stock as of the END OF YEAR N, not Year N + 1! Discounting by N + 1 underprices P_0 by an extra year of interest.',
        howToAvoid: 'Draw a timeline: write D_N AND P_N directly under tick mark t = N so you discount their sum by (1 + r_s)^N.',
      },
      practice: {
        mcq: {
          id: 'stk_c3_mcq',
          question:
            'A growth stock pays $0 dividends in Years 1 and 2, pays D_3 = $0.50 in Year 3, grows at 35% in Years 4 and 5, and then grows at a constant 7% starting in Year 6. At which year t should you compute the Horizon Price P_N using P_N = D_{N+1} / (r_s - 0.07)?',
          options: [
            't = 5 (using D_6 in the numerator, and discounting P_5 back by (1 + r_s)^5)',
            't = 6 (using D_6 in the numerator, discounted by (1 + r_s)^6)',
            't = 3 (as soon as dividends begin)',
            't = 4 (midway through the 35% growth phase)',
          ],
          correctIndex: 0,
          explanation:
            'Nonconstant growth ends at Year 5 (last 35% jump is D_5), and constant 7% growth begins in Year 6 (D_6 = D_5 × 1.07). Therefore N = 5, giving P_5 discounted 5 years!',
        },
        numerical: {
          id: 'stk_c3_num',
          title: 'Problem 9-14 · Computech Delayed & Supernormal Growth Valuation',
          sourceRef: '15e Problem 9-14 (App. B Verified)',
          difficulty: 'Exam Level',
          marks: 9,
          prompt:
            'Computech Corp. pays $0 dividends in Years 1 and 2, pays its first dividend D_3 = $0.50 three years from today, grows dividends by 35% per year in Years 4 and 5, and grows at a constant 7% per year after Year 5. If required return r_s = 13%, compute (a) D_5 ($), (b) Horizon Price P_5 ($), and (c) Intrinsic Stock Value today P_0 ($).',
          parts: [
            { id: 'd5', label: 'a. Dividend in Year 5, D_5 ($)', unit: '$', expected: 0.91, tolerance: 0.01, decimals: 2 },
            { id: 'p5', label: 'b. Horizon price at Year 5, P_5 ($)', unit: '$', expected: 16.25, tolerance: 0.05, decimals: 2 },
            { id: 'p0', label: 'c. Stock price today, P_0 ($)', unit: '$', expected: 10.08, tolerance: 0.05, decimals: 2 },
          ],
          hints: [
            'D_3 = $0.50 → D_4 = 0.50(1.35) = $0.6750 → D_5 = 0.6750(1.35) = $0.91125.',
            'P_5 = D_5(1.07)/(0.13 - 0.07) = 0.91125(1.07)/0.06 = $16.2506.',
          ],
          solutionSteps: [
            {
              label: 'a & b. Project D_3..D_5 and Horizon Price P_5',
              detail: 'D_4 = $0.675, D_5 = $0.91125 (~$0.91). D_6 = 0.91125(1.07) = $0.9750375.',
              formulaLatex: 'D_5 = \\$0.91125, \\qquad \\hat{P}_5 = \\frac{\\$0.9750375}{0.13 - 0.07} = \\$16.2506',
            },
            {
              label: 'c. Discount All Cash Flows at 13%',
              detail: 'Discount D_3 at 1.13^3, D_4 at 1.13^4, and (D_5 + P_5 = 17.1619) at 1.13^5.',
              formulaLatex: '\\hat{P}_0 = \\frac{0.50}{1.13^3} + \\frac{0.675}{1.13^4} + \\frac{17.1619}{1.13^5} = 0.3465 + 0.4140 + 9.3148 = \\$10.08',
            },
          ],
        },
      },
    },
    {
      id: 'stk-c4',
      number: '04',
      title: 'Corporate Valuation (FCF) Model & Multiples Alternatives (Sec. 9-7 & Table 9.2)',
      subtitle: 'Discounting firm-wide Free Cash Flow at WACC, bridging to Equity, and EV/EBITDA valuation.',
      intuition: [
        'As shown in Allied Food Products (Table 9.2), firms that retain earnings or pay no dividends cannot be valued easily with dividends. The Corporate (Free Cash Flow) Valuation Model first finds Value of Operations (V_op): discount each explicit year’s FCF plus Horizon Value HV_N = FCF_N(1 + g) / (WACC - g) back at WACC.',
        'Because FCF belongs to ALL capital providers (bondholders, preferred shareholders, and common shareholders) AND ignores cash/marketable securities sitting outside operations, you MUST execute the 3-step Entity Bridge: Total Firm Value = V_op + Nonoperating Assets → Common Equity = Total Firm Value - Market Value of Debt - Preferred Stock → P_0 = Common Equity / Shares.',
        '15e Section 9-7 also highlights three market-based/accounting alternatives: P/E Multiples, Enterprise Value / EBITDA (TripleJ Corp.), and Economic Value Added (EVA) valuation.',
      ],
      formulaLatex: 'V_{op} = \\sum_{t=1}^N \\frac{FCF_t}{(1+\\text{WACC})^t} + \\frac{HV_N}{(1+\\text{WACC})^N}, \\qquad P_0 = \\frac{V_{op} + \\text{NonOp} - \\text{Debt} - \\text{Pref}}{\\text{Shares}}',
      formulaNote: 'Brigham & Houston 15e Section 9-7 & Table 9.2 Corporate Valuation Model',
      symbolLegend: [
        { symbol: 'V_op', meaning: 'Present value of operating FCFs discounted at WACC' },
        { symbol: 'NonOp', meaning: 'Short-term investments / excess cash outside core operations' },
      ],
      deepExplanation: [
        'Unlike dividend models that value ONLY common equity, FCF is generated by all operating assets before servicing interest or dividends—so discounting at WACC yields Value of Operations (V_op).',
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
            'Part A (9-5): Scampini Technologies expects FCF_1 = $25M next year, growing at 4% forever. It has $0 debt/preferred/nonoperating assets, WACC = 10%, and 40M shares. Find intrinsic share price P_0.\nPart B (9-15): Dantzler Corp. projects FCFs of Year 1 = -$11M, Year 2 = $17M, Year 3 = $45M, then 5% constant growth. WACC = 11%, nonoperating assets = $0, Debt = $112.60M, and shares = 25M. Compute (b1) HV_3 ($M), (b2) V_op ($M), and (b3) P_0 ($).',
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
              label: 'Part A (9-5): Scampini Constant-Growth FCF',
              detail: 'V_op = 25 / 0.06 = $416.67M. With 0 debt and 40M shares, P_0 = 416.6667 / 40 = $10.42.',
              formulaLatex: 'P_0 = \\frac{\\$25\\text{M} / (0.10 - 0.04)}{40\\text{M}} = \\$10.42',
            },
            {
              label: 'Part B (9-15): Dantzler Horizon, V_op & Share Price',
              detail: 'HV_3 = 47.25/0.06 = $787.50M. V_op = -11/1.11 + 17/1.11^2 + 832.50/1.11^3 = -9.91 + 13.80 + 608.72 = $612.60M.',
              formulaLatex: 'P_0 = \\frac{\\$612.60\\text{M} - \\$112.60\\text{M}}{25\\text{M}} = \\frac{\\$500.00\\text{M}}{25\\text{M}} = \\$20.00',
            },
          ],
        },
      },
    },
    {
      id: 'stk-c5',
      number: '05',
      title: 'Preferred Stock Valuation, Nominal/Effective Rates & Equilibrium (Sec. 9-8 & 9-9)',
      subtitle: 'Pricing perpetuity preferred shares, handling quarterly payouts, and market equilibrium dynamics.',
      intuition: [
        '15e denotes perpetual preferred value as V_p = D_p / r_p (Eq. 9.6). Because preferred dividends D_p are fixed forever, preferred stock prices move inversely with required yield r_p just like perpetual bonds—if interest rates rise, preferred prices drop sharply!',
        'Watch out for quarterly preferred dividends (Problem 9-9 Avondale): if a stock pays $D_q per quarter and sells at V_p, its Nominal Annual Rate is r_Nom = (4 × D_q) / V_p, whereas its Effective Annual Rate compounds quarterly return: EFF% = (1 + D_q / V_p)^4 - 1.',
        'In Section 9-9, Market Equilibrium holds when expected return equals required return (r_hat_s = r_s) and market price equals intrinsic value (P_0 = P_hat_0). If new information drops intrinsic value below P_0, investors rush to sell until price falls back to equilibrium.',
      ],
      formulaLatex: 'V_p = \\frac{D_p}{r_p}, \\qquad r_{\\text{Nom}} = \\frac{4D_q}{V_p}, \\qquad \\text{EFF\\%} = \\left(1 + \\frac{D_q}{V_p}\\right)^4 - 1',
      formulaNote: 'Brigham & Houston 15e Equations 9.6 & 9.7 and Sec. 9-9 Equilibrium',
      symbolLegend: [
        { symbol: 'V_p, D_p', meaning: 'Perpetual preferred stock price and fixed annual dividend ($)' },
        { symbol: 'r_p', meaning: 'Required / nominal annual return on preferred stock' },
      ],
      deepExplanation: [
        'Because preferred stock pays fixed perpetual cash flows with zero growth (g = 0), Eq. 9.6 is simply Gordon’s Model with g = 0%. Like long-term perpetual bonds, its market price carries high interest-rate sensitivity.',
        'Always check payout frequency on exam questions: quarterly preferred dividends require distinguishing stated nominal rate (4 × quarterly yield) from Effective Annual Rate EFF%.',
      ],
      walkthrough: {
        title: 'Preferred Stock Rate Sensitivity (Problem 9-8 · Earley Corporation)',
        sourceRef: 'Brigham & Houston 15e · Problem 9-8',
        scenario:
          'Earley Corp. issued perpetual preferred stock with $100 par value and an 8% annual dividend ($8.00). Find its market value when required yield is (a) 7% and (b) 9%.',
        steps: [
          {
            label: 'Step 1: Value at 7% Yield',
            detail: 'D_p = 8% × $100 = $8.00. Divide by r_p = 0.07.',
            formulaLatex: 'V_p(7\\%) = \\frac{\\$8.00}{0.07} = \\$114.29',
          },
          {
            label: 'Step 2: Value After Yields Rise to 9%',
            detail: 'Fixed dividends cannot rise when market rates climb, forcing price down.',
            formulaLatex: 'V_p(9\\%) = \\frac{\\$8.00}{0.09} = \\$88.89',
          },
        ],
        finalAnswer: 'At 7%: V_p = $114.29 · At 9%: V_p = $88.89',
      },
      commonMistake: {
        trap: 'Reporting Nominal Annual Yield (4 × D_q / V_p) when the question asks for Effective Annual Return EFF%, or treating preferred stock as riskless debt',
        whyWrong: 'Quarterly dividends earn compounding returns within the year, making EFF% strictly larger than nominal r_p. Also, directors can pass preferred dividends without triggering bankruptcy.',
        howToAvoid: 'Write r_per = D_q / V_p first: Nominal = 4 × r_per, and EFF% = (1 + r_per)^4 - 1.',
      },
      practice: {
        mcq: {
          id: 'stk_c5_mcq',
          question:
            'Preferred stock pays fixed dividends like a perpetual bond, yet it is classified on the balance sheet as equity rather than debt (15e Sec. 9-8 & Q 9-5). Why does skipping a preferred dividend NOT force a company into bankruptcy?',
          options: [
            'Because preferred dividends are not legally binding interest obligations; directors can pass them (though arrears on cumulative preferred must be paid before common dividends)',
            'Because preferred stockholders automatically become bondholders in bankruptcy court',
            'Because preferred stock always matures in 3 years',
            'Because the IRS refunds missed preferred dividends through tax credits',
          ],
          correctIndex: 0,
          explanation:
            'Failure to pay bond interest causes default and bankruptcy; omitting preferred dividends hurts credit reputation and blocks common dividends (under cumulative rules), but avoids legal default.',
        },
        numerical: {
          id: 'stk_c5_num',
          title: 'Problem 9-9 · Avondale Aeronautics Quarterly Preferred Stock Yields',
          sourceRef: '15e Problem 9-9',
          difficulty: 'Exam Level',
          marks: 6,
          prompt:
            'Avondale Aeronautics has perpetual preferred stock outstanding with a $100 par value. It pays a quarterly dividend of $1.00 and sells today for $45.00. Compute (a) its nominal annual rate of return (%) and (b) its effective annual rate of return EFF% (%).',
          parts: [
            { id: 'nom', label: 'a. Nominal annual rate of return (%)', unit: '%', expected: 8.89, tolerance: 0.05, decimals: 2 },
            { id: 'eff', label: 'b. Effective annual rate of return EFF% (%)', unit: '%', expected: 9.19, tolerance: 0.05, decimals: 2 },
          ],
          hints: [
            'Quarterly periodic return = $1.00 / $45.00 = 2.2222% per quarter.',
            'Nominal = 4 × 2.2222%; EFF% = (1 + 1/45)^4 - 1.',
          ],
          solutionSteps: [
            {
              label: 'a. Nominal Annual Rate',
              detail: 'Annual stated payout = 4 × $1.00 = $4.00 on a $45.00 price.',
              formulaLatex: 'r_{\\text{Nom}} = \\frac{4 \\times \\$1.00}{\\$45.00} = 8.8889\\% \\approx 8.89\\%',
            },
            {
              label: 'b. Effective Annual Rate (EFF%)',
              detail: 'Compound the quarterly yield r_q = 1/45 = 0.022222 across 4 quarters.',
              formulaLatex: '\\text{EFF\\%} = \\left(1 + \\frac{1}{45}\\right)^4 - 1 = (1.022222)^4 - 1 = 9.19\\%',
            },
          ],
        },
      },
    },
  ],
  comparisonTable: {
    title: '15e Stock Valuation Models Side-by-Side',
    headers: ['Feature', 'Discounted Dividend Model', 'Corporate (FCF) Model', 'Perpetual Preferred'],
    rows: [
      {
        feature: 'Cash Flow Stream',
        columns: ['Common dividends (D_t)', 'Firm-wide FCF_t', 'Fixed dividend (D_p)'],
      },
      {
        feature: 'Discount Rate',
        columns: ['Cost of equity (r_s)', 'Company WACC', 'Preferred yield (r_p)'],
      },
      {
        feature: 'What PV Produces',
        columns: ['Share price P_0 directly', 'Value of Operations (V_op)', 'Preferred price V_p'],
      },
      {
        feature: 'Bridge to Common P_0',
        columns: ['Already per share', '(V_op + NonOp - Debt - Pref) / Shares', 'N/A (senior to common)'],
      },
      {
        feature: 'Horizon Formula (Year N)',
        columns: ['P_N = D_N(1+g)/(r_s - g)', 'HV_N = FCF_N(1+g)/(WACC - g)', 'Constant forever'],
      },
    ],
  },
  traps: [
    {
      id: 'stk-trap-d0-d1',
      title: 'Trap #1: Plugging D_0 Into the Numerator Instead of D_1',
      summary:
        'Using P_0 = D_0 / (r_s - g) instead of D_0(1 + g) / (r_s - g), or forgetting to grow D_N to D_{N+1} at horizon date N.',
      whyItFails:
        'Both P_0 and horizon price P_N require the NEXT period’s dividend (D_1 and D_{N+1}). Missing (1 + g) undervalues the stock.',
      fixSummary:
        'Check wording: "just paid" = D_0 → multiply by (1+g). "Expected at year-end" = already D_1. At horizon N, ALWAYS compute P_N = D_N(1 + g) / (r_s - g)!',
      fixFormulaLatex: '\\hat{P}_N = \\frac{D_N(1 + g)}{r_s - g}',
    },
    {
      id: 'stk-trap-discount-horizon',
      title: 'Trap #2: Discounting Horizon Price P_N Back by (N + 1) Years Instead of N Years',
      summary:
        'Computing P_N = D_{N+1}/(r_s - g) and accidentally discounting P_N by (1 + r_s)^{N+1}.',
      whyItFails:
        'D_{N+1}/(r_s - g) computes the stock value AT THE END OF YEAR N (not Year N+1). So P_N sits at t = N alongside D_N!',
      fixSummary:
        'At horizon year N, add cash flows: CF_N = D_N + P_N, then discount the combined sum by (1 + r_s)^N.',
      fixFormulaLatex: 'CF_N = D_N + \\hat{P}_N \\quad \\text{discounted by } (1 + r_s)^N',
    },
    {
      id: 'stk-trap-fcf-nonop',
      title: 'Trap #3: Forgetting Nonoperating Assets or Subtracting Debt Wrong in FCF Valuation',
      summary:
        'Dividing V_op directly by common shares without adding Marketable Securities and subtracting Debt + Preferred Stock.',
      whyItFails:
        'V_op covers only operating assets owed to all investors (debt, preferred, and common) while ignoring nonoperating cash/investments.',
      fixSummary:
        'Common Equity = V_op + Nonoperating Assets - Debt - Preferred Stock → divide by Common Shares.',
    },
  ],
  examples: [
    {
      id: 'stk-ex-1',
      title: 'Constant Growth Solving for Implied g and P_5 (Ch 9 ST-2 · Fletcher Company)',
      sourceRef: 'Brigham & Houston 15e · Ch 9 ST-2 (App. A Verified)',
      description:
        'Fletcher Company’s stock trades at P_0 = $36.00, last dividend was D_0 = $2.40, and required return r_s = 12%. Find the implied constant growth rate g and expected stock price 5 years from now (P_5).',
      givenData: ['P_0 = $36.00', 'D_0 = $2.40', 'r_s = 12%'],
      steps: [
        {
          label: 'Step 1: Solve Implied Growth Rate g',
          detail: 'Plug D_1 = 2.40(1 + g) into Eq. 9.2 and solve algebraically.',
          formulaLatex: '\\$36 = \\frac{\\$2.40(1 + g)}{0.12 - g} \\implies 4.32 - 36g = 2.40 + 2.40g \\implies 38.4g = 1.92 \\implies g = 5.0\\%',
        },
        {
          label: 'Step 2: Project P_5 Using Constant Price Growth',
          detail: 'In constant growth, stock price grows by g = 5% every year.',
          formulaLatex: '\\hat{P}_5 = \\$36.00(1.05)^5 = \\frac{\\$2.40(1.05)^6}{0.12 - 0.05} = \\$45.95',
        },
      ],
      finalAnswer: 'g = 5.0% · P_5 = $45.95',
    },
    {
      id: 'stk-ex-2',
      title: 'Nonconstant Multistage Stock & Yield Split (Ch 9 ST-3 · Snyder Computers)',
      sourceRef: 'Brigham & Houston 15e · Ch 9 ST-3 (App. A Verified)',
      description:
        'Snyder Computers Inc. just paid D_0 = $1.15. Dividends grow 15% in Years 1 & 2, 13% in Year 3, and 6% constantly in Year 4 and thereafter. Required return r_s = 12%. Find P_0, P_1, P_2, and Year 1 Dividend/Capital Gains Yields.',
      givenData: ['D_0 = $1.15', 'g_1 = 15%, g_2 = 15%, g_3 = 13%, g = 6%', 'r_s = 12%'],
      steps: [
        {
          label: 'Step 1: Project Explicit Dividends D_1, D_2, D_3',
          detail: 'Compound sequentially from D_0 = $1.15.',
          formulaLatex: 'D_1 = 1.15(1.15) = \\$1.3225, \\quad D_2 = 1.3225(1.15) = \\$1.5209, \\quad D_3 = 1.5209(1.13) = \\$1.7186',
        },
        {
          label: 'Step 2: Compute Horizon Price P_3 at N = 3',
          detail: 'Use D_4 = D_3(1.06) = $1.8217.',
          formulaLatex: '\\hat{P}_3 = \\frac{\\$1.7186(1.06)}{0.12 - 0.06} = \\$30.36',
        },
        {
          label: 'Step 3: Discount D_1, D_2, and (D_3 + P_3) at 12%',
          detail: 'PV(Divs) = $3.62; PV(P_3) = 30.3617 / 1.12^3 = $21.61.',
          formulaLatex: '\\hat{P}_0 = \\frac{1.3225}{1.12} + \\frac{1.5209}{1.12^2} + \\frac{1.7186 + 30.3617}{1.12^3} = \\$25.23',
        },
        {
          label: 'Step 4: Expected P_1, P_2, and Year 1 Yields',
          detail: 'P_1 = (1.5209/1.12) + (32.0803/1.12^2) = $26.93; P_2 = 32.0803/1.12 = $28.64. Div Yield_1 = 1.3225/25.23 = 5.24%; Cap Gains Yield_1 = 6.76%.',
          formulaLatex: '\\text{Div Yield}_1 + \\text{Cap Gains Yield}_1 = 5.24\\% + 6.76\\% = 12.00\\%',
        },
      ],
      finalAnswer: 'P_0 = $25.23 · P_1 = $26.93 · P_2 = $28.64 · P_3 = $30.36',
    },
  ],
  practiceProblems: [
    {
      id: 'stk_p1',
      title: 'Problems 9-18(a) & 9-21 · Taussig & WME Multistage Dividend Growth',
      sourceRef: '15e Problems 9-18(a) & 9-21 (App. B Verified)',
      difficulty: 'Challenge',
      marks: 12,
      prompt:
        'Part A (9-18a Taussig Technologies): TTC has D_0 = $1.60, grows at 20% for 2 years, and then grows at 6% constantly. With r_s = 10%, compute (a1) stock price P_0 ($), (a2) Year 1 Dividend Yield (%), and (a3) Year 1 Capital Gains Yield (%).\nPart B (9-21 WME): WME just paid D_0 = $1.75, expects 15% annual dividend growth for 5 years followed by 5% constant growth, and r_s = 12%. Find (b1) Horizon Price P_5 ($) and (b2) intrinsic price P_0 ($).',
      parts: [
        { id: 'ttc_p0', label: 'A1. Taussig stock price P_0 ($)', unit: '$', expected: 54.11, tolerance: 0.1, decimals: 2 },
        { id: 'ttc_dy', label: 'A2. Taussig Year 1 dividend yield (%)', unit: '%', expected: 3.55, tolerance: 0.05, decimals: 2 },
        { id: 'ttc_cgy', label: 'A3. Taussig Year 1 capital gains yield (%)', unit: '%', expected: 6.45, tolerance: 0.05, decimals: 2 },
        { id: 'wme_p5', label: 'B1. WME Horizon price P_5 ($)', unit: '$', expected: 52.8, tolerance: 0.1, decimals: 2 },
        { id: 'wme_p0', label: 'B2. WME stock price P_0 ($)', unit: '$', expected: 39.44, tolerance: 0.1, decimals: 2 },
      ],
      hints: [
        'TTC: D_1 = 1.60(1.2) = $1.92; D_2 = $2.304; P_2 = 2.304(1.06)/(0.10 - 0.06) = $61.056.',
        'WME: D_1 = 2.0125, D_2 = 2.3144, D_3 = 2.6615, D_4 = 3.0608, D_5 = 3.5199 → P_5 = 3.5199(1.05)/0.07 = $52.80.',
      ],
      solutionSteps: [
        {
          label: 'Part A (9-18a): Taussig P_0 & Year 1 Yield Split',
          detail: 'P_0 = 1.92/1.10 + (2.304 + 61.056)/1.10^2 = $54.11; P_1 = 63.36/1.10 = $57.60. DY_1 = 1.92/54.11 = 3.55%, CGY_1 = (57.60-54.11)/54.11 = 6.45%.',
          formulaLatex: '\\hat{P}_0 = \\$54.11, \\quad DY_1 = 3.55\\%, \\quad CGY_1 = 6.45\\%',
        },
        {
          label: 'Part B (9-21): WME 5-Year Supernormal Growth',
          detail: 'Discount D_1..D_4 plus (D_5 + P_5 = $56.318) back to today at 12%.',
          formulaLatex: '\\hat{P}_5 = \\$52.80, \\qquad \\hat{P}_0 = \\$39.44',
        },
      ],
    },
    {
      id: 'stk_p2',
      title: 'Problems 9-19 & 9-20 · Brandtly Industries & Abner Airlines Corporate FCF Valuation',
      sourceRef: '15e Problems 9-19 & 9-20 (App. B Verified)',
      difficulty: 'Exam Level',
      marks: 10,
      prompt:
        'Part A (9-19 Brandtly): Zero-dividend Brandtly projects FCFs of $3M, $6M, $8M, and $16M in Years 1–4, then 3% constant growth. WACC = 9%, Nonoperating Assets = $15M, Debt+Preferred = $75M, and Shares = 7.5M. Find (a1) HV_4 ($M), (a2) V_op ($M), and (a3) P_0 ($).\nPart B (9-20 Abner Airlines): Expected 2019 EBIT(1-T) = $400M, Depr = $140M, CapEx = $225M, ΔNOWC = $0. Constant FCF growth = 6%, WACC = 10%, Nonoperating Assets = $200M, Debt = $3,875M ($3.875B), and 200M shares. Find (b1) FCF_1 ($M) and (b2) P_0 ($).',
      parts: [
        { id: 'hv4', label: 'A1. Brandtly Horizon value HV_4 ($M)', unit: '$', expected: 274.67, tolerance: 0.5, decimals: 2 },
        { id: 'vop19', label: 'A2. Brandtly Value of Operations V_op ($M)', unit: '$', expected: 219.9, tolerance: 0.5, decimals: 2 },
        { id: 'p019', label: 'A3. Brandtly share price P_0 ($)', unit: '$', expected: 21.32, tolerance: 0.1, decimals: 2 },
        { id: 'fcf20', label: 'B1. Abner Airlines 2019 FCF_1 ($M)', unit: '$', expected: 315.0, tolerance: 0.5, decimals: 2 },
        { id: 'p020', label: 'B2. Abner Airlines share price P_0 ($)', unit: '$', expected: 21.0, tolerance: 0.1, decimals: 2 },
      ],
      hints: [
        'Brandtly HV_4 = 16(1.03)/(0.09 - 0.03) = $274.67M. Total value = V_op + $15M; subtract $75M debt/pref.',
        'Abner FCF_1 = EBIT(1-T) + Depr - CapEx - ΔNOWC = 400 + 140 - 225 - 0 = $315M.',
      ],
      solutionSteps: [
        {
          label: 'Part A (9-19): Brandtly Multistage FCF Valuation',
          detail: 'PV(FCF 1..4) = $25.31M; HV_4 = $274.67M → PV(HV_4) = $194.58M → V_op = $219.90M.',
          formulaLatex: 'P_0 = \\frac{\\$219.90 + \\$15 - \\$75}{7.5} = \\frac{\\$159.90\\text{M}}{7.5\\text{M}} = \\$21.32',
        },
        {
          label: 'Part B (9-20): Abner Airlines Constant-Growth FCF',
          detail: 'FCF_1 = $315M → V_op = 315 / (0.10 - 0.06) = $7,875M. Equity = 7,875 + 200 - 3,875 = $4,200M.',
          formulaLatex: 'P_0 = \\frac{\\$4,200\\text{M}}{200\\text{M}} = \\$21.00',
        },
      ],
    },
    {
      id: 'stk_p3',
      title: 'Ch 9 ST-4 & Problem 9-16 · Shome Industries FCF & Carnes Cosmetics Reverse-Solved g',
      sourceRef: '15e Ch 9 ST-4 & Problem 9-16 (App. A & B Verified)',
      difficulty: 'Challenge',
      marks: 10,
      prompt:
        'Part A (ST-4 Shome Industries): Zero-dividend Shome projects FCFs of $5M, $9M, and $12M in Years 1–3, then 4% constant growth. WACC = 10%, Debt+Preferred = $27.2727M, Nonoperating Assets = $10M, and 5M shares. Compute (a1) V_op ($M) and (a2) Shome’s share price P_0 ($).\nPart B (9-16 Carnes Cosmetics): Carnes stock sells at $30.00, just paid D_0 = $1.00, grows 30% for 3 years, then grows forever at constant rate g. With r_s = 9%, back-solve for long-run growth rate g (%).',
      parts: [
        { id: 'shome_vop', label: 'A1. Shome Value of Operations V_op ($M)', unit: '$', expected: 177.27, tolerance: 0.25, decimals: 2 },
        { id: 'shome_p0', label: 'A2. Shome share price P_0 ($)', unit: '$', expected: 32.0, tolerance: 0.1, decimals: 2 },
        { id: 'carnes_g', label: 'B. Carnes implied long-run growth g (%)', unit: '%', expected: 2.25, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        'Shome HV_3 = 12(1.04)/(0.10 - 0.04) = $208.00M. Discount (5, 9, 12+208) at 10%.',
        'Carnes: D_1=$1.30, D_2=$1.69, D_3=$2.197. Subtract PV(D_1..D_3) = $4.309 from $30.00 → PV(P_3) = $25.691 → P_3 = $33.271 = 2.197(1+g)/(0.09 - g)!',
      ],
      solutionSteps: [
        {
          label: 'Part A (ST-4): Shome Corporate FCF Bridge',
          detail: 'HV_3 = $208M → V_op = 5/1.1 + 9/1.21 + 220/1.331 = $177.2727M.',
          formulaLatex: 'P_0 = \\frac{177.2727 + 10 - 27.2727}{5} = \\frac{\\$160.00\\text{M}}{5\\text{M}} = \\$32.00',
        },
        {
          label: 'Part B (9-16): Algebraic Reverse-Solve for Post-Year-3 Growth g',
          detail: 'P_3 = [30 - (1.30/1.09 + 1.69/1.09^2 + 2.197/1.09^3)] × 1.09^3 = $33.271.',
          formulaLatex: '33.271 = \\frac{2.197(1 + g)}{0.09 - g} \\implies 2.9944 - 33.271g = 2.197 + 2.197g \\implies g = \\frac{0.7974}{35.468} = 2.25\\%',
        },
      ],
    },
    {
      id: 'stk_p4',
      title: 'Multi-Stage Dividend Projection & Future Stock Price',
      sourceRef: 'Brigham & Houston 15e, Ch. 9 · Problems 9-1 & 9-11',
      difficulty: 'Core',
      marks: 12,
      prompt:
        'Part A (9-1): Weston Corp. just paid D_0 = $1.00. Dividends grow 12%/yr for Years 1–3, then 5%/yr thereafter. Compute expected D_3 and D_5.\n\nPart B (9-11): A stock has D_1 = $2.75, constant growth g = 5%, and required return r_s = 15%. What is P_0 today and expected price P_4 in 4 years?',
      parts: [
        { id: 'stk_p4_a', label: '9-1: Expected dividend D_3', unit: '$', expected: 1.40, tolerance: 0.02, decimals: 2 },
        { id: 'stk_p4_b', label: '9-1: Expected dividend D_5', unit: '$', expected: 1.55, tolerance: 0.02, decimals: 2 },
        { id: 'stk_p4_c', label: '9-11: Current price P_0', unit: '$', expected: 27.50, tolerance: 0.05, decimals: 2 },
        { id: 'stk_p4_d', label: '9-11: Expected price P_4', unit: '$', expected: 33.43, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        '9-1: D_3 = 1.00(1.12)^3 = $1.4049, then grow 2 more years at 5% for D_5.',
        '9-11: For a constant-growth stock, price grows at g every year: P_4 = P_0 × (1 + g)^4.',
      ],
      manualFormula: 'D_t = D_{t-1}(1 + g_t); P_4 = P_0(1 + g)^4',
      solutionSteps: [
        {
          label: 'Part A (9-1): Two-Stage Dividend Rollout',
          detail: 'D_1=$1.12, D_2=$1.2544, D_3=$1.4049 (≈ $1.40). Then D_4 = 1.4049(1.05)=$1.4752, D_5 = 1.4752(1.05) = $1.5489 (≈ $1.55).',
          formulaLatex: 'D_3 = \\$1.4049, \\quad D_5 = \\$1.5489',
        },
        {
          label: 'Part B (9-11): Constant Growth Price Trajectory',
          detail: 'P_0 = 2.75 / (0.15 − 0.05) = $27.50. Then P_4 = 27.50 × (1.05)^4 = $33.43.',
          formulaLatex: 'P_0 = \\$27.50, \\quad P_4 = \\$27.50(1.05)^4 = \\$33.43',
        },
      ],
    },
    {
      id: 'stk_p5',
      title: 'Preferred Stock Required Yield Across Market Prices',
      sourceRef: 'Brigham & Houston 15e, Ch. 9 · Problems 9-6 & 9-7',
      difficulty: 'Core',
      marks: 10,
      prompt:
        'Part A (9-6): Farley Inc.’s perpetual preferred stock trades at $30 and pays $2.75 annual dividend. Find its required return.\n\nPart B (9-7): What is the nominal rate of return on a $100-par perpetual preferred stock with a 10% stated dividend ($10/yr) if its market price is (1) $61, (2) $90, or (3) $138?',
      parts: [
        { id: 'stk_p5_a', label: '9-6: Farley preferred return', unit: '%', expected: 9.17, tolerance: 0.05, decimals: 2 },
        { id: 'stk_p5_b', label: '9-7: Return if price = $61', unit: '%', expected: 16.39, tolerance: 0.05, decimals: 2 },
        { id: 'stk_p5_c', label: '9-7: Return if price = $90', unit: '%', expected: 11.11, tolerance: 0.05, decimals: 2 },
        { id: 'stk_p5_d', label: '9-7: Return if price = $138', unit: '%', expected: 7.25, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        'Preferred stock has zero growth, so r_p = D_p / V_p.',
        '9-7: Always take stated dividend % × par value ($100) = $10/share before dividing by market price.',
      ],
      manualFormula: 'r_p = D_p / V_p',
      solutionSteps: [
        {
          label: '9-6 & 9-7: Preferred Yields',
          detail: '9-6: 2.75/30 = 9.17%. 9-7: D_p = $10 → $10/$61 = 16.39%, $10/$90 = 11.11%, $10/$138 = 7.25%.',
          formulaLatex: 'r_p = \\frac{D_p}{V_p}',
        },
      ],
    },
    {
      id: 'stk_p6',
      title: 'Preferred Sensitivity & Constant-Growth Sensitivity Table',
      sourceRef: 'Brigham & Houston 15e, Ch. 9 · Problems 9-8 & 9-12(a)',
      difficulty: 'Core',
      marks: 12,
      prompt:
        'Part A (9-8): Earley Corp. perpetual preferred stock ($100 par, 8% annual dividend) yields 7% today, then rates rise pushing its yield to 9%. Find its value at 7% and 9%.\n\nPart B (9-12a): Mather Co. just paid D_0 = $1.25 with r_s = 8%. Compute P_0 if constant growth rate g equals: (1) −2%, (2) 0%, (3) 3%, and (4) 5%.',
      parts: [
        { id: 'stk_p6_a', label: '9-8a: Preferred value @ 7%', unit: '$', expected: 114.29, tolerance: 0.05, decimals: 2 },
        { id: 'stk_p6_b', label: '9-8b: Preferred value @ 9%', unit: '$', expected: 88.89, tolerance: 0.05, decimals: 2 },
        { id: 'stk_p6_c', label: '9-12a: Common P_0 at g = −2%', unit: '$', expected: 12.25, tolerance: 0.05, decimals: 2 },
        { id: 'stk_p6_d', label: '9-12a: Common P_0 at g = 0%', unit: '$', expected: 15.63, tolerance: 0.05, decimals: 2 },
        { id: 'stk_p6_e', label: '9-12a: Common P_0 at g = 3%', unit: '$', expected: 25.75, tolerance: 0.05, decimals: 2 },
        { id: 'stk_p6_f', label: '9-12a: Common P_0 at g = 5%', unit: '$', expected: 43.75, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        '9-12a: First adjust D_1 = D_0(1+g) BEFORE dividing by (r_s − g)! Watch negative g: 1.25(0.98)/(0.08 − (−0.02)) = 1.225/0.10.',
      ],
      manualFormula: 'V_p = D_p / r_p; P_0 = D_0(1+g) / (r_s − g)',
      solutionSteps: [
        {
          label: 'Part A (9-8): Interest-Rate Inverse Effect',
          detail: 'D_p = $8. At 7%: 8/0.07 = $114.29. At 9%: 8/0.09 = $88.89.',
          formulaLatex: 'V_p(7\\%) = \\$114.29 \\rightarrow V_p(9\\%) = \\$88.89',
        },
        {
          label: 'Part B (9-12a): Gordon Sensitivity Across g',
          detail: 'g=−2%: 1.225/0.10=$12.25; g=0%: 1.25/0.08=$15.63; g=3%: 1.2875/0.05=$25.75; g=5%: 1.3125/0.03=$43.75.',
          formulaLatex: 'P_0 = \\frac{1.25(1+g)}{0.08 - g}',
        },
      ],
    },
    {
      id: 'stk_p7',
      title: '3-Year Holding Period PV Split & Implied Required Return',
      sourceRef: 'Brigham & Houston 15e, Ch. 9 · Problems 9-17 & 9-3',
      difficulty: 'Exam Level',
      marks: 14,
      prompt:
        'Part A (9-17): Bahnsen Inc. has D_0 = $2.00, constant growth g = 5%, r_s = 12%, and horizon price P_3 = $34.73. Compute (1) PV of Years 1–3 dividends, (2) PV of P_3, and (3) intrinsic stock price P_0.\n\nPart B (9-3): Holtzman’s stock sells for P_0 = $38.00, just paid D_0 = $2.00, and grows at constant g = 5%. Find expected next year’s price P_1 and implied required return r_s.',
      parts: [
        { id: 'stk_p7_a', label: '9-17: PV of D_1..D_3 @ 12%', unit: '$', expected: 5.28, tolerance: 0.05, decimals: 2 },
        { id: 'stk_p7_b', label: '9-17: PV of P_3 ($34.73 @ 12%)', unit: '$', expected: 24.72, tolerance: 0.05, decimals: 2 },
        { id: 'stk_p7_c', label: '9-17: Intrinsic price P_0', unit: '$', expected: 30.00, tolerance: 0.05, decimals: 2 },
        { id: 'stk_p7_d', label: '9-3: Expected Year-1 price P_1', unit: '$', expected: 39.90, tolerance: 0.05, decimals: 2 },
        { id: 'stk_p7_e', label: '9-3: Implied required return r_s', unit: '%', expected: 10.53, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        '9-17: D_1=$2.10, D_2=$2.205, D_3=$2.31525. Notice PV(D_1..D_3) + PV(P_3) equals D_1/(0.12−0.05)!',
        '9-3: r_s = D_1/P_0 + g = (2.00 × 1.05)/38 + 0.05.',
      ],
      manualFormula: 'P_0 = Σ D_t/(1+r_s)^t + P_3/(1+r_s)^3; r_s = D_1/P_0 + g',
      solutionSteps: [
        {
          label: 'Part A (9-17): 3-Year Dividend + Horizon Split',
          detail: 'PV(Divs) = 2.10/1.12 + 2.205/1.12^2 + 2.31525/1.12^3 = 1.875 + 1.758 + 1.648 = $5.28. PV(P_3) = 34.73/1.12^3 = $24.72. Sum = $30.00.',
          formulaLatex: 'P_0 = \\$5.28 + \\$24.72 = \\$30.00',
        },
        {
          label: 'Part B (9-3): Holtzman P_1 & r_s',
          detail: 'P_1 = 38.00(1.05) = $39.90. r_s = 2.10/38 + 0.05 = 5.526% + 5% = 10.53%.',
          formulaLatex: 'r_s = \\frac{\\$2.10}{\\$38.00} + 5\\% = 10.53\\%',
        },
      ],
    },
    {
      id: 'stk_p8',
      title: '10-Year Corporate Valuation Model (FCF Bridge)',
      sourceRef: 'Brigham & Houston 15e, Ch. 9 · Problem 9-22(d)',
      difficulty: 'Challenge',
      marks: 18,
      prompt:
        'Taussig Technologies (TTC) projects 10 years of Free Cash Flows ($M): Year 1 = $5.5, Yr 2 = $12.1, Yr 3 = $23.8, Yr 4 = $44.1, Yr 5 = $69.0, Yr 6 = $88.8, Yr 7 = $107.5, Yr 8 = $128.9, Yr 9 = $147.1, Yr 10 = $161.3. After Year 10, FCF grows at a constant g = 6% forever. WACC = 9%, Debt = $1,200M, zero preferred stock, zero non-operating assets, and 20M common shares. Calculate HV_10, Total Value of Operations, and intrinsic share price P_0.',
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
          label: 'Step 1: Horizon Value & PV of Operating CFs',
          detail: 'HV_10 = 161.3(1.06)/0.03 = $5,699.27M. PV(FCF_1..10 @ 9%) = $422.00M and PV(HV_10) = 5,699.27/1.09^10 = $2,407.43M → V_op = $2,829.44M.',
          formulaLatex: 'HV_{10} = \\$5,699.27\\text{M}, \\quad V_{\\text{op}} = \\$2,829.44\\text{M}',
        },
        {
          label: 'Step 2: Equity Bridge to Per-Share Price',
          detail: 'Equity = 2,829.44 − 1,200 = $1,629.44M ÷ 20M shares = $81.47/share.',
          formulaLatex: 'P_0 = \\frac{\\$2,829.44\\text{M} - \\$1,200\\text{M}}{20\\text{M}} = \\$81.47',
        },
      ],
    },
    {
      id: 'stk_p9',
      title: 'Bon Temps Integrated Case: Zero-Growth Delay, Supernormal & Declining g',
      sourceRef: 'Brigham & Houston 15e, Ch. 9 · Integrated Case 9-23(c–i)',
      difficulty: 'Challenge',
      marks: 20,
      prompt:
        'Bon Temps Co. has beta = 1.2, r_RF = 3.0%, r_M = 8.0%, and just paid D_0 = $2.00.\nCompute (a) CAPM required return r_s (%), (b) P_0 under constant 4% growth ($), (c) P_0 if dividends grow 30% (Yr 1), 20% (Yr 2), 10% (Yr 3), then 4% forever ($), (d) Year-1 Dividend Yield (%) under part c, (e) P_0 if growth is 0% during Years 1–3 (D_1=D_2=D_3=$2.00) and resumes at 4% in Year 4 ($), (f) Year-1 Capital Gains Yield (%) under part e, and (g) P_0 if dividends decline at a constant -4% per year ($).',
      parts: [
        { id: 'stk_p9_a', label: '9-23c: Bon Temps CAPM required return r_s', unit: '%', expected: 9.00, tolerance: 0.05, decimals: 2 },
        { id: 'stk_p9_b', label: '9-23d: Constant 4% growth price P_0', unit: '$', expected: 41.60, tolerance: 0.08, decimals: 2 },
        { id: 'stk_p9_c', label: '9-23g: 3-stage [30,20,10→4%] price P_0', unit: '$', expected: 62.78, tolerance: 0.12, decimals: 2 },
        { id: 'stk_p9_d', label: '9-23g: Year-1 Dividend Yield', unit: '%', expected: 4.14, tolerance: 0.05, decimals: 2 },
        { id: 'stk_p9_e', label: '9-23h: 0% Yrs 1–3 then 4% price P_0', unit: '$', expected: 37.19, tolerance: 0.08, decimals: 2 },
        { id: 'stk_p9_f', label: '9-23h: Year-1 Capital Gains Yield', unit: '%', expected: 3.62, tolerance: 0.06, decimals: 2 },
        { id: 'stk_p9_g', label: '9-23i: Declining −4% constant growth P_0', unit: '$', expected: 14.77, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        '9-23h (classic trap!): D_1 = D_2 = D_3 = $2.00, and D_4 = $2.00(1.04) = $2.08 → P_3 = 2.08 / (0.09 − 0.04) = $41.60! Then discount D_1, D_2, (D_3 + P_3) at 9%.',
        '9-23i (negative g): D_1 = 2.00(0.96) = $1.92; denominator = 0.09 − (−0.04) = 0.13!',
      ],
      manualFormula: '9-23h: P_3 = D_3(1.04)/(r_s−0.04); 9-23i: P_0 = D_0(1−0.04)/(r_s+0.04)',
      solutionSteps: [
        {
          label: 'Parts a–d (9-23c, d, g): CAPM, Constant Growth & 3-Stage Supernormal',
          detail: 'r_s = 3% + 1.2(5%) = 9.00%. Constant 4%: 2.08/0.05 = $41.60. 3-stage: D=[2.60, 3.12, 3.432], P_3 = 3.432(1.04)/0.05 = $71.3856 → P_0 = $62.78 (DY_1 = 2.60/62.78 = 4.14%).',
          formulaLatex: 'P_{0,d} = \\$41.60, \\quad P_{0,g} = \\$62.78',
        },
        {
          label: 'Parts e–g (9-23h & i): Delayed Constant Growth & Declining Firm',
          detail: '9-23h: P_3 = 2.08/0.05 = $41.60 → P_0 = 2/1.09 + 2/1.09^2 + 43.60/1.09^3 = $37.19 (DY_1 = 2/37.19 = 5.38% → CGY_1 = 9% − 5.38% = 3.62%). 9-23i: 1.92/0.13 = $14.77.',
          formulaLatex: 'P_{0,h} = \\$37.19, \\quad CGY_{1,h} = 3.62\\%, \\quad P_{0,i} = \\$14.77',
        },
      ],
    },
    {
      id: 'stk_p10',
      title: 'Bon Temps Corporate FCF Expansion & Extended 5-Year Taussig Supernormal DDM',
      sourceRef: 'Brigham & Houston 15e, Ch. 9 · Case 9-23(j) & Problem 9-22(b)',
      difficulty: 'Challenge',
      marks: 18,
      prompt:
        'Part A (9-23j Bon Temps FCF): Bon Temps halts dividends and projects FCFs of -$5M (Yr 1), $10M (Yr 2), and $20M (Yr 3), followed by 5% constant growth. WACC = 7.0%, Nonoperating Assets = $5M, Debt + Preferred = $40M, and 10M common shares. Find (1) Horizon Value HV_3 ($M), (2) Value of Operations V_op ($M), and (3) share price P_0 ($).\nPart B (9-22b Taussig Extended): Rework Taussig (D_0 = $1.60, r_s = 10%) assuming 20% supernormal growth lasts 5 YEARS (instead of 2 yrs) before slowing to 6% forever. Compute (1) Horizon Price P_5 ($), (2) intrinsic price P_0 ($), (3) Year-1 Dividend Yield (%), and (4) Year-1 Capital Gains Yield (%).',
      parts: [
        { id: 'stk_p10_a', label: '9-23j: Bon Temps HV_3 ($M)', unit: '$M', expected: 1050.00, tolerance: 2, decimals: 2 },
        { id: 'stk_p10_b', label: '9-23j: Bon Temps Value of Operations ($M)', unit: '$M', expected: 877.50, tolerance: 2, decimals: 2 },
        { id: 'stk_p10_c', label: '9-23j: Bon Temps stock price P_0', unit: '$', expected: 84.25, tolerance: 0.25, decimals: 2 },
        { id: 'stk_p10_d', label: '9-22b: Extended 5-yr Taussig P_5', unit: '$', expected: 105.50, tolerance: 0.25, decimals: 2 },
        { id: 'stk_p10_e', label: '9-22b: Extended 5-yr Taussig P_0', unit: '$', expected: 75.98, tolerance: 0.2, decimals: 2 },
        { id: 'stk_p10_f', label: '9-22b: Year-1 Capital Gains Yield', unit: '%', expected: 7.47, tolerance: 0.08, decimals: 2 },
      ],
      hints: [
        '9-23j: HV_3 = 20(1.05)/(0.07 − 0.05) = $1,050M! Remember to ADD +$5M nonoperating assets and SUBTRACT -$40M debt before dividing by 10M shares.',
        '9-22b: D_1..D_5 = [1.9200, 2.3040, 2.7648, 3.3178, 3.9813] → P_5 = 3.9813(1.06)/(0.10 − 0.06) = $105.50.',
      ],
      manualFormula: 'V_op = Σ FCF_t/(1+WACC)^t + HV_T/(1+WACC)^T; DY_1 + CGY_1 = r_s',
      solutionSteps: [
        {
          label: 'Part A (9-23j): Bon Temps Negative-FCF Expansion Valuation',
          detail: 'HV_3 = $1,050M. V_op = −5/1.07 + 10/1.07^2 + 1,070/1.07^3 = −4.673 + 8.734 + 873.440 = $877.50M. Equity = 877.50 + 5 − 40 = $842.50M ÷ 10M = $84.25.',
          formulaLatex: 'V_{op} = \\$877.50\\text{M}, \\quad P_0 = \\$84.25',
        },
        {
          label: 'Part B (9-22b): Taussig 5-Year Supernormal Growth',
          detail: 'D_5 = 1.60(1.20)^5 = $3.9813 → P_5 = 3.9813(1.06)/0.04 = $105.50. P_0 = PV(D_1..D_5 @ 10%) + 105.50/1.10^5 = $75.98. DY_1 = 1.92/75.98 = 2.53% → CGY_1 = 10% − 2.53% = 7.47%.',
          formulaLatex: 'P_5 = \\$105.50, \\quad P_0 = \\$75.98, \\quad CGY_1 = 7.47\\%',
        },
      ],
    },
    {
      id: 'stk_p11',
      title: 'Appendix 9A: Market Equilibrium, Fed/Risk Shocks & Indifference Beta',
      sourceRef: 'Brigham & Houston 15e, App. 9A · Problems 9A-1, 9A-2 & 9A-3 (App. B Verified)',
      difficulty: 'Challenge',
      marks: 18,
      prompt:
        'Part A (9A-1): Given r_RF = 7% and r_M = 11%, Stock C (b = 0.4) sells at $25.00 with D_1 = $1.50 and g = 4%. Find (1) Stock C’s equilibrium required return r_C (%) and (2) equilibrium price P_eq ($) toward which trading drives Stock C.\nPart B (9A-2 Upton): Initially r_RF = 6%, r_M = 10%, b = 1.5, D_1 = $2.25, g = 5%. Compute P_0 ($) under (1) base case, (2) Fed cut lowers r_RF = 5% & r_M = 9%, (3) lower risk aversion drops r_M = 8% (r_RF = 5%), and (4) new management lifts g = 6%, lowers b = 1.3, and sets D_1 = $2.27 (keep r_RF = 5%, r_M = 8%).\nPart C (9A-3 Chance Chemical): Initially b = 1.2, g = 6%, r_M = 9%, r_RF = 6%, D_0 = $2.00. Expanding consumer goods drops g to 4%. What maximum new beta b* would keep P_new ≥ P_old?',
      parts: [
        { id: 'stk_p11_a', label: '9A-1: Stock C required return r_C', unit: '%', expected: 8.60, tolerance: 0.05, decimals: 2 },
        { id: 'stk_p11_b', label: '9A-1: Stock C equilibrium price P_eq', unit: '$', expected: 32.61, tolerance: 0.1, decimals: 2 },
        { id: 'stk_p11_c', label: '9A-2a: Upton initial price', unit: '$', expected: 32.14, tolerance: 0.08, decimals: 2 },
        { id: 'stk_p11_d', label: '9A-2c: Upton price after RP_M drop', unit: '$', expected: 50.00, tolerance: 0.1, decimals: 2 },
        { id: 'stk_p11_e', label: '9A-2d: Upton price after overhaul', unit: '$', expected: 78.28, tolerance: 0.15, decimals: 2 },
        { id: 'stk_p11_f', label: '9A-3b: Indifference beta b* for Chance', unit: '', expected: 0.511, tolerance: 0.02, decimals: 3 },
      ],
      hints: [
        '9A-2: Track SML step by step: (a) r=6%+1.5(4%)=12% → 2.25/0.07; (b) r=5%+1.5(4%)=11% → 2.25/0.06=$37.50; (c) r=5%+1.5(3%)=9.5% → 2.25/0.045; (d) r=5%+1.3(3%)=8.9% → 2.27/0.029.',
        '9A-3: Old P_0 = 2.00(1.06)/(0.096 − 0.06) = $58.89. Set 2.00(1.04) / (0.06 + 0.03 b* − 0.04) = 58.8889 and solve b*!',
      ],
      manualFormula: 'r_s = r_RF + (r_M − r_RF)b; P_0 = D_1 / (r_s − g)',
      solutionSteps: [
        {
          label: 'Parts A & B (9A-1 & 9A-2): Equilibrium Restoration & Multi-Shock Pricing',
          detail: '9A-1: r_C = 7+4(0.4) = 8.60%, expected return = 1.50/25 + 4% = 10% > 8.6% → price bids up to 1.50/(0.086−0.04) = $32.61. 9A-2: (a) $32.14, (b) $37.50, (c) $50.00, (d) $78.28 (App. B exact match).',
          formulaLatex: 'P_{9A\\text{-}1} = \\$32.61, \\quad P_{9A\\text{-}2} = \\$32.14 \\rightarrow \\$50.00 \\rightarrow \\$78.28',
        },
        {
          label: 'Part C (9A-3): Indifference Beta Algebraic Solve',
          detail: 'Old r_s = 6+1.2(3) = 9.6% → P_old = 2.12/0.036 = $58.8889. At b=0.9, g=4%, P_new = 2.08/0.047 = $44.26 (reject!). Indifference: 2.08/(0.02 + 0.03 b*) = 58.8889 → b* = 0.511.',
          formulaLatex: 'b^* = \\frac{(2.08 / 58.8889) - 0.02}{0.03} = 0.511',
        },
      ],
    },
    {
      id: 'stk_p12',
      title: 'Equilibrium Future Price P_3 (Justus) & WME Yield Transition + Risk Shock',
      sourceRef: 'Brigham & Houston 15e, Ch. 9 · Problems 9-13 & 9-21(c, e, f)',
      difficulty: 'Exam Level',
      marks: 15,
      prompt:
        'Part A (9-13 Justus Corp.): Justus expects D_1 = $2.25, has beta = 0.9, r_RF = 4.9%, RP_M = 5.0%, and sells at P_0 = $46.00 in equilibrium. Compute (1) CAPM required return r_s (%), (2) implied constant growth g (%), and (3) expected stock price in 3 years P_3 ($).\nPart B (9-21c/e/f WME): WME (D_0 = $1.75) grows 15%/yr for 5 yrs then 5% forever at r_s = 12% (P_0 = $39.44). Compute (1) 2019 Year-1 Dividend Yield (%) & Capital Gains Yield (%), (2) steady-state 2024 Dividend Yield (%), and (3) revised P_0 ($) if 5-yr growth slows to 12%, long-run g drops to 4%, and required return rises to r_s = 14%.',
      parts: [
        { id: 'stk_p12_a', label: '9-13: Justus CAPM required return r_s', unit: '%', expected: 9.40, tolerance: 0.05, decimals: 2 },
        { id: 'stk_p12_b', label: '9-13: Justus implied constant growth g', unit: '%', expected: 4.51, tolerance: 0.05, decimals: 2 },
        { id: 'stk_p12_c', label: '9-13: Justus expected price P_3', unit: '$', expected: 52.51, tolerance: 0.1, decimals: 2 },
        { id: 'stk_p12_d', label: '9-21c: WME 2019 (Year-1) Dividend Yield', unit: '%', expected: 5.10, tolerance: 0.06, decimals: 2 },
        { id: 'stk_p12_e', label: '9-21c: WME 2024 (Year-6) Dividend Yield', unit: '%', expected: 7.00, tolerance: 0.05, decimals: 2 },
        { id: 'stk_p12_f', label: '9-21f: Revised WME P_0 (12%/4%/14%)', unit: '$', expected: 24.96, tolerance: 0.1, decimals: 2 },
      ],
      hints: [
        '9-13: In equilibrium r_hat = r_s = 4.9% + 0.9(5%) = 9.40% → g = 9.40% − 2.25/46 = 4.5087% → P_3 = 46(1.045087)^3.',
        '9-21c: D_1 = 1.75(1.15) = $2.0125 → DY_1 = 2.0125/39.44 = 5.10%. By 2024 (constant 5% stage), CGY = g = 5% so DY = 12% − 5% = 7.00%!',
      ],
      manualFormula: 'g = r_s − D_1/P_0; P_3 = P_0(1+g)^3; Steady DY = r_s − g_L',
      solutionSteps: [
        {
          label: 'Part A (9-13): Back-Solving Equilibrium g & Projecting P_3',
          detail: 'r_s = 4.9 + 0.9(5.0) = 9.40%. g = 9.40% − 4.891% = 4.51%. P_3 = 46.00 × (1.045087)^3 = $52.51.',
          formulaLatex: 'g = 4.51\\%, \\quad \\hat{P}_3 = \\$46.00(1.0451)^3 = \\$52.51',
        },
        {
          label: 'Part B (9-21c/e/f): Yield Convergence & Sensitivity Re-Pricing',
          detail: '2019 DY = 2.0125/39.44 = 5.10% (CGY = 6.90%); 2024 DY = 12% − 5% = 7.00% (CGY = 5.00%). Under 12%/4%/14%: D_1..D_5 = [1.96, 2.1952, 2.4586, 2.7537, 3.0841], P_5 = 3.0841(1.04)/0.10 = $32.075 → P_0 = $24.96.',
          formulaLatex: 'DY_{2019} = 5.10\\% \\rightarrow DY_{2024} = 7.00\\%, \\quad P_{0,\\text{new}} = \\$24.96',
        },
      ],
    },
  ],
};
