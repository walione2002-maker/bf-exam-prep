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
  conceptSections: [
    {
      id: 'stk-c1',
      number: '01',
      title: 'Intrinsic Share Value & Constant Growth Gordon Model (D_0 vs. D_1)',
      subtitle: 'Valuing steady mature dividend-paying companies via P_0 = D_1 / (r_s - g_L).',
      intuition: [
        'What actually makes a share of common stock worth $36 or $150? Unlike a bond with a fixed maturity check, common stock can last forever and pays shareholders only one thing directly: cash dividends (or equity claims on future dividends/buybacks). Therefore, the intrinsic value of one share today equals the Present Value of all expected future dividends discounted at the equity required return r_s.',
        'When a mature firm grows earnings and dividends steadily at a constant annual growth rate g_L forever (for example, 5% a year), that infinite series collapses into Myron Gordon’s famous constant-growth formula: P_0 = D_1 / (r_s - g_L).',
        'Notice the exact mechanics: in the numerator sits NEXT year’s dividend D_1 (NOT today’s last paid dividend D_0!). And in the denominator, g_L MUST be strictly smaller than r_s—if growth were forever equal to or faster than the required return, the mathematical sum would explode to infinity, which is economically impossible over the long run.',
      ],
      formulaLatex: '\\hat{P}_0 = \\frac{D_0(1 + g_L)}{r_s - g_L} = \\frac{D_1}{r_s - g_L} \\qquad D_t = D_0(1 + g_L)^t \\qquad \\hat{P}_t = \\hat{P}_0(1 + g_L)^t',
      formulaNote: 'Valid strictly when constant growth g_L < r_s; also works at any future year t using D_{t+1}',
      symbolLegend: [
        { symbol: 'D_0', meaning: 'Most recent dividend JUST paid (already happened at t = 0)' },
        { symbol: 'D_1', meaning: 'Expected dividend NEXT year = D_0(1 + g_L)' },
        { symbol: 'r_s', meaning: 'Minimum required return on common equity (from CAPM)' },
        { symbol: 'g_L', meaning: 'Expected constant long-run dividend growth rate (< r_s)' },
      ],
      deepExplanation: [
        'Always perform the "D_0 vs. D_1 Wording Audit" before plugging numbers into Gordon’s equation: words like "just paid," "most recent dividend," "yesterday’s dividend," or "current dividend D_0" mean you MUST multiply by (1 + g_L) first! Words like "is expected to pay next year," "will pay at the end of this year," or "expected year-end dividend D_1" mean the dividend is ALREADY D_1—do NOT multiply by (1 + g_L) again!',
        'You can also invert this same formula to answer two classic exam questions: (1) Given P_0, D_1, and r_s, solve for the market’s implied growth forecast g_L = r_s - D_1 / P_0 (or with D_0, solve algebraically as in ST-1). (2) Because constant-growth D_t grows at g_L every year, stock price ITSELF grows at g_L every year: P_5 = P_0(1 + g_L)^5!',
      ],
      walkthrough: {
        title: 'Solving Implied Constant Growth Rate g_L & Future Price P_5',
        sourceRef: 'Brigham & Ehrhardt 16e · Ch 7 ST-1',
        scenario: 'Ewald Company sells for P_0 = $36, just paid D_0 = $2.40, and requires r_s = 12%. Solve for constant growth g_L and projected share price 5 years from today (P_5).',
        steps: [
          {
            label: 'Step 1: Substitute Knowns Into P_0 = D_0(1 + g_L) / (r_s - g_L)',
            detail: 'Multiply both sides by (0.12 - g_L) and collect g_L terms.',
            formulaLatex: '36 = \\frac{2.40(1 + g_L)}{0.12 - g_L} \\implies 4.32 - 36g_L = 2.40 + 2.40g_L \\implies 38.40g_L = 1.92 \\implies g_L = 5.00\\%',
          },
          {
            label: 'Step 2: Project Year-5 Share Price P_5',
            detail: 'Constant-growth share prices appreciate at exactly g_L = 5% per year.',
            formulaLatex: '\\hat{P}_5 = \\$36(1.05)^5 = \\$45.95',
          },
        ],
        finalAnswer: 'g_L = 5.00% · P_5 = $45.95',
      },
      commonMistake: {
        trap: 'Using D_0 in the numerator instead of D_1 = D_0(1 + g_L)',
        whyWrong: 'Intrinsic value today depends ONLY on FUTURE dividends received by the new buyer starting with D_1, not the historical dividend already paid yesterday!',
        howToAvoid: 'Circle "just paid" (multiply by 1+g) vs. "next year" (use directly) every single time you start a stock question.',
      },
      practice: {
        mcq: {
          id: 'stk_c1_mcq',
          question: 'Suppose Investor A plans to hold General Electric stock for 2 years before selling, while Investor B plans to hold it for 10 years, and both agree on D_1, g, and r_s (Question 7-2). Who will pay more today?',
          options: [
            'Investor B will pay more because she receives 10 years of dividends instead of 2',
            'Both pay the EXACT same price today because the selling price in Year 2 equals the PV of all dividends from Year 3 onward',
            'Investor A pays more because she faces less long-term inflation risk',
            'Investor A pays less because capital gains are taxed differently than dividends',
          ],
          correctIndex: 1,
          explanation: 'Stock value NEVER depends on holding period! When Investor A sells at Year 2, the next buyer pays P_2—the exact PV of dividends from Year 3 to infinity—discounting back to the same P_0!',
        },
        numerical: {
          id: 'stk_c1_num',
          title: 'Problems 7-7 & 7-15 · Constant Growth Price & Implied Growth',
          sourceRef: '16e Problems 7-7 & 7-15',
          difficulty: 'Core',
          marks: 6,
          prompt: 'Part A (7-7): Boehm Inc. is expected to pay a year-end dividend of D_1 = $1.50, growing constantly at 6% per year, with required return r_s = 13%. Find P_0 ($).\nPart B (7-15): Muller Services trades at P_0 = $80, is expected to pay D_1 = $4.00 next year, and requires r_s = 14%. What constant growth rate g_L (%) is priced in?',
          parts: [
            { id: 'boehm', label: 'A. Boehm intrinsic stock price P_0 ($)', unit: '$', expected: 21.43, tolerance: 0.1, decimals: 2 },
            { id: 'muller', label: 'B. Muller implied growth rate g_L (%)', unit: '%', expected: 9.0, tolerance: 0.05, decimals: 2 },
          ],
          hints: [
            'Part A: D_1 is ALREADY $1.50! Simply compute 1.50 / (0.13 - 0.06).',
            'Part B: Rearrange P_0 = D_1 / (r_s - g_L) to g_L = r_s - D_1 / P_0.',
          ],
          solutionSteps: [
            {
              label: 'Part A: Boehm Constant Growth Valuation',
              detail: 'Divide D_1 = $1.50 by (13% - 6%) = 7%.',
              formulaLatex: '\\hat{P}_0 = \\frac{\\$1.50}{0.13 - 0.06} = \\$21.43',
            },
            {
              label: 'Part B: Muller Implied Constant Growth Rate',
              detail: 'Dividend yield is 4/80 = 5%; subtract from 14% total required return.',
              formulaLatex: 'g_L = 0.14 - \\frac{\\$4}{\\$80} = 0.14 - 0.05 = 9.00\\%',
            },
          ],
        },
      },
    },
    {
      id: 'stk-c2',
      number: '02',
      title: 'Dividend Yield, Capital Gains Yield & Total Expected Return',
      subtitle: 'Breaking any stock’s expected return into cash yield + price appreciation—both in constant and supernormal stages.',
      intuition: [
        'Suppose you buy a share today for $21.40, collect a $1.07 cash dividend next year, and watch the share price rise 7% to $22.90. Where did your profit come from? Two pieces: $1.07 / $21.40 = 5.0% cash income (Dividend Yield) plus ($22.90 - $21.40) / $21.40 = 7.0% price appreciation (Capital Gains Yield), summing to a 12.0% Expected Total Return!',
        'Wait—here is a huge insight that surprises many students: in a constant-growth stock, Dividend Yield stays fixed at D_1/P_0 year after year AND Capital Gains Yield stays fixed at g_L year after year. Even if g_L = 0% (a no-growth utility), total return = Dividend Yield + 0%.',
        'Now contrast that with a young high-growth company during its supernormal expansion years (e.g., growing 30%/yr before slowing to 7%). During Year 1, Dividend Yield is relatively LOW, so Capital Gains Yield is HIGHER than 7%—yet their sum STILL equals exact r_s in every single year! Once the firm reaches its horizon date T, Dividend Yield stabilizes upward and Capital Gains Yield locks permanently at g_L.',
      ],
      formulaLatex: '\\hat{r}_s = \\underbrace{\\frac{D_1}{P_0}}_{\\text{Dividend Yield}} + \\underbrace{\\frac{\\hat{P}_1 - P_0}{P_0}}_{\\text{Capital Gains Yield}} \\qquad \\text{Constant Growth: } \\hat{r}_s = \\frac{D_1}{P_0} + g_L',
      formulaNote: 'Under market equilibrium, Expected Total Return r_hat_s MUST equal Required Return r_s every year!',
      symbolLegend: [
        { symbol: 'D_{t+1} / P_t', meaning: 'Expected Dividend Yield earned during year t+1' },
        { symbol: '(P_{t+1} - P_t) / P_t', meaning: 'Expected Capital Gains Yield (equals g_L ONLY under constant growth)' },
        { symbol: 'r_hat_s', meaning: 'Expected Total Rate of Return (= r_s in equilibrium)' },
      ],
      deepExplanation: [
        'Notice that Capital Gains Yield is computed with (P_{t+1} - P_t) / P_t—NOT by guessing the short-term dividend growth rate! For example, if Conroy Consulting grows dividends at 30% in Year 1 before normalizing to 7%, its Year 1 Capital Gains Yield is 7.85% (NOT 30% and NOT 7%), while Year 1 Dividend Yield is 4.15% (sum = 4.15% + 7.85% = 12.00% = r_s)!',
        'A reliable sanity check on multi-stage yield problems: Dividend Yield + Capital Gains Yield MUST equal r_s in Year 1, Year 2, Year 3, and every single year forever! If you ever add DY + CGY and don’t get r_s, check your intermediate P_t calculation.',
      ],
      walkthrough: {
        title: 'Solving Constant Growth Rate, Expected Future Price & Total Return',
        sourceRef: 'Brigham & Ehrhardt 16e · Prob 7-16',
        scenario: 'Crisp Cookware expects D_1 = $3.00 at year-end, sells for P_0 = $40.00, has beta = 0.80, r_RF = 5.2%, and RP_M = 6.0%. In equilibrium, find r_s, implied g_L, and projected P_3.',
        steps: [
          {
            label: 'Step 1: Find Required Return via CAPM (In Equilibrium r_s = r_hat_s)',
            detail: 'Apply SML with RP_M = 6.0%.',
            formulaLatex: 'r_s = 5.2\\% + 0.80(6.0\\%) = 10.00\\%',
          },
          {
            label: 'Step 2: Decompose Return Into Dividend Yield & Capital Gains Yield g_L',
            detail: 'Dividend Yield = 3.00 / 40.00 = 7.50%, leaving Capital Gains Yield g_L = 10.00% - 7.50% = 2.50%.',
            formulaLatex: 'g_L = 10.00\\% - 7.50\\% = 2.50\\%',
          },
          {
            label: 'Step 3: Compound P_0 at 2.5% for 3 Years',
            detail: 'In constant growth, price compounds at g_L = 2.50% annually.',
            formulaLatex: '\\hat{P}_3 = \\$40.00(1.025)^3 = \\$43.08',
          },
        ],
        finalAnswer: 'r_s = 10.0% · g_L = 2.5% · P_3 = $43.08',
      },
      commonMistake: {
        trap: 'Assuming Capital Gains Yield equals supernormal dividend growth g_1 during nonconstant growth',
        whyWrong: 'During supernormal growth, market price ALREADY anticipates future slowing down, so stock price does NOT rise by 30%/yr just because Year 1 dividend rose 30%.',
        howToAvoid: 'During nonconstant growth, compute CGY strictly from (P_{t+1} - P_t)/P_t, OR subtract Div Yield from total required return r_s.',
      },
      practice: {
        mcq: {
          id: 'stk_c2_mcq',
          question: 'For a stock currently experiencing temporary 30% supernormal dividend growth (before slowing to 7% at Year 3) with required return r_s = 12%, what equals 12% in Year 1?',
          options: [
            'The Year 1 Capital Gains Yield alone equals 12%',
            'The Year 1 Dividend Yield (4.15%) PLUS the Year 1 Capital Gains Yield (7.85%) equals 12.00%',
            'Only the post-horizon Year 3 returns sum to 12%',
            'The Year 1 total return is 30% + 4.15% = 34.15%',
          ],
          correctIndex: 1,
          explanation: 'By fundamental equilibrium pricing, the expected total return D_{t+1}/P_t + (P_{t+1}-P_t)/P_t ALWAYS equals r_s in EVERY single year—both during and after supernormal growth!',
        },
        numerical: {
          id: 'stk_c2_num',
          title: 'Problem 7-21 · Ludwig Corporation Return Decomposition',
          sourceRef: '16e Problem 7-21',
          difficulty: 'Core',
          marks: 6,
          prompt: 'You buy Ludwig Corp. stock for P_0 = $21.40. It is expected to pay dividends D_1 = $1.07, D_2 = $1.1449, and D_3 = $1.2250, growing constantly forever at that rate.\nCompute (a) the constant dividend growth rate g_L (%), (b) the expected Year 1 dividend yield (%), and (c) the expected total rate of return (%).',
          parts: [
            { id: 'g', label: 'a. Constant dividend growth rate (%)', unit: '%', expected: 7.0, tolerance: 0.05, decimals: 2 },
            { id: 'dy', label: 'b. Expected Year 1 dividend yield (%)', unit: '%', expected: 5.0, tolerance: 0.05, decimals: 2 },
            { id: 'tot', label: 'c. Total expected return (%)', unit: '%', expected: 12.0, tolerance: 0.05, decimals: 2 },
          ],
          hints: [
            'Growth g = (D_2 / D_1) - 1 = (1.1449 / 1.07) - 1.',
            'Year 1 Dividend Yield = D_1 / P_0 = 1.07 / 21.40.',
          ],
          solutionSteps: [
            {
              label: 'a. Constant Growth Rate g_L',
              detail: 'Compare D_2 to D_1: 1.1449 / 1.07 = 1.07 → g = 7.00%.',
              formulaLatex: 'g_L = \\frac{1.1449}{1.07} - 1 = 7.00\\%',
            },
            {
              label: 'b & c. Dividend Yield & Total Return',
              detail: 'DY_1 = 1.07 / 21.40 = 5.00%. Total return = 5.00% + 7.00% = 12.00%.',
              formulaLatex: '\\text{DY}_1 = 5.00\\%, \\quad \\hat{r}_s = 5.00\\% + 7.00\\% = 12.00\\%',
            },
          ],
        },
      },
    },
    {
      id: 'stk-c3',
      number: '03',
      title: 'Multistage (Supernormal & Delayed) Dividend Valuation',
      subtitle: 'Pricing growth companies by discounting explicit dividends plus Terminal Horizon Value P_T.',
      intuition: [
        'Fast-growing startups or cyclical innovators cannot sustain 25% or 50% dividend growth forever—eventually competitors enter, markets saturate, and growth slows to a stable long-run rate g_L (say 5%–7%) around some Horizon Date T. Before T, growth is irregular or supernormal; AFTER T, Gordon’s Constant Growth formula kicks in cleanly!',
        'Imagine standing on a timeline at Year T (say Year 3): looking forward from Year 3 onward, dividends finally grow constantly forever at g_L. That means the value of all dividends from Year T+1 to infinity collapses into a single lump sum right at Year T—called the Horizon Price P_T = D_{T+1} / (r_s - g_L) = D_T(1 + g_L) / (r_s - g_L)!',
        'Once you have the explicit dividends D_1, ..., D_T AND that horizon lump sum P_T sitting at Year T, finding P_0 today is just ordinary Year-by-Year PV discounting: PV(D_1) + ... + PV(D_T + P_T) at rate r_s! This exact two-piece technique ALSO handles Delayed-Dividend startups paying $0 for the first several years.',
      ],
      formulaLatex: '\\hat{P}_T = \\frac{D_{T+1}}{r_s - g_L} = \\frac{D_T(1 + g_L)}{r_s - g_L} \\qquad \\hat{P}_0 = \\sum_{t=1}^T \\frac{D_t}{(1+r_s)^t} + \\frac{\\hat{P}_T}{(1+r_s)^T}',
      formulaNote: 'Always place Horizon Price P_T at date T (alongside D_T) and discount it by (1 + r_s)^T, NEVER (T + 1)!',
      symbolLegend: [
        { symbol: 'T', meaning: 'Horizon Date: final year of explicit nonconstant dividends before g_L begins' },
        { symbol: 'D_{T+1}', meaning: 'First constant-growth dividend = D_T(1 + g_L)' },
        { symbol: 'P_T', meaning: 'Horizon (terminal) price sitting at t = T representing Years T+1..∞' },
      ],
      deepExplanation: [
        'Follow this bulletproof 4-step checklist on every multistage stock problem: (1) Find r_s first via CAPM if beta, r_RF, and RP_M are given (as in Problem 7-9 or 7-18). (2) Project D_1, D_2, ..., D_T explicitly up to the final nonconstant year T—plus D_{T+1} = D_T(1 + g_L).',
        '(3) Compute P_T = D_{T+1} / (r_s - g_L). Notice why using D_{T+1} produces P_T at date T (NOT T+1): the Gordon formula always lands 1 period BEFORE its numerator dividend! (4) Discount D_1..D_T AND P_T back to t = 0, remembering that Year T’s total cash flow is (D_T + P_T) discounted by (1 + r_s)^T.',
        'Need expected price P_1 or P_2 in the middle of supernormal growth? Just take the Present Value at date t of all remaining future cash flows from t+1 onward—for example P_1 = (D_2 + P_2)/(1 + r_s) if T = 2.',
      ],
      walkthrough: {
        title: 'Zero Early Dividends Then 50%/25% Surge (Ch 7 Problem 7-18 Style)',
        sourceRef: 'Brigham & Ehrhardt 16e · Prob 7-18',
        scenario: 'C&J Corp.’s industry averages 7% dividend yield + 6% constant growth (so r_s = 13%). C&J has equal risk and just paid D_0 = $1.00. Dividends grow 50% in Year 1, 25% in Year 2, and 6% constantly thereafter. Find P_0.',
        steps: [
          {
            label: 'Step 1: Project Explicit Dividends D_1, D_2 & D_3',
            detail: 'D_1 = 1.00(1.50) = $1.50; D_2 = 1.50(1.25) = $1.875; D_3 = 1.875(1.06) = $1.9875.',
            formulaLatex: 'D_1 = \\$1.50, \\quad D_2 = \\$1.875, \\quad D_3 = \\$1.9875',
          },
          {
            label: 'Step 2: Compute Horizon Price P_2 at Year 2 (r_s = 13%, g_L = 6%)',
            detail: 'Divide D_3 = $1.9875 by (0.13 - 0.06) = 0.07.',
            formulaLatex: '\\hat{P}_2 = \\frac{\\$1.9875}{0.13 - 0.06} = \\$28.3929',
          },
          {
            label: 'Step 3: Discount D_1 and (D_2 + P_2) at 13%',
            detail: 'PV(D_1) = 1.50/1.13 = $1.3274; PV(D_2 + P_2) = (1.875 + 28.3929) / 1.13^2 = $23.7042.',
            formulaLatex: '\\hat{P}_0 = \\$1.3274 + \\$23.7042 = \\$25.03',
          },
        ],
        finalAnswer: 'r_s = 13% · P_0 = $25.03',
        calculatorKeystrokes: 'P_0 = 1.50/1.13 + (1.875 + 28.3929)/1.13^2 = $25.03',
      },
      commonMistake: {
        trap: 'Discounting P_T back by (1 + r_s)^{T+1} because you used D_{T+1} to compute it',
        whyWrong: 'Using D_{T+1} in the numerator ALREADY shifts the infinite stream to Year T—discounting by T+1 shrinks the entire terminal value by an extra year of interest (~12–15%)!',
        howToAvoid: 'On your timeline, ALWAYS write (D_T + P_T) stacked in the SAME Year T column, never in column T+1!',
      },
      practice: {
        mcq: {
          id: 'stk_c3_mcq',
          question: 'When valuing a nonconstant dividend stock whose growth stabilizes at g_L starting after Year 3 (so D_4 = D_3(1 + g_L)), which discount factor applies to the Horizon Price P_3 = D_4 / (r_s - g_L)?',
          options: [
            'Discount P_3 by (1 + r_s)^4 since it uses D_4',
            'Discount P_3 by (1 + r_s)^3 because D_4 / (r_s - g_L) lands at t = 3',
            'Discount P_3 at WACC instead of r_s',
            'Do not discount P_3 at all—add it directly to D_3',
          ],
          correctIndex: 1,
          explanation: 'The constant-growth formula D_4/(r_s - g_L) values the stream ONE period before D_4—meaning at t = 3. So both D_3 and P_3 are discounted by (1 + r_s)^3!',
        },
        numerical: {
          id: 'stk_c3_num',
          title: 'Problem 7-9 · CAPM + Supernormal Dividend Valuation',
          sourceRef: '16e Problem 7-9',
          difficulty: 'Exam Level',
          marks: 10,
          prompt: 'A firm currently pays D_0 = $2.00 per share. Dividends are projected to grow 20% per year for the next 2 years (g_1 = g_2 = 20%) and then 7% constantly thereafter. The stock has beta = 1.2, r_RF = 7.5%, and RP_M = 4.0%.\nFind (a) CAPM required equity return r_s (%), (b) Horizon Price P_2 at Year 2 ($), and (c) Intrinsic Stock Price P_0 today ($) keeping full decimal precision.',
          parts: [
            { id: 'rs', label: 'a. CAPM required return r_s (%)', unit: '%', expected: 12.3, tolerance: 0.05, decimals: 2 },
            { id: 'p2', label: 'b. Horizon price P_2 at Year 2 ($)', unit: '$', expected: 58.14, tolerance: 0.2, decimals: 2 },
            { id: 'p0', label: 'c. Intrinsic price today P_0 ($)', unit: '$', expected: 50.53, tolerance: 0.15, decimals: 2 },
          ],
          hints: [
            'r_s = 7.5% + 1.2(4.0%) = 12.3%.',
            'D_1 = 2.00(1.2) = $2.40; D_2 = 2.40(1.2) = $2.88; D_3 = 2.88(1.07) = $3.0816.',
          ],
          calculatorKeystrokes: 'P_0 = 2.40/1.123 + (2.88 + 58.1434)/1.123^2 = $50.53',
          solutionSteps: [
            {
              label: 'a. Required Return & Explicit Dividends',
              detail: 'r_s = 7.5% + 1.2(4.0%) = 12.30%. D_1 = $2.40, D_2 = $2.88, D_3 = 2.88(1.07) = $3.0816.',
              formulaLatex: 'r_s = 12.30\\%, \\quad D_1 = \\$2.40, \\quad D_2 = \\$2.88',
            },
            {
              label: 'b & c. Horizon Price P_2 & Today’s Price P_0',
              detail: 'P_2 = 3.0816 / (0.123 - 0.07) = $58.1434 (App B notes $50.53 full precision, $50.50 if D_3 rounded to $3.08).',
              formulaLatex: '\\hat{P}_2 = \\$58.14, \\quad \\hat{P}_0 = \\frac{2.40}{1.123} + \\frac{2.88 + 58.1434}{1.123^2} = \\$50.53',
            },
          ],
        },
      },
    },
    {
      id: 'stk-c4',
      number: '04',
      title: 'Preferred Stock Valuation (Perpetual & Finite Maturity)',
      subtitle: 'Hybrid fixed-dividend shares priced as perpetuities—or bonds when a maturity/call date exists.',
      intuition: [
        'Preferred stock is the financial "hybrid" sitting right between corporate bonds and common equity: like bonds, it pays a fixed stated dividend (usually expressed as a percentage of par value—for example, 7% on $50 par = $3.50/year) and ranks ahead of common stockholders if the company shuts down; like common stock, it usually has no maturity date, and skipping a dividend does not force immediate bankruptcy.',
        'Because a perpetual preferred stock pays the exact same fixed dividend D_ps every single period forever (growth g = 0%), its price is identical to a TVM perpetuity: V_ps = D_ps / r_ps! Turning that around, if you observe a preferred share trading in the market at V_ps, its required yield is simply D_ps / V_ps.',
        'Occasionally, a problem mentions preferred stock with a finite stated maturity (say 50 years, returning its $100 par at Year 50) or paying quarterly dividends. For finite maturity, sum the annuity PV plus par PV manually: V_ps = D_ps · [1 − (1 + r_ps)^(-N)] / r_ps + Par / (1 + r_ps)^N; for quarterly dividends, remember to compute EAR = (1 + I_NOM/4)^4 − 1 when comparing against annual bonds!',
      ],
      formulaLatex: 'V_{ps} = \\frac{D_{ps}}{r_{ps}} \\qquad \\hat{r}_{ps} = \\frac{D_{ps}}{V_{ps}} \\qquad D_{ps} = \\text{Stated Dividend \\%} \\times \\text{Par Value}',
      formulaNote: 'Most textbook preferred stocks are perpetual (g = 0), unless a maturity year N is explicitly given',
      symbolLegend: [
        { symbol: 'D_ps', meaning: 'Fixed annual preferred dividend per share ($)' },
        { symbol: 'V_ps', meaning: 'Intrinsic value / market price of preferred stock' },
        { symbol: 'r_ps', meaning: 'Required/expected yield on preferred stock' },
      ],
        deepExplanation: [
        'Notice the interest-rate math quirk from Chapter 7: even though preferred stock is slightly riskier to individual investors than the same company’s bonds, preferred stock yields observed in the market are sometimes LOWER than bond yields! Why? Look back at Ch 2 TCJA rules: corporations owning another company’s preferred stock exclude 50% of those dividends from taxes (paying 10.5% effective tax instead of 21% on bond interest)—driving corporate demand up and preferred yields down!',
        'Also if preferred stock occasionally states a finite maturity (say 50 years returning $100 par at Year 50), value it by manual bond pricing formula: PV = D_ps × PVIFA(r_ps, N) + Par / (1 + r_ps)^N! Watch par value wording carefully: stated dividend percentages ALWAYS apply to PAR VALUE (e.g., 7% of $50 par = $3.50 dividend), NEVER to market price!',
      ],
      walkthrough: {
        title: 'Valuing Finite-Maturity Preferred & Checking Quarterly Preferred EAR',
        sourceRef: 'Brigham & Ehrhardt 16e · Sec 7-9 (p. 331)',
        scenario: 'MicroDrive has perpetual preferred stock paying $8/yr at 8% yield ($100). If instead MicroDrive issued 50-year maturity preferred ($8 annual dividend, $100 par) at a 6% required return, what would its price V_ps be? Also compute its EAR if the $8 is paid $2 quarterly (nominal 8%).',
        steps: [
          {
            label: 'Step 1: 50-Year Finite Preferred Value',
            detail: 'Discount 50 annual $8 coupons plus $100 redemption at 6%: PVA factor = 15.76186, PV factor = 0.054288.',
            formulaLatex: 'V_{ps} = \\$8(15.76186) + \\$100(0.054288) = \\$126.09 + \\$5.43 = \\$131.52',
          },
          {
            label: 'Step 2: Quarterly Dividend Effective Yield',
            detail: '$2 per quarter on $100 = 2% per quarter (8% nominal).',
            formulaLatex: 'EAR_{ps} = (1.02)^4 - 1 = 8.24\\%',
          },
        ],
        finalAnswer: '50-yr V_ps = $131.52 · Quarterly Preferred EAR = 8.24%',
        calculatorKeystrokes: 'V_ps = 8 × [(1 - 1.06^-50)/0.06] + 100 / 1.06^50 = $131.52',
      },
      commonMistake: {
        trap: 'Multiplying the stated dividend % by CURRENT MARKET PRICE instead of PAR VALUE',
        whyWrong: 'A "7%, $50 par" preferred stock pays $3.50/share regardless of whether it trades at $30 or $70.',
        howToAvoid: 'Lock in the dollar dividend D_ps = Par × Rate% on line 1 before touching any market price or yield.',
      },
      practice: {
        mcq: {
          id: 'stk_c4_mcq',
          question: 'Which statement explains why perpetual preferred stock trades using V_ps = D_ps / r_ps AND why corporate investors often hold it despite lower pre-tax yields than bonds?',
          options: [
            'Preferred dividends grow at constant rate g_L while bond coupons do not',
            'Preferred stock has a zero-growth perpetual dividend (g = 0), and corporate investors enjoy a 50% intercorporate dividend tax exclusion',
            'Preferred stock can be deducted by the issuing firm just like bond interest',
            'Preferred stock has a shorter maturity than commercial paper',
          ],
          correctIndex: 1,
          explanation: 'With constant fixed dividends forever (g = 0), Gordon simplifies to D_ps / r_ps. And corporate buyers pay only 10.5% effective federal tax on preferred dividends (vs 21% on bond interest), boosting demand.',
        },
        numerical: {
          id: 'stk_c4_num',
          title: 'Problem 7-17 · Preferred Stock Required Returns Across Prices',
          sourceRef: '16e Problem 7-17',
          difficulty: 'Core',
          marks: 6,
          prompt: 'A perpetual preferred stock has a $50 par value and a stated annual dividend of 7% of par. What is its required rate of return (%) if it currently sells for (a) $30, (b) $40, and (c) $70?',
          parts: [
            { id: 'y30', label: 'a. Required return at $30 price (%)', unit: '%', expected: 11.67, tolerance: 0.05, decimals: 2 },
            { id: 'y40', label: 'b. Required return at $40 price (%)', unit: '%', expected: 8.75, tolerance: 0.05, decimals: 2 },
            { id: 'y70', label: 'c. Required return at $70 price (%)', unit: '%', expected: 5.0, tolerance: 0.05, decimals: 2 },
          ],
          hints: [
            'Annual dividend is FIXED at 7% × $50 par = $3.50/share across all three market prices!',
            'Divide $3.50 by each market price ($30, $40, $70).',
          ],
          solutionSteps: [
            {
              label: 'Compute Fixed Annual Dividend',
              detail: 'D_ps = 0.07 × $50 par = $3.50/share.',
              formulaLatex: 'D_{ps} = \\$3.50',
            },
            {
              label: 'Solve Required Yield r_ps = D_ps / V_ps',
              detail: 'Higher market price lowers required percentage yield inversely.',
              formulaLatex: 'r_{30} = \\frac{3.50}{30} = 11.67\\%, \\quad r_{40} = \\frac{3.50}{40} = 8.75\\%, \\quad r_{70} = \\frac{3.50}{70} = 5.00\\%',
            },
          ],
        },
      },
    },
    {
      id: 'stk-c5',
      number: '05',
      title: 'Corporate Free Cash Flow (FCF) Valuation & Value Drivers',
      subtitle: 'How analysts price an ENTIRE business (especially zero-dividend firms) via FCF discounted at WACC.',
      intuition: [
        'What if a thriving company like Amazon, Alphabet during expansion, or MicroDrive pays $0 dividends—or plans erratic dividends? The Dividend Discount Model gets stuck immediately. Fortunately, we can value the WHOLE company by discounting Free Cash Flow (the cash generated by operations after reinvesting in working capital and fixed assets) at the firm’s blended WACC.',
        'Keep the ownership "pie" crystal clear: Free Cash Flow belongs to EVERY investor in the firm combined—bondholders, preferred stockholders, AND common stockholders. So discounting FCFs at WACC produces the Value of Operations V_op (the core factory/business value), NOT equity value alone!',
        'To get from V_op down to intrinsic common share price P_0, walk a strict 4-step bridge: (1) Value of Operations V_op + (2) Nonoperating Assets (like spare Short-Term Investments/T-bills) = Total Firm Value. (3) Subtract Total Debt and Preferred Stock = Common Equity Value. (4) Divide by Shares Outstanding = Intrinsic Stock Price P_0!',
      ],
      formulaLatex: 'V_{op} = \\sum_{t=1}^T \\frac{FCF_t}{(1+\\text{WACC})^t} + \\frac{HV_T}{(1+\\text{WACC})^T} \\qquad HV_T = \\frac{FCF_T(1+g_L)}{\\text{WACC} - g_L} \\qquad \\hat{P}_0 = \\frac{V_{op} + \\text{NonOp} - \\text{Debt} - \\text{Pref}}{n_{\\text{shares}}}',
      formulaNote: 'Discount FCF at WACC (never r_s!), then add nonoperating assets and subtract Debt & Preferred before dividing by shares',
      symbolLegend: [
        { symbol: 'V_op', meaning: 'Present Value of all future Free Cash Flows from business operations' },
        { symbol: 'HV_T', meaning: 'Horizon Value of operations at Year T (exact FCF analog of P_T)' },
        { symbol: 'NonOp', meaning: 'Marketable securities / short-term investments not used in operations' },
        { symbol: 'Value Drivers', meaning: 'Sales growth g, OP = NOPAT/Sales, Capital Req CR = OpCap/Sales, and WACC' },
      ],
      deepExplanation: [
        'Notice that if FCF grows constantly at g_L right from today (t = 0) with NO nonconstant years, V_op simplifies to V_op = FCF_0(1 + g_L) / (WACC - g_L) = FCF_1 / (WACC - g_L)—identical in form to Gordon’s constant-growth model, just swapping D for FCF and r_s for WACC!',
        'What drives a firm’s intrinsic value higher under Value-Based Management (Section 7-6)? Four fundamental Value Drivers determine FCF and V_op: (1) Higher Operating Profitability OP = NOPAT/Sales, (2) Lower Capital Requirement CR = OpCap/Sales, (3) Lower WACC, and (4) Higher revenue growth g — PROVIDED ROIC = OP/CR exceeds WACC! Beware: if ROIC < WACC, growing sales faster actually DESTROYS shareholder value because every new dollar of capital costs more than it earns!',
      ],
      walkthrough: {
        title: 'Blunderbluss Entity Bridge & Constant FCF Operations Value',
        sourceRef: 'Brigham & Ehrhardt 16e · Prob 7-2 & 7-5',
        scenario: 'EMC Corp. has current FCF_0 = $400,000 growing constantly at g = 5% with WACC = 12%—find V_op. Separately, Blunderbluss Mfg. has V_op = $800M, Short-Term Investments = $70M, Total Debt = $200M, Preferred Stock = $50M, and 10M common shares—find P_0.',
        steps: [
          {
            label: 'Step 1: Constant FCF Value of Operations (EMC Corp.)',
            detail: 'Grow FCF_0 by (1 + 0.05) = $420,000 in the numerator, then divide by (0.12 - 0.05) = 0.07.',
            formulaLatex: 'V_{op} = \\frac{\\$400,000(1.05)}{0.12 - 0.05} = \\frac{\\$420,000}{0.07} = \\$6,000,000\\; (\\$6.00\\text{M})',
          },
          {
            label: 'Step 2: Bridge Entity Value to Per-Share Price (Blunderbluss)',
            detail: 'Add $70M nonoperating ST investments to $800M V_op (= $870M total value), subtract $200M debt and $50M preferred (= $620M common equity), divide by 10M shares.',
            formulaLatex: '\\hat{P}_0 = \\frac{\\$800 + \\$70 - \\$200 - \\$50}{10\\text{M}} = \\frac{\\$620\\text{M}}{10\\text{M}} = \\$62.00',
          },
        ],
        finalAnswer: 'EMC V_op = $6.00M · Blunderbluss Share Price = $62.00',
      },
      commonMistake: {
        trap: 'Forgetting Short-Term Investments (or subtracting Debt from Equity twice) when converting V_op to Share Price',
        whyWrong: 'Free Cash Flow measures ONLY operating business cash flows—it ignores existing cash/T-bills sitting outside operations, yet belongs to all investors including bondholders.',
        howToAvoid: 'Memorize the vertical ladder: V_op + ST Investments = Total Firm Value; minus Debt & Preferred = Equity Value; divided by Shares = P_0.',
      },
      practice: {
        mcq: {
          id: 'stk_c5_mcq',
          question: 'Under Value-Based Management (Section 7-6), when does accelerating a company’s sales growth rate (g) INCREASE its Value of Operations (V_op)?',
          options: [
            'Always—higher sales growth always produces higher V_op and higher stock price',
            'Only when Return on Invested Capital exceeds WACC (ROIC > WACC)',
            'Only when the firm stops paying dividends completely',
            'Only when Operating Profitability (OP) is less than Capital Requirement (CR)',
          ],
          correctIndex: 1,
          explanation: 'Growth requires investing new operating capital. If ROIC = NOPAT/OpCap is LESS than WACC, each new dollar invested returns less than investors demand, so faster growth destroys value!',
        },
        numerical: {
          id: 'stk_c5_num',
          title: 'Chapter 7 Self-Test ST-3 · Watkins Inc. Full FCF Entity Valuation',
          sourceRef: '16e Ch 7 ST-3',
          difficulty: 'Exam Level',
          marks: 8,
          prompt: 'Watkins Inc. pays no dividends. Its current free cash flow is FCF_0 = $100,000, expected to grow constantly at 7% per year forever, with WACC = 11%. Watkins holds $325,000 in nonoperating marketable securities, $1,000,000 in long-term debt, $0 preferred stock, and 50,000 common shares.\nCompute (a) Value of Operations V_op ($), (b) Total Intrinsic Value ($), (c) Intrinsic Common Equity Value ($), and (d) Intrinsic Stock Price per Share ($).',
          parts: [
            { id: 'vop', label: 'a. Value of operations V_op ($)', unit: '$', expected: 2675000, tolerance: 500, decimals: 0 },
            { id: 'tot', label: 'b. Total intrinsic firm value ($)', unit: '$', expected: 3000000, tolerance: 500, decimals: 0 },
            { id: 'eq', label: 'c. Intrinsic value of common equity ($)', unit: '$', expected: 2000000, tolerance: 500, decimals: 0 },
            { id: 'p0', label: 'd. Intrinsic price per share ($)', unit: '$', expected: 40.0, tolerance: 0.1, decimals: 2 },
          ],
          hints: [
            'Remember FCF_1 = FCF_0(1.07) = $107,000; divide by (11% - 7%) = 4%.',
            'Total Value = V_op + $325,000 Marketable Securities; then subtract $1,000,000 Debt.',
          ],
          solutionSteps: [
            {
              label: 'a. Constant-Growth Value of Operations',
              detail: 'Capitalize FCF_1 = $107,000 at (WACC - g) = 0.04.',
              formulaLatex: 'V_{op} = \\frac{\\$100,000(1.07)}{0.11 - 0.07} = \\frac{\\$107,000}{0.04} = \\$2,675,000',
            },
            {
              label: 'b, c & d. Nonoperating Assets, Debt Bridge & Per-Share Price',
              detail: 'Total = $2,675,000 + $325,000 = $3,000,000. Equity = $3,000,000 - $1,000,000 = $2,000,000.',
              formulaLatex: '\\hat{P}_0 = \\frac{\\$2,000,000}{50,000\\text{ shares}} = \\$40.00',
            },
          ],
        },
      },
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
        'In Year T’s total cash flow numerator: CF_T = D_T + P_T, both discounted together by (1 + r_s)^T.',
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
