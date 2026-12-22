import type { ModuleSectionContent } from '../../types';

export const stocksValuationData: ModuleSectionContent = {
  id: 'stocks-valuation',
  overview:
    'Stocks and Their Valuation (Brigham & Houston 15e · Complete Chapter 9, Sec. 9-1 to 9-8 & Appendix 9A) keeps the entire chapter together in one place! Start with stockholder rights and intrinsic value (Sec. 9-1 to 9-3), master the Discounted Dividend Model for constant & nonconstant growth (Sec. 9-4 to 9-6, Eq. 9.1–9.6), value whole firms via the Enterprise-Based / Corporate FCF Model & EV/EBITDA (Sec. 9-7, Eq. 9.7–9.9), price perpetual preferred stock (Sec. 9-8, Eq. 9.10 & 9.10a), and review stock market equilibrium (Appendix 9A).',
  learningGoals: [
    'Distinguish common stockholder rights (voting, preemptive right, classified stock) and market price P_0 vs. intrinsic value P̂_0 (Sec. 9-1 to 9-3).',
    'Value constant-growth, zero-growth, and declining-growth common stocks using Eq. 9.2–9.5, and decompose expected return r̂_s into Dividend Yield + Capital Gains Yield.',
    'Value nonconstant (supernormal and delayed) dividend stocks by discounting explicit dividends plus Horizon Value P̂_N back from Year N (Sec. 9-6, Eq. 9.6).',
    'Apply the Enterprise-Based Corporate Valuation (FCF) Model (Sec. 9-7, Eq. 9.7–9.9) and EV/EBITDA multiples to bridge V_op to Common Equity and price per share.',
    'Price perpetual preferred stocks (Sec. 9-8, Eq. 9.10 & 9.10a) including quarterly EFF% returns, and analyze Stock Market Equilibrium (Appendix 9A).',
  ],
  analogy: {
    title: 'Two Ways to Value a Bakery: Owner Dividends vs. Whole-Company Free Cash Flow',
    headline: 'Complete Brigham & Houston 15e Chapter 9 pairs equity-level DDM (at r_s) with entity-level FCF Valuation (at WACC) in one chapter.',
    paragraphs: [
      'When a company pays steady dividends, valuing a share is pure TVM: discount every expected future dividend back to today at the stockholders’ required return r_s (from Ch 8 CAPM) — regardless of holding period.',
      'And when a fast-growing company retains all earnings and pays zero dividends (like Brandtly 9-19 or Shome ST-4), Section 9-7 values the ENTIRE operating business via Free Cash Flow discounted at WACC (Ch 10), adds non-operating assets, subtracts Debt & Preferred Stock, and divides by common shares!',
    ],
    takeaway:
      'Keep the pair crystal clear: Common dividends discount at r_s (Sec. 9-4 to 9-6). Firm-wide FCF discounts at WACC (Sec. 9-7). Preferred dividends (g = 0) discount at r_p (Sec. 9-8).',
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
      label: 'Sustainable Retention Growth & Equilibrium Price Projection',
      latex: 'g = (1 - \\text{Payout})\\times \\text{ROE}, \\qquad \\hat{P}_t = \\hat{P}_0(1 + g)^t',
      note: 'Brigham & Houston 15e Eq. 9.4 — connects directly to Ch 10 DCF cost of equity!',
    },
  ],
  mentalModelTitle: '15e Dividend Growth, Preferred Stock & Market Equilibrium Framework',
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
      title: '3. Sec. 9-1 to 9-3 Foundations & Complete Chapter 9 Flow',
      detail:
        'Sec. 9-1 to 9-3 introduce stockholder control, the preemptive right, classified stock, and intrinsic value P̂_0 vs. market price P_0. Then Sec. 9-4 to 9-6 cover DDM, Sec. 9-7 adds the Enterprise-Based FCF Model (discounting FCF at WACC from Ch 10), Sec. 9-8 prices Preferred Stock (Eq. 9.10), and Appendix 9A explains Market Equilibrium.',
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
        {
          symbol: 'P̂_0',
          fullForm: 'Intrinsic Stock Price Today',
          meaning: 'Estimated fair value per common share today (t = 0) based on discounted future dividends.',
          formula: 'P̂_0 = D_1 / (r_s − g)',
        },
        {
          symbol: 'D_0',
          fullForm: 'Most Recent Dividend Paid',
          meaning: 'Cash dividend just paid at t = 0 ("last year’s dividend"). Must grow by (1 + g) before putting in the numerator!',
        },
        {
          symbol: 'D_1',
          fullForm: 'Next Expected Annual Dividend',
          meaning: 'Dividend expected at the end of Year 1 (= D_0(1 + g)). Goes directly into the Gordon Growth numerator.',
          formula: 'D_1 = D_0(1 + g)',
        },
        {
          symbol: 'r_s',
          fullForm: 'Required Return on Common Stock',
          meaning: 'Minimum annual return stockholders demand for holding this stock (must be strictly greater than g for constant growth!).',
        },
        {
          symbol: 'g',
          fullForm: 'Constant Annual Dividend Growth Rate',
          meaning: 'Perpetual annual growth rate of dividends and stock price (can be 0% or negative for declining firms like Maxwell Mining).',
        },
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
            detail: 'Since D_0 = $1.00 was just paid, grow it by (1 + g) = 1 + 0.04 = 1.04 to obtain next year’s expected dividend.',
            formulaLatex: 'D_1 = D_0(1 + g) = \\$1.00(1 + 0.04) = \\$1.04',
            result: '$1.04',
          },
          {
            label: 'Step 2: Apply Constant Growth Valuation Formula (Eq. 9.2)',
            detail: 'Compute the spread (r_s - g) = 0.09 - 0.04 = 0.05, then divide D_1 = $1.04 by 0.05.',
            formulaLatex: '\\hat{P}_0 = \\frac{D_1}{r_s - g} = \\frac{\\$1.04}{0.09 - 0.04} = \\frac{\\$1.04}{0.05} = \\$20.80',
            result: '$20.80',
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
            '9-2 CONSTANT GROWTH VALUATION: Tresnan Brothers is expected to pay a $1.80 per share dividend at the end of the year (i.e., D_1 = $1.80). The dividend is expected to grow at a constant rate of 4% a year. The required rate of return on the stock, r_s, is 10%. What is the stock’s current value per share?\n\n9-10 VALUATION OF A DECLINING GROWTH STOCK: Maxwell Mining Company’s ore reserves are being depleted, so its sales are falling. Also, because its pit is getting deeper each year, its costs are rising. As a result, the company’s earnings and dividends are declining at the constant rate of 6% per year. If D_0 = $3 and r_s = 10%, what is the value of Maxwell Mining’s stock?',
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
              label: 'Part A (9-2): Tresnan Brothers Constant Growth Value P_0',
              detail: 'Since D_1 = $1.80 is already at t = 1, do not multiply by (1 + g). Subtract g = 0.04 from r_s = 0.10 to get 0.06, then divide $1.80 / 0.06 = $30.00.',
              formulaLatex: '\\hat{P}_0 = \\frac{D_1}{r_s - g} = \\frac{\\$1.80}{0.10 - 0.04} = \\frac{\\$1.80}{0.06} = \\$30.00',
              result: '$30.00',
            },
            {
              label: 'Part B (9-10): Maxwell Mining Declining Growth Value P_0',
              detail: 'First compute D_1 = D_0(1 + g) = $3.00 × (1 - 0.06) = $3.00 × 0.94 = $2.82. Then compute r_s - g = 0.10 - (-0.06) = 0.16, and divide $2.82 / 0.16 = $17.625 ≈ $17.63.',
              formulaLatex: '\\hat{P}_0 = \\frac{D_0(1 + g)}{r_s - g} = \\frac{\\$3.00(1 - 0.06)}{0.10 - (-0.06)} = \\frac{\\$2.82}{0.16} = \\$17.625 \\approx \\$17.63',
              result: '$17.63',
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
        {
          symbol: 'r̂_s',
          fullForm: 'Expected Rate of Return on Common Stock',
          meaning: 'Total percentage return investors expect over the coming year (= Dividend Yield + Capital Gains Yield; equals r_s in equilibrium).',
          formula: 'r̂_s = D_1 / P_0 + g',
        },
        {
          symbol: 'P_0',
          fullForm: 'Current Market Stock Price',
          meaning: 'Actual trading price of one share today (t = 0).',
        },
        {
          symbol: 'D_1 / P_0 (DY)',
          fullForm: 'Expected Dividend Yield',
          meaning: 'Percentage cash income return expected from next year’s dividend D_1 relative to today’s price P_0.',
        },
        {
          symbol: 'g (CGY)',
          fullForm: 'Expected Capital Gains Yield',
          meaning: 'Percentage price appreciation per year: (P̂_1 − P_0) / P_0, which equals constant growth rate g.',
        },
        {
          symbol: 'P̂_t',
          fullForm: 'Expected Future Stock Price at Year t',
          meaning: 'Under constant growth, share price grows at rate g each year: P̂_t = P_0(1 + g)^t.',
          formula: 'P̂_t = P_0(1 + g)^t',
        },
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
            detail: 'First find D_1 = D_0(1 + g) = $1.00(1.04) = $1.04. Dividend Yield = $1.04 / $20.80 = 0.0500 (5.00%), and Capital Gains Yield = g = 4.00%. Their sum equals r_hat_s = 9.00%.',
            formulaLatex: '\\hat{r}_s = \\frac{D_1}{P_0} + g = \\frac{\\$1.04}{\\$20.80} + 4.00\\% = 5.00\\% + 4.00\\% = 9.00\\%',
            result: 'Div Yield = 5.00%, Cap Gains Yield = 4.00%',
          },
          {
            label: 'Step 2: Project Expected Stock Price P_1',
            detail: 'Under constant growth, price escalates at g = 4% per year: P_1 = $20.80 × 1.04 = $21.632 ≈ $21.63 (a $0.832 gain, which is 4.0% of $20.80). Equivalently, D_2 / (r_s - g) = $1.0816 / 0.05 = $21.632.',
            formulaLatex: '\\hat{P}_1 = P_0(1 + g) = \\$20.80(1.04) = \\$21.632 \\approx \\$21.63',
            result: '$21.63',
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
            '9-3 CONSTANT GROWTH VALUATION: Holtzman Clothiers’s stock currently sells for $38.00 a share. It just paid a dividend of $2.00 a share (i.e., D_0 = $2.00). The dividend is expected to grow at a constant rate of 5% a year. What stock price is expected 1 year from now? What is the required rate of return?\n\n9-13 CONSTANT GROWTH: You are considering an investment in Justus Corporation’s stock, which is expected to pay a dividend of $2.25 a share at the end of the year (D_1 = $2.25) and has a beta of 0.9. The risk-free rate is 4.9%, and the market risk premium is 5%. Justus currently sells for $46.00 a share, and its dividend is expected to grow at some constant rate, g. Assuming the market is in equilibrium, what does the market believe will be the stock price at the end of 3 years? (That is, what is P_3?)',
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
              label: 'Part A1 (9-3): Holtzman Expected Price at Year 1, P_1',
              detail: 'Under constant growth g = 5%, stock price grows at g each year: P_1 = P_0(1 + g) = $38.00 × 1.05 = $39.90.',
              formulaLatex: '\\hat{P}_1 = P_0(1 + g) = \\$38.00(1 + 0.05) = \\$39.90',
              result: '$39.90',
            },
            {
              label: 'Part A2 (9-3): Holtzman Required Rate of Return r_s',
              detail: 'Convert D_0 = $2.00 to D_1 = $2.00(1.05) = $2.10. Dividend Yield = $2.10 / $38.00 = 0.055263 (5.5263%). Add g = 5.00% to get r_s = 10.5263% ≈ 10.53%.',
              formulaLatex: 'r_s = \\frac{D_1}{P_0} + g = \\frac{\\$2.00(1.05)}{\\$38.00} + 0.05 = 0.055263 + 0.05 = 10.53\\%',
              result: '10.53%',
            },
            {
              label: 'Part B (9-13): Justus Equilibrium CAPM → Implied g → Expected Price P_3',
              detail: 'First compute CAPM required return: r_s = 4.9% + 0.9(5.0%) = 9.40%. In equilibrium, r_s = D_1/P_0 + g, so Dividend Yield = $2.25 / $46.00 = 4.8913% and implied g = 9.40% - 4.8913% = 4.5087%. Grow current price $46.00 at 4.5087% for 3 years: $46.00 × (1.045087)^3 = $46.00 × 1.141451 = $52.5067 ≈ $52.51.',
              formulaLatex: 'P_3 = P_0\\left(1 + r_s - \\frac{D_1}{P_0}\\right)^3 = \\$46.00\\left(1 + 0.094 - \\frac{2.25}{46.00}\\right)^3 = \\$46.00(1.045087)^3 = \\$52.51',
              result: '$52.51',
            },
          ],
        },
      },
    },
    {
      id: 'stk-c3',
      number: '03',
      title: 'Nonconstant (Supernormal & Delayed) Dividend Valuation (Sec. 9-6, Eq. 9.6)',
      subtitle: 'Discounting explicit transition dividends plus the Horizon Price P_N at Year N.',
      intuition: [
        'Fast-growing firms cannot maintain 20%–35% growth forever. In 15e Section 9-6, you identify the Horizon Date N (the final year of nonconstant growth), forecast dividends D_1, D_2, ..., D_N explicitly, and apply Gordon’s constant-growth formula ONE step ahead at t = N: Horizon Price P_N = D_{N+1} / (r_s - g).',
        'Crucial timeline rule: P_N sits at t = N alongside D_N! So at Year N, total cash flow is (D_N + P_N), discounted back by (1 + r_s)^N—NEVER (1 + r_s)^{N+1}.',
        'The exact same structure solves delayed-dividend startups (like Problem 9-14 Computech, where D_1 = D_2 = $0 and first dividend D_3 = $0.50 starts at Year 3, growing 35% in Years 4 & 5 before stabilizing at 7%): simply anchor P_5 at Year 5 and discount (0, 0, D_3, D_4, D_5 + P_5) to today!',
      ],
      formulaLatex: '\\hat{P}_N = \\frac{D_{N+1}}{r_s - g} = \\frac{D_N(1 + g)}{r_s - g}, \\qquad \\hat{P}_0 = \\sum_{t=1}^N \\frac{D_t}{(1 + r_s)^t} + \\frac{\\hat{P}_N}{(1 + r_s)^N}',
      formulaNote: 'Brigham & Houston 15e Section 9-6 Horizon Date Valuation Model',
      symbolLegend: [
        {
          symbol: 'N',
          fullForm: 'Horizon Year (End of Nonconstant Growth)',
          meaning: 'Last year of the uneven/supernormal growth phase; constant perpetual growth g begins right after Year N (in Year N+1).',
        },
        {
          symbol: 'D_t',
          fullForm: 'Projected Dividend in Year t',
          meaning: 'Year-by-year forecast dividend during the nonconstant phase (t = 1..N; may be $0 in delayed-dividend growth stocks).',
        },
        {
          symbol: 'g_super & g',
          fullForm: 'Supernormal vs. Constant Long-Run Growth',
          meaning: 'Temporary high growth rate during Years 1..N (g_super), followed by sustainable perpetual growth rate (g) from Year N+1 onward.',
        },
        {
          symbol: 'P̂_N (HV_N)',
          fullForm: 'Horizon (Terminal) Stock Price at Year N',
          meaning: 'Lump-sum stock value standing AT Year N representing all constant-growth dividends from Year N+1 to infinity.',
          formula: 'P̂_N = D_N(1 + g) / (r_s − g)',
        },
        {
          symbol: 'r_s & P̂_0',
          fullForm: 'Required Equity Return & Today’s Intrinsic Price',
          meaning: 'Discount each D_t by (1 + r_s)^t AND discount P̂_N back N years by (1 + r_s)^N — never (N + 1)!',
        },
      ],
      deepExplanation: [
        'During supernormal growth years (t ≤ N), Dividend Yield D_t / P_{t-1} starts below steady state while Capital Gains Yield (P_t - P_{t-1}) / P_{t-1} is unusually high. Once growth slows to constant rate g after Year N, Dividend Yield settles up to r_s - g and Capital Gains Yield equals g every year thereafter.',
        'Whether growth begins immediately (Holt 9-4, Snyder ST-3) or is delayed through zero-dividend years (Computech 9-14), N is ALWAYS the last year before constant growth g begins in Year N + 1.',
      ],
      walkthrough: {
        title: 'Nonconstant Growth Valuation (Problem 9-4 · Holt Enterprises)',
        sourceRef: 'Brigham & Houston 15e · Problem 9-4 (App. B Verified)',
        scenario:
          '9-4 NONCONSTANT GROWTH VALUATION: Holt Enterprises recently paid a dividend, D_0, of $2.75. It expects to have nonconstant growth of 18% for 2 years followed by a constant rate of 6% thereafter. The firm’s required return is 12%.\na. How far away is the horizon date?\nb. What is the firm’s horizon, or continuing, value?\nc. What is the firm’s intrinsic value today, P̂_0?',
        steps: [
          {
            label: 'Step 1: Identify Horizon Date N = 2 and Project Explicit Dividends D_1, D_2',
            detail: 'Nonconstant 18% growth lasts for 2 years before slowing to 6% in Year 3, so Horizon Date N = 2. Compute D_1 = $2.75(1.18) = $3.2450 and D_2 = $3.2450(1.18) = $3.8291.',
            formulaLatex: 'N = 2, \\qquad D_1 = D_0(1.18) = \\$2.75(1.18) = \\$3.2450, \\qquad D_2 = D_1(1.18) = \\$3.2450(1.18) = \\$3.8291',
            result: 'N = 2 years (D_1 = $3.2450, D_2 = $3.8291)',
          },
          {
            label: 'Step 2: Compute Horizon Price P_2 at t = 2 Using D_3',
            detail: 'Grow D_2 by constant growth g = 6% to get D_3 = $3.8291(1.06) = $4.058846, then divide by (r_s - g) = 0.12 - 0.06 = 0.06.',
            formulaLatex: '\\hat{P}_2 = \\frac{D_2(1 + g)}{r_s - g} = \\frac{\\$3.8291(1.06)}{0.12 - 0.06} = \\frac{\\$4.058846}{0.06} = \\$67.6474 \\approx \\$67.65',
            result: '$67.65',
          },
          {
            label: 'Step 3: Discount D_1 and (D_2 + P_2) Back to Today at r_s = 12%',
            detail: 'PV(D_1) = $3.2450 / 1.12 = $2.8973. Total Year-2 cash flow = D_2 + P_2 = $3.8291 + $67.6474 = $71.4765; PV(Year 2) = $71.4765 / 1.12^2 = $71.4765 / 1.2544 = $56.9807. Sum = $2.8973 + $56.9807 = $59.8780 ≈ $59.88.',
            formulaLatex: '\\hat{P}_0 = \\frac{D_1}{1 + r_s} + \\frac{D_2 + \\hat{P}_2}{(1 + r_s)^2} = \\frac{\\$3.2450}{1.12} + \\frac{\\$3.8291 + \\$67.6474}{1.12^2} = \\$2.8973 + \\$56.9807 = \\$59.88',
            result: '$59.88',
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
            '9-14 NONCONSTANT GROWTH: Computech Corporation is expanding rapidly and currently needs to retain all of its earnings; hence, it does not pay dividends. However, investors expect Computech to begin paying dividends, beginning with a dividend of $0.50 coming 3 years from today. The dividend should grow rapidly—at a rate of 35% per year—during Years 4 and 5, but after Year 5, growth should be a constant 7% per year. If the required return on Computech is 13%, what is the value of the stock today? (Also record intermediate values D_5 and horizon price P̂_5.)',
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
              label: 'a. Project Dividends Through Year 5 (D_5)',
              detail: 'Dividends are $0 in Years 1–2 and start at D_3 = $0.50. Grow at 35% in Year 4 (D_4 = $0.50 × 1.35 = $0.6750) and 35% in Year 5 (D_5 = $0.6750 × 1.35 = $0.91125 ≈ $0.91).',
              formulaLatex: 'D_5 = D_3(1 + g_{\\text{super}})^2 = \\$0.50(1.35)^2 = \\$0.91125 \\approx \\$0.91',
              result: '$0.91',
            },
            {
              label: 'b. Compute Horizon Price at Year 5 (P_5)',
              detail: 'Constant 7% growth begins in Year 6, so D_6 = D_5(1.07) = $0.91125 × 1.07 = $0.9750375. Divide by (r_s - g) = 0.13 - 0.07 = 0.06 to get $16.250625 ≈ $16.25.',
              formulaLatex: '\\hat{P}_5 = \\frac{D_5(1 + g)}{r_s - g} = \\frac{\\$0.91125(1.07)}{0.13 - 0.07} = \\frac{\\$0.9750375}{0.06} = \\$16.2506 \\approx \\$16.25',
              result: '$16.25',
            },
            {
              label: 'c. Discount Explicit Dividends and P_5 at 13% to Find P_0',
              detail: 'Discount D_3 = $0.50 by 1.13^3 = 1.442897 ($0.3465), D_4 = $0.6750 by 1.13^4 = 1.630474 ($0.4140), and (D_5 + P_5 = $0.91125 + $16.250625 = $17.161875) by 1.13^5 = 1.842435 ($9.3148). Sum = $0.3465 + $0.4140 + $9.3148 = $10.0753 ≈ $10.08.',
              formulaLatex: '\\hat{P}_0 = \\frac{D_3}{1.13^3} + \\frac{D_4}{1.13^4} + \\frac{D_5 + \\hat{P}_5}{1.13^5} = \\frac{0.50}{1.13^3} + \\frac{0.6750}{1.13^4} + \\frac{17.1619}{1.13^5} = 0.3465 + 0.4140 + 9.3148 = \\$10.08',
              result: '$10.08',
            },
          ],
        },
      },
    },
    {
      id: 'stk-c4',
      number: '04',
      title: 'Enterprise-Based Approach: Corporate Valuation (FCF) Model & Multiples (Sec. 9-7, Eq. 9.7–9.9 & Table 9.2)',
      subtitle: 'Discounting firm-wide Free Cash Flow at WACC, bridging to Equity, and EV/EBITDA valuation.',
      intuition: [
        'As shown in Allied Food Products (Table 9.2), firms that retain earnings or pay no dividends cannot be valued easily with dividends. The Corporate (Free Cash Flow) Valuation Model first finds Value of Operations (V_op): discount each explicit year’s FCF (FCF = EBIT(1−T) + Depr − CapEx − ΔNOWC) plus Horizon Value HV_N = FCF_N(1 + g) / (WACC - g) back at WACC (from Ch 10).',
        'Because FCF belongs to ALL capital providers (bondholders, preferred shareholders, and common shareholders) AND ignores cash/marketable securities sitting outside operations, you MUST execute the 3-step Entity Bridge: Total Firm Value = V_op + Nonoperating Assets → Common Equity = Total Firm Value - Market Value of Debt - Preferred Stock → P_0 = Common Equity / Shares.',
        '15e Section 9-7 also highlights three market-based/accounting alternatives: P/E Multiples, Enterprise Value / EBITDA (TripleJ Corp.), and Economic Value Added (EVA) valuation.',
      ],
      formulaLatex: 'V_{op} = \\sum_{t=1}^N \\frac{FCF_t}{(1+\\text{WACC})^t} + \\frac{HV_N}{(1+\\text{WACC})^N}, \\qquad P_0 = \\frac{V_{op} + \\text{NonOp} - \\text{Debt} - \\text{Pref}}{\\text{Shares}}',
      formulaNote: 'Brigham & Houston 15e Sec. 9-7, Eq. 9.7–9.9 & Table 9.2',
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
          meaning: 'Operating cash available to all investors in Year t: [EBIT(1 − T) + Depr] − [CapEx + ΔNOWC] (operating cash available to all investors).',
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
        'Unlike dividend models (Sec. 9-4 to 9-6) that value ONLY common equity, FCF is generated by all operating assets before servicing interest or dividends—so discounting at WACC yields Value of Operations (V_op).',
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
    {
      id: 'stk-c5',
      number: '05',
      title: 'Preferred Stock Valuation & Market Equilibrium (Sec. 9-8, Eq. 9.10 & App. 9A)',
      subtitle: 'Pricing perpetuity preferred shares, handling quarterly payouts, and market equilibrium dynamics.',
      intuition: [
        '15e denotes perpetual preferred value as V_p = D_p / r_p (Eq. 9.10) and expected yield r̂_p = D_p / V_p (Eq. 9.10a). Because preferred dividends D_p are fixed forever, preferred stock prices move inversely with required yield r_p just like perpetual bonds—if interest rates rise, preferred prices drop sharply!',
        'Watch out for quarterly preferred dividends (Problem 9-9 Avondale): if a stock pays $D_q per quarter and sells at V_p, its Nominal Annual Rate is r_Nom = (4 × D_q) / V_p, whereas its Effective Annual Rate compounds quarterly return: EFF% = (1 + D_q / V_p)^4 - 1.',
        'In Appendix 9A, Stock Market Equilibrium holds when expected return equals required return (r_hat_s = r_s) and market price equals intrinsic value (P_0 = P_hat_0). If new information drops intrinsic value below P_0, investors rush to sell until price falls back to equilibrium.',
      ],
      formulaLatex: 'V_p = \\frac{D_p}{r_p}, \\qquad r_{\\text{Nom}} = \\frac{4D_q}{V_p}, \\qquad \\text{EFF\\%} = \\left(1 + \\frac{D_q}{V_p}\\right)^4 - 1',
      formulaNote: 'Brigham & Houston 15e Equations 9.10 & 9.10a (Sec. 9-8) and Appendix 9A Equilibrium',
      symbolLegend: [
        {
          symbol: 'V_p',
          fullForm: 'Preferred Stock Intrinsic Value / Price',
          meaning: 'Market price of a preferred share, valued as a perpetuity of fixed preferred dividends.',
          formula: 'V_p = D_p / r_p',
        },
        {
          symbol: 'D_p & D_q',
          fullForm: 'Annual vs. Quarterly Preferred Dividend',
          meaning: 'D_p is total annual preferred dividend (= Stated % × Par Value); D_q is the quarterly preferred dividend (D_p = 4 × D_q).',
        },
        {
          symbol: 'r_p',
          fullForm: 'Required Return on Preferred Stock',
          meaning: 'Annual preferred yield (= D_p / V_p), or quarterly yield (= D_q / V_p) when dividends are paid every 3 months.',
        },
        {
          symbol: 'r_Nom & EFF%',
          fullForm: 'Nominal Annual Preferred Yield vs. Effective Annual Yield',
          meaning: 'Quarterly preferred quotes r_Nom = 4(D_q / V_p) and true compound EFF% = (1 + D_q / V_p)^4 − 1.',
        },
      ],
      deepExplanation: [
        'Because preferred stock pays fixed perpetual cash flows with zero growth (g = 0), Eq. 9.10 is simply Gordon’s Model with g = 0%. Like long-term perpetual bonds, its market price carries high interest-rate sensitivity.',
        'Always check payout frequency on exam questions: quarterly preferred dividends require distinguishing stated nominal rate (4 × quarterly yield) from Effective Annual Rate EFF%.',
      ],
      walkthrough: {
        title: 'Preferred Stock Valuation (Problem 9-8 · Earley Corporation)',
        sourceRef: 'Brigham & Houston 15e · Problem 9-8',
        scenario:
          '9-8 PREFERRED STOCK VALUATION: Earley Corporation issued perpetual preferred stock with an 8% annual dividend. The stock currently yields 7%, and its par value is $100.\na. What is the stock’s value?\nb. Suppose interest rates rise and pull the preferred stock’s yield up to 9%. What is its new market value?',
        steps: [
          {
            label: 'Step 1: Value at 7% Yield',
            detail: 'Compute fixed annual dividend D_p = 8% × $100 par = $8.00. Divide by required return r_p = 0.07: $8.00 / 0.07 = $114.2857 ≈ $114.29.',
            formulaLatex: 'V_p(7\\%) = \\frac{D_p}{r_p} = \\frac{0.08 \\times \\$100}{0.07} = \\frac{\\$8.00}{0.07} = \\$114.29',
            result: '$114.29',
          },
          {
            label: 'Step 2: Value After Yields Rise to 9%',
            detail: 'Fixed $8.00 dividends cannot rise when market rates climb to 9%, so divide $8.00 / 0.09 = $88.8889 ≈ $88.89.',
            formulaLatex: 'V_p(9\\%) = \\frac{D_p}{r_p} = \\frac{\\$8.00}{0.09} = \\$88.89',
            result: '$88.89',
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
            '9-9 PREFERRED STOCK RETURNS: Avondale Aeronautics has perpetual preferred stock outstanding with a par value of $100. The stock pays a quarterly dividend of $1.00 and its current price is $45.\na. What is its nominal annual rate of return?\nb. What is its effective annual rate of return?',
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
              label: 'a. Nominal Annual Rate of Return',
              detail: 'Annual stated dividend = 4 quarters × $1.00 = $4.00. Divide by current price V_p = $45.00 (equivalently 4 × quarterly yield 2.2222%): $4.00 / $45.00 = 0.088889 = 8.89%.',
              formulaLatex: 'r_{\\text{Nom}} = \\frac{4 D_q}{V_p} = \\frac{4 \\times \\$1.00}{\\$45.00} = \\frac{\\$4.00}{\\$45.00} = 8.8889\\% \\approx 8.89\\%',
              result: '8.89%',
            },
            {
              label: 'b. Effective Annual Rate (EFF%)',
              detail: 'Compute quarterly periodic return r_q = $1.00 / $45.00 = 0.022222 (2.2222%), then compound over 4 quarters: (1.022222)^4 - 1 = 1.091896 - 1 = 0.091896 = 9.19%.',
              formulaLatex: '\\text{EFF\\%} = \\left(1 + \\frac{D_q}{V_p}\\right)^4 - 1 = \\left(1 + \\frac{1.00}{45.00}\\right)^4 - 1 = (1.022222)^4 - 1 = 9.19\\%',
              result: '9.19%',
            },
          ],
        },
      },
    },
  ],
  comparisonTable: {
    title: '15e Chapter 9 Valuation Models Side-by-Side (DDM vs. FCF vs. Preferred)',
    headers: ['Feature', 'Constant / Nonconstant DDM', 'Sec. 9-7 Corporate FCF Model', 'Perpetual Preferred (9-8)'],
    rows: [
      {
        feature: 'Cash Flow Stream',
        columns: ['Dividends D_t (+ Horizon P̂_N)', 'Firm-wide FCF_t (+ Horizon HV_N)', 'Fixed dividend (D_p)'],
      },
      {
        feature: 'Discount Rate',
        columns: ['Cost of equity (r_s)', 'Company WACC (Ch 10)', 'Preferred yield (r_p)'],
      },
      {
        feature: 'Valuation Formula',
        columns: ['P̂_0 = D_1/(r_s − g) or Eq. 9.6', 'V_op = Eq. 9.7; Bridge Eq. 9.9', 'V_p = D_p / r_p (Eq. 9.10)'],
      },
      {
        feature: 'Output / Ch 10 Bridge',
        columns: ['Share P̂_0 → r_s = D_1/P_0 + g', 'Equity = V_op + NonOp − Debt − Pref', 'Price V_p → r_p = D_p / V_p'],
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
    {
      id: 'corp-trap-rs-vs-wacc',
      title: 'Trap #4: Discounting Free Cash Flows at r_s Instead of WACC',
      summary:
        'Using the stockholders’ required return r_s (e.g., 14% in Abner Airlines 9-20) to discount FCF instead of the firm’s 10% WACC.',
      whyItFails:
        'FCF is available to ALL capital providers (bondholders, preferred, and common), so it must be discounted at the blended WACC.',
      fixSummary:
        'Always pair FCF with WACC (Ch 10), and pair Dividends with r_s (Sec. 9-4 to 9-6).',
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
          detail: 'Substitute P_0 = $36.00, D_0 = $2.40, and r_s = 0.12 into P_0 = D_0(1 + g) / (r_s - g). Cross-multiply: 36(0.12 - g) = 2.40(1 + g) → 4.32 - 36g = 2.40 + 2.40g → 38.40g = 1.92 → g = 1.92 / 38.40 = 0.05 (5.00%).',
          formulaLatex: 'P_0 = \\frac{D_0(1 + g)}{r_s - g} \\implies \\$36 = \\frac{\\$2.40(1 + g)}{0.12 - g} \\implies 4.32 - 36g = 2.40 + 2.40g \\implies g = \\frac{1.92}{38.40} = 5.0\\%',
          result: '5.0%',
        },
        {
          label: 'Step 2: Project P_5 Using Constant Price Growth',
          detail: 'In constant-growth equilibrium, share price grows at g = 5% every year: P_5 = $36.00 × (1.05)^5 = $36.00 × 1.276282 = $45.9461 ≈ $45.95. Check via D_6/(r_s - g): $2.40(1.05)^6 / 0.07 = $3.21623 / 0.07 = $45.95.',
          formulaLatex: '\\hat{P}_5 = P_0(1 + g)^5 = \\$36.00(1.05)^5 = \\frac{\\$2.40(1.05)^6}{0.12 - 0.05} = \\$45.95',
          result: '$45.95',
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
          detail: 'Compound sequentially from D_0 = $1.15: D_1 = $1.15(1.15) = $1.3225; D_2 = $1.3225(1.15) = $1.520875 ≈ $1.5209; D_3 = $1.520875(1.13) = $1.718589 ≈ $1.7186.',
          formulaLatex: 'D_1 = 1.15(1.15) = \\$1.3225, \\quad D_2 = 1.3225(1.15) = \\$1.5209, \\quad D_3 = 1.5209(1.13) = \\$1.7186',
          result: 'D_1 = $1.3225, D_2 = $1.5209, D_3 = $1.7186',
        },
        {
          label: 'Step 2: Compute Horizon Price P_3 at N = 3',
          detail: 'Constant 6% growth starts in Year 4, so D_4 = $1.718589(1.06) = $1.821704. Divide by (r_s - g) = 0.12 - 0.06 = 0.06: $1.821704 / 0.06 = $30.3617 ≈ $30.36.',
          formulaLatex: '\\hat{P}_3 = \\frac{D_3(1 + g)}{r_s - g} = \\frac{\\$1.7186(1.06)}{0.12 - 0.06} = \\frac{\\$1.8217}{0.06} = \\$30.3617 \\approx \\$30.36',
          result: '$30.36',
        },
        {
          label: 'Step 3: Discount D_1, D_2, and (D_3 + P_3) at 12% to Find P_0',
          detail: 'PV(D_1) = 1.3225/1.12 = $1.1808; PV(D_2) = 1.5209/1.12^2 = $1.2124; PV(D_3) = 1.7186/1.12^3 = $1.2233 (sum PV of dividends = $3.6165 ≈ $3.62). PV(P_3) = 30.3617/1.12^3 = $21.6109 ≈ $21.61. Total P_0 = $3.6165 + $21.6109 = $25.2274 ≈ $25.23.',
          formulaLatex: '\\hat{P}_0 = \\frac{1.3225}{1.12} + \\frac{1.5209}{1.12^2} + \\frac{1.7186 + 30.3617}{1.12^3} = 1.1808 + 1.2124 + 22.8342 = \\$25.23',
          result: '$25.23',
        },
        {
          label: 'Step 4: Expected P_1, P_2, and Year 1 Yields',
          detail: 'At t = 1: P_1 = 1.5209/1.12 + (1.7186 + 30.3617)/1.12^2 = 1.3579 + 25.5742 = $26.9321 ≈ $26.93. At t = 2: P_2 = (1.7186 + 30.3617)/1.12 = $28.6431 ≈ $28.64. Year 1 Dividend Yield = 1.3225 / 25.2274 = 5.24%; Capital Gains Yield = (26.9321 - 25.2274)/25.2274 = 6.76% (sum = 12.00%).',
          formulaLatex: '\\hat{P}_1 = \\$26.93, \\quad \\hat{P}_2 = \\$28.64, \\quad \\text{DY}_1 = \\frac{1.3225}{25.23} = 5.24\\%, \\quad \\text{CGY}_1 = 12.00\\% - 5.24\\% = 6.76\\%',
          result: 'P_1 = $26.93, P_2 = $28.64, DY_1 = 5.24%, CGY_1 = 6.76%',
        },
      ],
      finalAnswer: 'P_0 = $25.23 · P_1 = $26.93 · P_2 = $28.64 · P_3 = $30.36',
    },
    {
      id: 'corp-ex-1',
      title: 'Enterprise-Based FCF Valuation With Negative Early Cash Flows (15e Sec. 9-7 Pattern)',
      sourceRef: 'Brigham & Houston 15e · Ch 9 Sec. 9-7 & Table 9.2',
      description:
        'A fast-growing division projects FCFs of -$10M (Yr 1), +$15M (Yr 2), and +$35M (Yr 3), followed by 5% perpetual growth. WACC = 10% (from Ch 10), Nonoperating marketable securities = $20M, Debt + Preferred = $140M, and 10M shares are outstanding. Find HV_3, V_op, and intrinsic share price P_0.',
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
      id: 'stk_p1',
      title: 'Problems 9-18(a) & 9-21 · Taussig & WME Multistage Dividend Growth',
      sourceRef: '15e Problems 9-18(a) & 9-21 (App. B Verified)',
      difficulty: 'Challenge',
      marks: 12,
      prompt:
        '9-18 NONCONSTANT GROWTH STOCK VALUATION (Part a): Taussig Technologies Corporation (TTC) has been growing at a rate of 20% per year in recent years. This same growth rate is expected to last for another 2 years, then decline to g_n = 6%.\na. If D_0 = $1.60 and r_s = 10%, what is TTC’s stock worth today? What are its expected dividend, and capital gains yields at this time, that is, during Year 1?\n\n9-21 NONCONSTANT GROWTH (Parts a & b): Assume that it is now January 1, 2019. Wayne-Martin Electric Inc. (WME) has developed a solar panel capable of generating 200% more electricity than any other solar panel currently on the market. As a result, WME is expected to experience a 15% annual growth rate for the next 5 years. Other firms will have developed comparable technology by the end of 5 years, and WME’s growth rate will slow to 5% per year indefinitely. Stockholders require a return of 12% on WME’s stock. The most recent annual dividend (D_0), which was paid yesterday, was $1.75 per share.\na. Calculate WME’s expected dividends for 2019, 2020, 2021, 2022, and 2023.\nb. Calculate the value of the stock today, P̂_0. Proceed by finding the present value of the dividends expected at the end of 2019, 2020, 2021, 2022, and 2023 plus the present value of the stock price that should exist at the end of 2023. The year end 2023 stock price can be found by using the constant growth equation. Notice that to find the December 31, 2023, price, you must use the dividend expected in 2024, which is 5% greater than the 2023 dividend.',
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
          label: 'A1 (9-18a): Taussig Stock Price Today P_0',
          detail: 'Project 20% supernormal dividends: D_1 = $1.60(1.20) = $1.92, D_2 = $1.92(1.20) = $2.304. Constant 6% starts in Year 3, so D_3 = $2.304(1.06) = $2.44224 and Horizon Price P_2 = $2.44224 / (0.10 - 0.06) = $61.056. Discount at 10%: PV(D_1) = 1.92/1.10 = $1.7455; PV(D_2 + P_2) = (2.304 + 61.056)/1.10^2 = 63.36/1.21 = $52.3636. Sum = $1.7455 + $52.3636 = $54.1091 ≈ $54.11.',
          formulaLatex: '\\hat{P}_0 = \\frac{D_1}{1 + r_s} + \\frac{D_2 + \\hat{P}_2}{(1 + r_s)^2} = \\frac{1.92}{1.10} + \\frac{2.304 + 61.056}{1.10^2} = 1.7455 + 52.3636 = \\$54.11',
          result: '$54.11',
        },
        {
          label: 'A2 (9-18a): Taussig Year 1 Dividend Yield',
          detail: 'Divide next expected dividend D_1 = $1.92 by today’s intrinsic price P_0 = $54.1091: $1.92 / $54.1091 = 0.035484 = 3.55%.',
          formulaLatex: '\\text{DY}_1 = \\frac{D_1}{\\hat{P}_0} = \\frac{\\$1.92}{\\$54.1091} = 3.548\\% \\approx 3.55\\%',
          result: '3.55%',
        },
        {
          label: 'A3 (9-18a): Taussig Year 1 Capital Gains Yield',
          detail: 'Expected price at Year 1 is P_1 = (D_2 + P_2)/1.10 = $63.36 / 1.10 = $57.60. Capital Gains Yield = ($57.60 - $54.1091)/$54.1091 = 6.45% (equivalently r_s - DY_1 = 10.00% - 3.55% = 6.45%).',
          formulaLatex: '\\text{CGY}_1 = \\frac{\\hat{P}_1 - \\hat{P}_0}{\\hat{P}_0} = \\frac{57.60 - 54.11}{54.11} = r_s - \\text{DY}_1 = 10.00\\% - 3.55\\% = 6.45\\%',
          result: '6.45%',
        },
        {
          label: 'B1 (9-21a): WME Explicit Dividends (2019–2023) & Horizon Price P_5',
          detail: 'Compound D_0 = $1.75 at 15% for 5 years: D_1 = $2.0125, D_2 = $2.3144, D_3 = $2.6615, D_4 = $3.0608, D_5 = $3.5199. Constant 5% starts in 2024: D_6 = $3.5199(1.05) = $3.6959. Divide by (r_s - g) = 0.12 - 0.05 = 0.07: $3.6959 / 0.07 = $52.7981 ≈ $52.80.',
          formulaLatex: '\\hat{P}_5 = \\frac{D_5(1 + g)}{r_s - g} = \\frac{\\$3.5199(1.05)}{0.12 - 0.05} = \\frac{\\$3.6959}{0.07} = \\$52.7981 \\approx \\$52.80',
          result: '$52.80',
        },
        {
          label: 'B2 (9-21b): WME Stock Price Today P_0',
          detail: 'Discount D_1..D_5 at r_s = 12%: 2.0125/1.12 ($1.7969) + 2.3144/1.12^2 ($1.8450) + 2.6615/1.12^3 ($1.8944) + 3.0608/1.12^4 ($1.9452) + 3.5199/1.12^5 ($1.9973) = $9.4787 PV of dividends. Add PV(P_5) = $52.7981 / 1.12^5 = $29.9591. Total P_0 = $9.4787 + $29.9591 = $39.4378 ≈ $39.44.',
          formulaLatex: '\\hat{P}_0 = \\sum_{t=1}^{5} \\frac{D_t}{1.12^t} + \\frac{\\hat{P}_5}{1.12^5} = 9.4787 + \\frac{52.7981}{1.12^5} = 9.4787 + 29.9591 = \\$39.44',
          result: '$39.44',
        },
      ],
    },
    {
      id: 'stk_p3_ddm',
      title: 'Problem 9-16 · Carnes Cosmetics Reverse-Solved Post-Horizon Growth g',
      sourceRef: '15e Problem 9-16 (App. B Verified)',
      difficulty: 'Challenge',
      marks: 8,
      prompt:
        '9-16 NONCONSTANT GROWTH: Carnes Cosmetics Co.’s stock price is $30, and it recently paid a $1.00 dividend. This dividend is expected to grow by 30% for the next 3 years, then grow forever at a constant rate, g; and r_s = 9%. At what constant rate is the stock expected to grow after Year 3?',
      parts: [
        { id: 'carnes_p3', label: 'a. Implied Horizon Price P_3 ($)', unit: '$', expected: 33.27, tolerance: 0.1, decimals: 2 },
        { id: 'carnes_g', label: 'b. Carnes implied long-run growth g (%)', unit: '%', expected: 2.25, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        'D_1=$1.30, D_2=$1.69, D_3=$2.197. Subtract PV(D_1..D_3) = $4.309 from $30.00 → PV(P_3) = $25.691.',
        'Compound PV(P_3) forward 3 years: P_3 = 25.691 × 1.09^3 = $33.271 = 2.197(1+g)/(0.09 - g)!',
      ],
      manualFormula: 'P_3 = [P_0 − PV(D_1..D_3)] × (1+r_s)^3; P_3 = D_3(1+g)/(r_s − g)',
      solutionSteps: [
        {
          label: 'a. Isolate Implied Horizon Price P_3 From Market Price $30.00',
          detail: 'Compute explicit dividends: D_1 = $1.00(1.30) = $1.30, D_2 = $1.30(1.30) = $1.69, D_3 = $1.69(1.30) = $2.197. Discount at 9%: PV(D_1..D_3) = 1.30/1.09 ($1.1927) + 1.69/1.09^2 ($1.4224) + 2.197/1.09^3 ($1.6965) = $4.3116. Subtract from P_0 = $30.00 to isolate PV(P_3) = $30.00 - $4.3116 = $25.6884, then compound forward 3 years: P_3 = $25.6884 × 1.09^3 = $25.6884 × 1.295029 = $33.2672 ≈ $33.27.',
          formulaLatex: '\\hat{P}_3 = \\left[P_0 - \\sum_{t=1}^{3} \\frac{D_t}{(1+r_s)^t}\\right](1+r_s)^3 = (30.00 - 4.3116)(1.09)^3 = 25.6884(1.295029) = \\$33.27',
          result: '$33.27',
        },
        {
          label: 'b. Algebraic Reverse-Solve for Post-Year-3 Constant Growth g',
          detail: 'Set Horizon Price formula P_3 = D_3(1 + g) / (r_s - g) equal to $33.2672: 33.2672(0.09 - g) = 2.197(1 + g) → 2.9940 - 33.2672g = 2.197 + 2.197g → 35.4642g = 0.7970 → g = 0.7970 / 35.4642 = 0.022475 = 2.25%.',
          formulaLatex: '\\hat{P}_3 = \\frac{D_3(1 + g)}{r_s - g} \\implies 33.2672 = \\frac{2.197(1 + g)}{0.09 - g} \\implies g = \\frac{2.9940 - 2.1970}{33.2672 + 2.1970} = \\frac{0.7970}{35.4642} = 2.25\\%',
          result: '2.25%',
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
        '9-1 DPS CALCULATION: Weston Corporation just paid a dividend of $1.00 a share (i.e., D_0 = $1.00). The dividend is expected to grow 12% a year for the next 3 years and then at 5% a year thereafter. What is the expected dividend per share for each of the next 5 years?\n\n9-11 VALUATION OF A CONSTANT GROWTH STOCK: A stock is expected to pay a dividend of $2.75 at the end of the year (i.e., D_1 = $2.75), and it should continue to grow at a constant rate of 5% a year. If its required return is 15%, what is the stock’s expected price 4 years from today?',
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
          label: '9-1(a): Weston Expected Dividend D_3',
          detail: 'Grow D_0 = $1.00 at 12% per year for 3 years: D_1 = $1.00(1.12) = $1.1200, D_2 = $1.1200(1.12) = $1.2544, D_3 = $1.2544(1.12) = $1.4049 ≈ $1.40.',
          formulaLatex: 'D_3 = D_0(1 + g_1)^3 = \\$1.00(1.12)^3 = \\$1.4049 \\approx \\$1.40',
          result: '$1.40',
        },
        {
          label: '9-1(b): Weston Expected Dividend D_5',
          detail: 'Starting from D_3 = $1.404928, grow at the constant 5% rate for Years 4 and 5: D_4 = $1.404928(1.05) = $1.4752, D_5 = $1.4752(1.05) = $1.5489 ≈ $1.55.',
          formulaLatex: 'D_5 = D_3(1 + g_2)^2 = \\$1.4049(1.05)^2 = \\$1.5489 \\approx \\$1.55',
          result: '$1.55',
        },
        {
          label: '9-11(a): Current Stock Price P_0',
          detail: 'D_1 = $2.75 is already given at t = 1. Divide by (r_s - g) = 0.15 - 0.05 = 0.10: $2.75 / 0.10 = $27.50.',
          formulaLatex: '\\hat{P}_0 = \\frac{D_1}{r_s - g} = \\frac{\\$2.75}{0.15 - 0.05} = \\frac{\\$2.75}{0.10} = \\$27.50',
          result: '$27.50',
        },
        {
          label: '9-11(b): Expected Stock Price at Year 4, P_4',
          detail: 'Under constant 5% growth, stock price appreciates at g = 5% annually: P_4 = $27.50 × (1.05)^4 = $27.50 × 1.215506 = $33.4264 ≈ $33.43.',
          formulaLatex: '\\hat{P}_4 = P_0(1 + g)^4 = \\$27.50(1.05)^4 = \\$33.4264 \\approx \\$33.43',
          result: '$33.43',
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
        '9-6 PREFERRED STOCK VALUATION: Farley Inc. has perpetual preferred stock outstanding that sells for $30 a share and pays a dividend of $2.75 at the end of each year. What is the required rate of return?\n\n9-7 PREFERRED STOCK RATE OF RETURN: What will be the nominal rate of return on a perpetual preferred stock with a $100 par value, a stated dividend of 10% of par, and a current market price of (a) $61, (b) $90, (c) $100, and (d) $138?',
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
          label: '9-6: Farley Inc. Preferred Required Rate of Return',
          detail: 'Perpetual preferred stock has g = 0, so r_p = D_p / V_p. Divide annual dividend $2.75 by market price $30.00: $2.75 / $30.00 = 0.091667 = 9.17%.',
          formulaLatex: 'r_p = \\frac{D_p}{V_p} = \\frac{\\$2.75}{\\$30.00} = 9.1667\\% \\approx 9.17\\%',
          result: '9.17%',
        },
        {
          label: '9-7(a): Nominal Preferred Return at Market Price = $61',
          detail: 'Compute fixed annual dividend D_p = 10% × $100 par = $10.00. At V_p = $61.00, r_p = $10.00 / $61.00 = 0.163934 = 16.39%.',
          formulaLatex: 'r_p = \\frac{D_p}{V_p} = \\frac{0.10 \\times \\$100}{\\$61.00} = \\frac{\\$10.00}{\\$61.00} = 16.39\\%',
          result: '16.39%',
        },
        {
          label: '9-7(b): Nominal Preferred Return at Market Price = $90',
          detail: 'Using fixed dividend D_p = $10.00 and market price V_p = $90.00: r_p = $10.00 / $90.00 = 0.111111 = 11.11%. (Note: at $100 par, r_p = $10/$100 = 10.00%.)',
          formulaLatex: 'r_p = \\frac{D_p}{V_p} = \\frac{\\$10.00}{\\$90.00} = 11.11\\%',
          result: '11.11%',
        },
        {
          label: '9-7(d): Nominal Preferred Return at Market Price = $138',
          detail: 'Using fixed dividend D_p = $10.00 and market price V_p = $138.00: r_p = $10.00 / $138.00 = 0.072464 = 7.25%.',
          formulaLatex: 'r_p = \\frac{D_p}{V_p} = \\frac{\\$10.00}{\\$138.00} = 7.25\\%',
          result: '7.25%',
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
        '9-8 PREFERRED STOCK VALUATION: Earley Corporation issued perpetual preferred stock with an 8% annual dividend. The stock currently yields 7%, and its par value is $100.\na. What is the stock’s value?\nb. Suppose interest rates rise and pull the preferred stock’s yield up to 9%. What is its new market value?\n\n9-12 VALUATION OF A CONSTANT GROWTH STOCK (Part a): Investors require an 8% rate of return on Mather Company’s stock (i.e., r_s = 8%).\na. What is its value if the previous dividend was D_0 = $1.25 and investors expect dividends to grow at a constant annual rate of (1) -2%, (2) 0%, (3) 3%, or (4) 5%?',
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
          label: '9-8a: Earley Preferred Stock Value at 7% Yield',
          detail: 'Fixed preferred dividend D_p = 8% × $100 par = $8.00. Divide by r_p = 0.07: $8.00 / 0.07 = $114.2857 ≈ $114.29.',
          formulaLatex: 'V_p = \\frac{D_p}{r_p} = \\frac{0.08 \\times \\$100}{0.07} = \\frac{\\$8.00}{0.07} = \\$114.29',
          result: '$114.29',
        },
        {
          label: '9-8b: Earley Preferred Stock Value After Yield Rises to 9%',
          detail: 'With fixed dividend D_p = $8.00 and higher required yield r_p = 0.09: V_p = $8.00 / 0.09 = $88.8889 ≈ $88.89.',
          formulaLatex: 'V_p = \\frac{D_p}{r_p} = \\frac{\\$8.00}{0.09} = \\$88.89',
          result: '$88.89',
        },
        {
          label: '9-12a(1): Mather Common Stock Value P_0 at g = −2%',
          detail: 'Compute D_1 = D_0(1 + g) = $1.25(1 - 0.02) = $1.225. Denominator = r_s - g = 0.08 - (-0.02) = 0.10. Divide $1.225 / 0.10 = $12.25.',
          formulaLatex: '\\hat{P}_0 = \\frac{D_0(1 + g)}{r_s - g} = \\frac{\\$1.25(0.98)}{0.08 - (-0.02)} = \\frac{\\$1.225}{0.10} = \\$12.25',
          result: '$12.25',
        },
        {
          label: '9-12a(2): Mather Common Stock Value P_0 at g = 0%',
          detail: 'At zero growth, D_1 = D_0(1 + 0) = $1.25 and denominator = 0.08 - 0 = 0.08. Divide $1.25 / 0.08 = $15.625 ≈ $15.63.',
          formulaLatex: '\\hat{P}_0 = \\frac{D_0(1 + g)}{r_s - g} = \\frac{\\$1.25(1.00)}{0.08 - 0.00} = \\frac{\\$1.25}{0.08} = \\$15.625 \\approx \\$15.63',
          result: '$15.63',
        },
        {
          label: '9-12a(3): Mather Common Stock Value P_0 at g = 3%',
          detail: 'Compute D_1 = $1.25(1.03) = $1.2875 and denominator = 0.08 - 0.03 = 0.05. Divide $1.2875 / 0.05 = $25.75.',
          formulaLatex: '\\hat{P}_0 = \\frac{D_0(1 + g)}{r_s - g} = \\frac{\\$1.25(1.03)}{0.08 - 0.03} = \\frac{\\$1.2875}{0.05} = \\$25.75',
          result: '$25.75',
        },
        {
          label: '9-12a(4): Mather Common Stock Value P_0 at g = 5%',
          detail: 'Compute D_1 = $1.25(1.05) = $1.3125 and denominator = 0.08 - 0.05 = 0.03. Divide $1.3125 / 0.03 = $43.75.',
          formulaLatex: '\\hat{P}_0 = \\frac{D_0(1 + g)}{r_s - g} = \\frac{\\$1.25(1.05)}{0.08 - 0.05} = \\frac{\\$1.3125}{0.03} = \\$43.75',
          result: '$43.75',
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
        '9-17 CONSTANT GROWTH: Your broker offers to sell you some shares of Bahnsen & Co. common stock that paid a dividend of $2.00 yesterday. Bahnsen’s dividend is expected to grow at 5% per year for the next 3 years. If you buy the stock, you plan to hold it for 3 years and then sell it. The appropriate discount rate is 12%.\na. Find the expected dividend for each of the next 3 years; that is, calculate D_1, D_2, and D_3. Note that D_0 = $2.00.\nb. Given that the first dividend payment will occur 1 year from now, find the present value of the dividend stream; that is, calculate the PVs of D_1, D_2, and D_3, and then sum these PVs.\nc. You expect the price of the stock 3 years from now to be $34.73; that is, you expect P̂_3 to equal $34.73. Discounted at a 12% rate, what is the present value of this expected future stock price? In other words, calculate the PV of $34.73.\nd. If you plan to buy the stock, hold it for 3 years, and then sell it for $34.73, what is the most you should pay for it today?\ne. Use Equation 9.2 to calculate the present value of this stock. Assume that g = 5% and that it is constant.\nf. Is the value of this stock dependent upon how long you plan to hold it? In other words, if your planned holding period was 2 years or 5 years rather than 3 years, would this affect the value of the stock today, P̂_0? Explain.\n\n9-3 CONSTANT GROWTH VALUATION: Holtzman Clothiers’s stock currently sells for $38.00 a share. It just paid a dividend of $2.00 a share (i.e., D_0 = $2.00). The dividend is expected to grow at a constant rate of 5% a year. What stock price is expected 1 year from now? What is the required rate of return?',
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
          label: '9-17(a–b): PV of Bahnsen Dividends D_1..D_3 at 12%',
          detail: 'Project dividends at 5%: D_1 = $2.00(1.05) = $2.10, D_2 = $2.10(1.05) = $2.205, D_3 = $2.205(1.05) = $2.31525. Discount at r_s = 12%: PV(D_1) = 2.10/1.12 = $1.8750, PV(D_2) = 2.205/1.12^2 = $1.7578, PV(D_3) = 2.31525/1.12^3 = $1.6479. Sum = $1.8750 + $1.7578 + $1.6479 = $5.2808 ≈ $5.28.',
          formulaLatex: '\\text{PV}(D_{1..3}) = \\frac{2.10}{1.12} + \\frac{2.205}{1.12^2} + \\frac{2.31525}{1.12^3} = 1.8750 + 1.7578 + 1.6479 = \\$5.28',
          result: '$5.28',
        },
        {
          label: '9-17(c): PV of Expected Year-3 Selling Price P_3 = $34.73',
          detail: 'Discount P_3 = $34.73 back 3 years at r_s = 12%: $34.73 / 1.12^3 = $34.73 / 1.404928 = $24.7201 ≈ $24.72.',
          formulaLatex: '\\text{PV}(\\hat{P}_3) = \\frac{\\hat{P}_3}{(1 + r_s)^3} = \\frac{\\$34.73}{1.12^3} = \\frac{\\$34.73}{1.404928} = \\$24.72',
          result: '$24.72',
        },
        {
          label: '9-17(d–e): Intrinsic Price Today P_0',
          detail: 'Add PV of dividends ($5.2808) and PV of Year-3 price ($24.7201) to get $30.0009 ≈ $30.00. Check via Eq. 9.2 constant growth: D_1 / (r_s - g) = $2.10 / (0.12 - 0.05) = $2.10 / 0.07 = $30.00 (confirming holding-period independence).',
          formulaLatex: '\\hat{P}_0 = \\text{PV}(D_{1..3}) + \\text{PV}(\\hat{P}_3) = \\$5.28 + \\$24.72 = \\frac{\\$2.10}{0.12 - 0.05} = \\$30.00',
          result: '$30.00',
        },
        {
          label: '9-3(a): Holtzman Expected Year-1 Stock Price P_1',
          detail: 'Under constant growth g = 5%, price grows at g each year: P_1 = P_0(1 + g) = $38.00 × 1.05 = $39.90.',
          formulaLatex: '\\hat{P}_1 = P_0(1 + g) = \\$38.00(1.05) = \\$39.90',
          result: '$39.90',
        },
        {
          label: '9-3(b): Holtzman Implied Required Return r_s',
          detail: 'Compute D_1 = $2.00(1.05) = $2.10. Dividend Yield = $2.10 / $38.00 = 0.055263 (5.5263%). Add Capital Gains Yield g = 5.00%: r_s = 5.5263% + 5.00% = 10.5263% ≈ 10.53%.',
          formulaLatex: 'r_s = \\frac{D_1}{P_0} + g = \\frac{\\$2.10}{\\$38.00} + 0.05 = 5.5263\\% + 5.00\\% = 10.53\\%',
          result: '10.53%',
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
        '9-23 STOCK VALUATION (Integrated Case: Mutual of Chicago Insurance Company — Parts c, d, g, h & i): Robert Balik and Carol Kiefer have asked you to analyze the Bon Temps Company, an employment agency that supplies word-processor operators and computer programmers to businesses with temporarily heavy workloads.\nc. Assume that Bon Temps has a beta coefficient of 1.2, that the risk-free rate (the yield on T-bonds) is 3%, and that the required rate of return on the market is 8%. What is Bon Temps’s required rate of return?\nd. Assume that Bon Temps is a constant growth company whose last dividend (D_0, which was paid yesterday) was $2.00 and whose dividend is expected to grow indefinitely at a 4% rate.\n  1. What is the firm’s expected dividend stream over the next 3 years?\n  2. What is its current stock price?\n  3. What is the stock’s expected value 1 year from now?\n  4. What are the expected dividend yield, capital gains yield, and total return during the first year?\ng. Now assume that Bon Temps’s dividend is expected to grow 30% the first year, 20% the second year, 10% the third year, and return to its long-run constant growth rate of 4%. What is the stock’s value under these conditions? What are its expected dividend and capital gains yields in Year 1? Year 4?\nh. Suppose Bon Temps is expected to experience zero growth during the first 3 years and then resume its steady-state growth of 4% in the fourth year. What would be its value then? What would be its expected dividend and capital gains yields in Year 1? In Year 4?\ni. Finally, assume that Bon Temps’s earnings and dividends are expected to decline at a constant rate of 4% per year, that is, g = -4%. Why would anyone be willing to buy such a stock, and at what price should it sell? What would be its dividend and capital gains yields in each year?',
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
          label: '9-23c: Bon Temps CAPM Required Return r_s',
          detail: 'Using r_RF = 3%, r_M = 8%, and beta = 1.2: market risk premium RP_M = 8% - 3% = 5%. Then r_s = 3% + 1.2(5%) = 3% + 6% = 9.00%.',
          formulaLatex: 'r_s = r_{RF} + (r_M - r_{RF})b = 3.0\\% + (8.0\\% - 3.0\\%)(1.2) = 9.00\\%',
          result: '9.00%',
        },
        {
          label: '9-23d: Constant 4% Growth Stock Price P_0',
          detail: 'With D_0 = $2.00 and g = 4%, compute D_1 = $2.00(1.04) = $2.08. Divide by (r_s - g) = 0.09 - 0.04 = 0.05: $2.08 / 0.05 = $41.60.',
          formulaLatex: '\\hat{P}_0 = \\frac{D_0(1 + g)}{r_s - g} = \\frac{\\$2.00(1.04)}{0.09 - 0.04} = \\frac{\\$2.08}{0.05} = \\$41.60',
          result: '$41.60',
        },
        {
          label: '9-23g(1): 3-Stage Supernormal Growth Price P_0',
          detail: 'Project dividends: D_1 = $2.00(1.30) = $2.60, D_2 = $2.60(1.20) = $3.12, D_3 = $3.12(1.10) = $3.432. Horizon Price at Year 3: D_4 = $3.432(1.04) = $3.56928 → P_3 = $3.56928 / (0.09 - 0.04) = $71.3856. Discount at 9%: 2.60/1.09 ($2.3853) + 3.12/1.09^2 ($2.6260) + (3.432 + 71.3856)/1.09^3 ($2.6501 + $55.1228 = $57.7729) = $62.7843 ≈ $62.78.',
          formulaLatex: '\\hat{P}_0 = \\frac{2.60}{1.09} + \\frac{3.12}{1.09^2} + \\frac{3.432 + 71.3856}{1.09^3} = 2.3853 + 2.6260 + 57.7729 = \\$62.78',
          result: '$62.78',
        },
        {
          label: '9-23g(2): Year-1 Dividend Yield Under Supernormal Growth',
          detail: 'Divide Year-1 dividend D_1 = $2.60 by intrinsic price P_0 = $62.7843: $2.60 / $62.7843 = 0.041412 = 4.14%.',
          formulaLatex: '\\text{DY}_1 = \\frac{D_1}{\\hat{P}_0} = \\frac{\\$2.60}{\\$62.7843} = 4.14\\%',
          result: '4.14%',
        },
        {
          label: '9-23h(1): Zero Growth Years 1–3 Then 4% Growth Price P_0',
          detail: 'During Years 1–3 with 0% growth: D_1 = D_2 = D_3 = $2.00. Constant 4% resumes in Year 4, so D_4 = $2.00(1.04) = $2.08 and P_3 = $2.08 / (0.09 - 0.04) = $41.60. Discount at 9%: 2.00/1.09 ($1.8349) + 2.00/1.09^2 ($1.6834) + (2.00 + 41.60)/1.09^3 ($1.5444 + $32.1228 = $33.6671) = $37.1854 ≈ $37.19.',
          formulaLatex: '\\hat{P}_0 = \\frac{2.00}{1.09} + \\frac{2.00}{1.09^2} + \\frac{2.00 + 41.60}{1.09^3} = 1.8349 + 1.6834 + 33.6671 = \\$37.19',
          result: '$37.19',
        },
        {
          label: '9-23h(2): Year-1 Capital Gains Yield Under Delayed 4% Growth',
          detail: 'First compute Year-1 Dividend Yield: DY_1 = D_1 / P_0 = $2.00 / $37.1854 = 5.3785% ≈ 5.38%. Subtract from total required return r_s = 9.00%: CGY_1 = 9.00% - 5.3785% = 3.6215% ≈ 3.62%.',
          formulaLatex: '\\text{CGY}_1 = r_s - \\frac{D_1}{\\hat{P}_0} = 9.00\\% - \\frac{\\$2.00}{\\$37.1854} = 9.00\\% - 5.38\\% = 3.62\\%',
          result: '3.62%',
        },
        {
          label: '9-23i: Declining −4% Constant Growth Stock Price P_0',
          detail: 'Compute D_1 = D_0(1 + g) = $2.00(1 - 0.04) = $1.92. Denominator = r_s - g = 0.09 - (-0.04) = 0.13. Divide $1.92 / 0.13 = $14.7692 ≈ $14.77.',
          formulaLatex: '\\hat{P}_0 = \\frac{D_0(1 + g)}{r_s - g} = \\frac{\\$2.00(1 - 0.04)}{0.09 - (-0.04)} = \\frac{\\$1.92}{0.13} = \\$14.77',
          result: '$14.77',
        },
      ],
    },
    {
      id: 'stk_p10_ddm',
      title: 'Problem 9-22(b) · Extended 5-Year Taussig Supernormal DDM',
      sourceRef: 'Brigham & Houston 15e, Ch. 9 · Problem 9-22(b)',
      difficulty: 'Challenge',
      marks: 12,
      prompt:
        '9-22(b) TAUSSIG 5-YEAR SUPERNORMAL GROWTH: Rework Problem 9-18 parts a and b (Taussig Technologies Corporation: D_0 = $1.60, r_s = 10%, g_n = 6%), assuming that TTC’s period of 20% supernormal growth is to last for 5 years rather than 2 years. Calculate the horizon price P_5, stock price today P_0, Year-1 dividend yield, and Year-1 capital gains yield.',
      parts: [
        { id: 'stk_p10_d', label: '9-22b: Extended 5-yr Taussig P_5', unit: '$', expected: 105.50, tolerance: 0.25, decimals: 2 },
        { id: 'stk_p10_e', label: '9-22b: Extended 5-yr Taussig P_0', unit: '$', expected: 75.98, tolerance: 0.2, decimals: 2 },
        { id: 'stk_p10_f', label: '9-22b: Year-1 Capital Gains Yield', unit: '%', expected: 7.47, tolerance: 0.08, decimals: 2 },
      ],
      hints: [
        'D_1..D_5 = [1.9200, 2.3040, 2.7648, 3.3178, 3.9813] → P_5 = 3.9813(1.06)/(0.10 − 0.06) = $105.50.',
        'DY_1 = D_1 / P_0 = 1.92 / 75.98 = 2.53% → CGY_1 = 10% − 2.53% = 7.47%.',
      ],
      manualFormula: 'P_5 = D_5(1+g_n)/(r_s − g_n); DY_1 + CGY_1 = r_s',
      solutionSteps: [
        {
          label: '9-22b(1): Extended 5-Year Taussig Horizon Price P_5',
          detail: 'Compound D_0 = $1.60 at 20% for 5 years: D_1 = $1.9200, D_2 = $2.3040, D_3 = $2.7648, D_4 = $3.3178, D_5 = $1.60(1.20)^5 = $3.9813. Grow D_5 by constant g_n = 6% for D_6 = $3.9813(1.06) = $4.2202, then divide by (r_s - g_n) = 0.10 - 0.06 = 0.04: $4.2202 / 0.04 = $105.5048 ≈ $105.50.',
          formulaLatex: '\\hat{P}_5 = \\frac{D_5(1 + g_n)}{r_s - g_n} = \\frac{\\$3.9813(1.06)}{0.10 - 0.06} = \\frac{\\$4.2202}{0.04} = \\$105.50',
          result: '$105.50',
        },
        {
          label: '9-22b(2): Extended 5-Year Taussig Stock Price Today P_0',
          detail: 'Discount D_1..D_5 at 10%: 1.92/1.10 ($1.7455) + 2.304/1.10^2 ($1.9041) + 2.7648/1.10^3 ($2.0772) + 3.3178/1.10^4 ($2.2661) + 3.9813/1.10^5 ($2.4721) = $10.4650 PV of dividends. Add PV(P_5) = $105.5048 / 1.10^5 = $65.5102. Total P_0 = $10.4650 + $65.5102 = $75.9751 ≈ $75.98.',
          formulaLatex: '\\hat{P}_0 = \\sum_{t=1}^{5} \\frac{D_t}{1.10^t} + \\frac{\\hat{P}_5}{1.10^5} = 10.4650 + 65.5102 = \\$75.98',
          result: '$75.98',
        },
        {
          label: '9-22b(3): Year-1 Capital Gains Yield',
          detail: 'Compute Year-1 Dividend Yield: DY_1 = D_1 / P_0 = $1.92 / $75.9751 = 2.5271% ≈ 2.53%. Since DY_1 + CGY_1 = r_s = 10.00%, subtract DY_1 from 10.00%: CGY_1 = 10.00% - 2.5271% = 7.4729% ≈ 7.47%.',
          formulaLatex: '\\text{CGY}_1 = r_s - \\frac{D_1}{\\hat{P}_0} = 10.00\\% - \\frac{\\$1.92}{\\$75.9751} = 10.00\\% - 2.53\\% = 7.47\\%',
          result: '7.47%',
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
        '9A-1 RATES OF RETURN AND EQUILIBRIUM: Stock C’s beta coefficient is b_C = 0.4, and Stock D’s is b_D = -0.5. (Stock D’s beta is negative, indicating that its return rises when returns on most other stocks fall. There are very few negative beta stocks, although collection agency stocks are sometimes cited as an example.)\na. If the risk-free rate is 7% and the required rate of return on an average stock is 11%, what are the required rates of return on Stocks C and D?\nb. For Stock C, suppose the current price, P_0, is $25.00; the next expected dividend, D_1 is $1.50; and the stock’s expected constant growth rate is 4%. Is the stock in equilibrium? Explain and describe what will happen if the stock is not in equilibrium.\n\n9A-2 EQUILIBRIUM STOCK PRICE: The risk-free rate of return, r_RF, is 6%; the required rate of return on the market, r_M, is 10%, and Upton Company’s stock has a beta coefficient of 1.5.\na. If the dividend expected during the coming year, D_1, is $2.25 and if g = a constant 5%, at what price should Upton’s stock sell?\nb. Now suppose the Federal Reserve Board increases the money supply, causing the risk-free rate to drop to 5% and r_M to fall to 9%. What would happen to Upton’s price?\nc. In addition to the change in part b, suppose investors’ risk aversion declines and this, combined with the decline in r_RF, causes r_M to fall to 8%. Now what is Upton’s price?\nd. Suppose Upton has a change in management. The new group institutes policies that increase the expected constant growth rate from 5% to 6%. Also, the new management smoothes out fluctuations in sales and profits, causing beta to decline from 1.5 to 1.3. Assume that r_RF and r_M are equal to the values in part c. After all these changes, what is its new equilibrium price? (Note: D_1 is now $2.27.)\n\n9A-3 BETA COEFFICIENTS: Suppose Chance Chemical Company’s management conducted a study and concluded that if it expands its consumer products division (which is less risky than its primary business, industrial chemicals), its beta will decline from 1.2 to 0.9. However, consumer products have a somewhat lower profit margin, and this would cause its constant growth rate in earnings and dividends to fall from 6% to 4%. The following also apply: r_M = 9%, r_RF = 6%, and D_0 = $2.00.\na. Should management expand the consumer products division? Explain.\nb. Assume all the facts given except the change in the beta coefficient. How low would the beta have to fall to cause the expansion to be a good one? (Hint: Set P̂_0 under the new policy equal to P̂_0 under the old one, and find the new beta that will produce this equality.)',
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
          label: '9A-1(a): Stock C CAPM Required Return r_C',
          detail: 'Market risk premium = r_M - r_RF = 11% - 7% = 4%. Multiply by beta b_C = 0.4 and add r_RF = 7%: r_C = 7% + 0.4(4%) = 7% + 1.6% = 8.60%. (For reference, Stock D with b_D = -0.5 has r_D = 7% - 0.5(4%) = 5.00%.)',
          formulaLatex: 'r_C = r_{RF} + (r_M - r_{RF})b_C = 7.0\\% + (11.0\\% - 7.0\\%)(0.4) = 8.60\\%',
          result: '8.60%',
        },
        {
          label: '9A-1(b): Stock C Equilibrium Price P_eq',
          detail: 'At current price $25.00, expected return r_hat_C = $1.50/$25.00 + 4% = 6% + 4% = 10.00% > r_C = 8.60%, so Stock C is undervalued and investors bid the price up until r_hat_C = 8.60%. Compute P_eq = D_1 / (r_C - g) = $1.50 / (0.086 - 0.04) = $1.50 / 0.046 = $32.6087 ≈ $32.61.',
          formulaLatex: 'P_{\\text{eq}} = \\frac{D_1}{r_C - g} = \\frac{\\$1.50}{0.086 - 0.04} = \\frac{\\$1.50}{0.046} = \\$32.61',
          result: '$32.61',
        },
        {
          label: '9A-2(a): Upton Initial Equilibrium Stock Price',
          detail: 'With r_RF = 6%, r_M = 10%, b = 1.5: r_s = 6% + 1.5(10% - 6%) = 6% + 6% = 12.0%. Divide D_1 = $2.25 by (r_s - g) = 0.12 - 0.05 = 0.07: $2.25 / 0.07 = $32.1429 ≈ $32.14.',
          formulaLatex: '\\hat{P}_0 = \\frac{D_1}{r_s - g} = \\frac{\\$2.25}{[0.06 + 1.5(0.10 - 0.06)] - 0.05} = \\frac{\\$2.25}{0.12 - 0.05} = \\$32.14',
          result: '$32.14',
        },
        {
          label: '9A-2(c): Upton Price After Fed Cut & Risk-Aversion Drop (9A-2b → 9A-2c)',
          detail: 'In 9A-2b, r_RF = 5%, r_M = 9% gives r_s = 5% + 1.5(4%) = 11% → P = $2.25/(0.11 - 0.05) = $37.50. In 9A-2c, r_M drops further to 8%, compressing RP_M to 8% - 5% = 3%: r_s = 5% + 1.5(3%) = 9.50%. Divide $2.25 / (0.095 - 0.05) = $2.25 / 0.045 = $50.00.',
          formulaLatex: '\\hat{P}_0 = \\frac{D_1}{r_s - g} = \\frac{\\$2.25}{[0.05 + 1.5(0.08 - 0.05)] - 0.05} = \\frac{\\$2.25}{0.095 - 0.05} = \\frac{\\$2.25}{0.045} = \\$50.00',
          result: '$50.00',
        },
        {
          label: '9A-2(d): Upton Price After Management Overhaul',
          detail: 'Under new management, beta drops to 1.3 (so r_s = 5% + 1.3(3%) = 8.90%), growth rises to g = 6%, and D_1 = $2.27. Divide $2.27 by (0.089 - 0.06) = 0.029: $2.27 / 0.029 = $78.2759 ≈ $78.28.',
          formulaLatex: '\\hat{P}_0 = \\frac{D_1}{r_s - g} = \\frac{\\$2.27}{[0.05 + 1.3(0.08 - 0.05)] - 0.06} = \\frac{\\$2.27}{0.089 - 0.06} = \\frac{\\$2.27}{0.029} = \\$78.28',
          result: '$78.28',
        },
        {
          label: '9A-3(b): Indifference Beta b* for Chance Chemical Expansion',
          detail: 'Old policy (b = 1.2, g = 6%): r_s = 6% + 1.2(9% - 6%) = 9.60%, D_1 = $2.00(1.06) = $2.12 → P_old = $2.12 / (0.096 - 0.06) = $2.12 / 0.036 = $58.8889. Under expansion (g = 4%, D_1 = $2.08, b = 0.9), r_s = 8.7% → P_new = $2.08/0.047 = $44.26 (reject). Set P_new(b*) = $58.8889: $2.08 / ([0.06 + 0.03 b*] - 0.04) = 58.8889 → 0.02 + 0.03 b* = 2.08 / 58.8889 = 0.035321 → b* = (0.035321 - 0.02) / 0.03 = 0.5107 ≈ 0.511.',
          formulaLatex: '\\frac{2.08}{0.06 + 0.03b^* - 0.04} = 58.8889 \\implies b^* = \\frac{(2.08 / 58.8889) - 0.02}{0.03} = \\frac{0.015321}{0.03} = 0.511',
          result: '0.511',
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
        '9-13 CONSTANT GROWTH: You are considering an investment in Justus Corporation’s stock, which is expected to pay a dividend of $2.25 a share at the end of the year (D_1 = $2.25) and has a beta of 0.9. The risk-free rate is 4.9%, and the market risk premium is 5%. Justus currently sells for $46.00 a share, and its dividend is expected to grow at some constant rate, g. Assuming the market is in equilibrium, what does the market believe will be the stock price at the end of 3 years? (That is, what is P_3?)\n\n9-21 NONCONSTANT GROWTH (Parts c, e & f — Wayne-Martin Electric Inc., D_0 = $1.75, 15% for 5 yrs then 5%, r_s = 12%, P_0 = $39.44):\nc. Calculate the expected dividend yield (D_1/P_0), capital gains yield, and total return (dividend yield plus capital gains yield) expected for 2019. (Assume that P̂_0 = P_0 and recognize that the capital gains yield is equal to the total return minus the dividend yield.) Then calculate these same three yields for 2024.\ne. Suppose your boss tells you she believes that WME’s annual growth rate will be only 12% during the next 5 years and that the firm’s long-run growth rate will be only 4%. Without doing any calculations, what general effect would these growth rate changes have on the price of WME’s stock?\nf. Suppose your boss also tells you that she regards WME as being quite risky and that she believes the required rate of return should be 14%, not 12%. Without doing any calculations, determine how the higher required rate of return would affect the price of the stock, the capital gains yield, and the dividend yield. Again, assume that the long-run growth rate is 4%. (Also calculate the revised intrinsic price P_0 under the 12% / 4% / 14% assumptions.)',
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
          label: '9-13(a): Justus CAPM Required Return r_s',
          detail: 'Apply CAPM with r_RF = 4.9%, RP_M = 5.0%, and beta = 0.9: r_s = 4.9% + 0.9(5.0%) = 4.9% + 4.5% = 9.40%.',
          formulaLatex: 'r_s = r_{RF} + b(RP_M) = 4.9\\% + 0.9(5.0\\%) = 9.40\\%',
          result: '9.40%',
        },
        {
          label: '9-13(b): Justus Implied Constant Growth Rate g',
          detail: 'In equilibrium, r_s = D_1 / P_0 + g. Compute Dividend Yield = $2.25 / $46.00 = 0.048913 (4.8913%). Subtract from r_s = 9.40%: g = 9.40% - 4.8913% = 4.5087% ≈ 4.51%.',
          formulaLatex: 'g = r_s - \\frac{D_1}{P_0} = 9.40\\% - \\frac{\\$2.25}{\\$46.00} = 9.40\\% - 4.8913\\% = 4.5087\\% \\approx 4.51\\%',
          result: '4.51%',
        },
        {
          label: '9-13(c): Justus Expected Stock Price at Year 3, P_3',
          detail: 'Grow current equilibrium price P_0 = $46.00 at implied constant growth g = 4.5087% for 3 years: $46.00 × (1.045087)^3 = $46.00 × 1.141451 = $52.5067 ≈ $52.51.',
          formulaLatex: '\\hat{P}_3 = P_0(1 + g)^3 = \\$46.00(1.045087)^3 = \\$52.5067 \\approx \\$52.51',
          result: '$52.51',
        },
        {
          label: '9-21c(1): WME 2019 (Year-1) Dividend Yield',
          detail: 'From Problem 9-21, D_1 = $1.75(1.15) = $2.0125 and baseline P_0 = $39.4378 (≈ $39.44). Divide D_1 by P_0: $2.0125 / $39.4378 = 5.1030% ≈ 5.10% (leaving CGY_1 = 12.00% - 5.10% = 6.90%).',
          formulaLatex: '\\text{DY}_{2019} = \\frac{D_1}{\\hat{P}_0} = \\frac{\\$2.0125}{\\$39.4378} = 5.10\\%',
          result: '5.10%',
        },
        {
          label: '9-21c(2): WME 2024 (Year-6) Steady-State Dividend Yield',
          detail: 'By 2024 (Year 6), WME enters permanent constant growth at g_L = 5.00%, so Capital Gains Yield equals g_L = 5.00% and total return r_s = 12.00%. Therefore, steady-state Dividend Yield = r_s - g_L = 12.00% - 5.00% = 7.00%.',
          formulaLatex: '\\text{DY}_{2024} = r_s - g_L = 12.00\\% - 5.00\\% = 7.00\\%',
          result: '7.00%',
        },
        {
          label: '9-21f: Revised WME Intrinsic Price P_0 Under 12% / 4% / 14% Assumptions',
          detail: 'Lower growth (12% for 5 yrs, 4% long-run) and higher risk (r_s = 14%) reduce P_0 and CGY while raising DY. Project revised dividends: D_1 = $1.75(1.12) = $1.9600, D_2 = $2.1952, D_3 = $2.4586, D_4 = $2.7537, D_5 = $3.0841. Horizon Price P_5 = $3.0841(1.04) / (0.14 - 0.04) = $3.2075 / 0.10 = $32.0746. Discount at 14%: PV(D_1..D_5) = 1.7193 + 1.6891 + 1.6595 + 1.6304 + 1.6018 = $8.3001; PV(P_5) = $32.0746 / 1.14^5 = $16.6586. Total P_0 = $8.3001 + $16.6586 = $24.9587 ≈ $24.96.',
          formulaLatex: '\\hat{P}_{0,\\text{new}} = \\sum_{t=1}^{5} \\frac{D_t}{1.14^t} + \\frac{\\hat{P}_{5,\\text{new}}}{1.14^5} = 8.3001 + \\frac{32.0746}{1.14^5} = 8.3001 + 16.6586 = \\$24.96',
          result: '$24.96',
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
