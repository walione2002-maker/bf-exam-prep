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
      walkthroughs: [
        {
          title: 'Intrinsic Value of Keller Medical Products Stock',
          patternTag: 'Constant Growth (D_0 → D_1)',
          sourceRef: 'Brigham & Houston 15e · Section 9-5A, Table 9.1 (pp. 327–328)',
          scenario:
            'Table 9.1 presents an analysis of Keller Medical Products’s stock. The last dividend, which was just paid, was D_0 = $1.00; the stock’s last closing price was P_0 = $20.80; and it is in equilibrium. Earnings and dividends are forecasted to grow at a constant rate of g = 4.00% per year, and the required rate of return is r_s = 9.00%. Verify Keller’s intrinsic price P̂_0, its 10-year forecast table, and how P̂_0 reacts if g changes to 5.0% or 3.0%.',
          givenTable: {
            headers: ['At end of year', 'Dividend (D_t)', 'Price (P_t)*', 'Dividend yield', 'Capital gains yield', 'Total return', 'PV of dividend at 9.0%'],
            rows: [
              ['2018', '$1.00', '$20.80', '', '', '', ''],
              ['2019', '$1.04', '$21.63', '5.0%', '4.0%', '9.0%', '$0.95'],
              ['2020', '$1.08', '$22.50', '5.0%', '4.0%', '9.0%', '$0.91'],
              ['2021', '$1.12', '$23.40', '5.0%', '4.0%', '9.0%', '$0.87'],
              ['2022', '$1.17', '$24.33', '5.0%', '4.0%', '9.0%', '$0.83'],
              ['2023', '$1.22', '$25.31', '5.0%', '4.0%', '9.0%', '$0.79'],
              ['2024', '$1.27', '$26.32', '5.0%', '4.0%', '9.0%', '$0.75'],
              ['2025', '$1.32', '$27.37', '5.0%', '4.0%', '9.0%', '$0.72'],
              ['2026', '$1.37', '$28.47', '5.0%', '4.0%', '9.0%', '$0.69'],
              ['2027', '$1.42', '$29.60', '5.0%', '4.0%', '9.0%', '$0.66'],
              ['2028', '$1.48', '$30.79', '5.0%', '4.0%', '9.0%', '$0.63'],
              ['∞', '↓', '↓', '', '', 'Sum of PVs (1 to ∞) = P_0 =', '$20.80'],
            ],
          },
          steps: [
            {
              label: 'Step 1: Convert Last Dividend D_0 Into Next Year’s Expected Dividend D_1',
              detail: 'Since D_0 = $1.00 was just paid, grow it by (1 + g) = 1.04 to obtain next year’s expected dividend (column 2, 2019).',
              formulaLatex: 'D_1 = D_0(1 + g) = \\$1.00(1.04) = \\$1.04',
              result: '$1.04',
            },
            {
              label: 'Step 2: Apply Constant Growth Valuation Formula (Eq. 9.2)',
              detail: 'Compute the spread (r_s − g) = 0.09 − 0.04 = 0.05, then divide D_1 = $1.04 by 0.05. This matches the sum of discounted dividends out to infinity ($20.80, value on 1/1/2019).',
              formulaLatex: '\\hat{P}_0 = \\frac{D_1}{r_s - g} = \\frac{\\$1.04}{0.09 - 0.04} = \\frac{\\$1.04}{0.05} = \\$20.80',
              result: '$20.80',
            },
            {
              label: 'Step 3: Project Future Price P_1 and Check Growth Sensitivity (p. 328)',
              detail: 'Under constant growth, price grows at g = 4% per year: P_1 = $20.80(1.04) = $21.63. If an analyst instead forecasted g = 5.0%, P̂_0 = $1.00(1.05)/(0.09 − 0.05) = $26.25 ("Buy"); at g = 3.0%, P̂_0 = $1.00(1.03)/(0.09 − 0.03) = $17.17 ("Sell").',
              formulaLatex: '\\hat{P}_1 = \\$20.80(1.04) = \\$21.63, \\quad \\hat{P}_0(5\\%) = \\frac{\\$1.05}{0.04} = \\$26.25, \\quad \\hat{P}_0(3\\%) = \\frac{\\$1.03}{0.06} = \\$17.17',
              result: 'P_1 = $21.63; Buy at g=5% ($26.25), Sell at g=3% ($17.17)',
            },
          ],
          finalAnswer: 'Keller Medical Products P̂_0 = $20.80 · P̂_1 = $21.63 (Hold; $26.25 at g = 5%, $17.17 at g = 3%)',
          manualFormula: 'P̂_0 = D_0(1 + g) / (r_s − g) = D_1 / (r_s − g); P̂_t = P_0(1 + g)^t',
        },
        {
          title: 'Multi-Period Dividend Stream Projection (Firm M · Figure 9.4 Step 1)',
          patternTag: 'Multi-Period DPS Projection',
          sourceRef: 'Brigham & Houston 15e · Section 9-6, Figure 9.4 (pp. 333–334)',
          scenario:
            'Firm M’s last dividend paid was D_0 = $1.00. Dividends are expected to grow at g_s = 10% during the 3-year nonconstant growth period, and then at a normal, constant rate of g_n = 4.0% after Year 3. Project the expected dividends D_1, D_2, D_3, and D_4.',
          steps: [
            {
              label: 'Step 1: Grow D_0 sequentially at g_s = 10% for Years 1–3',
              detail: 'Note that D_0 is used only to calculate D_1. Multiply each prior dividend by (1 + g_s) = 1.10.',
              formulaLatex: 'D_1 = \\$1.00(1.10) = \\$1.1000, \\quad D_2 = \\$1.1000(1.10) = \\$1.2100, \\quad D_3 = \\$1.2100(1.10) = \\$1.3310',
              result: 'D_1 = $1.1000, D_2 = $1.2100, D_3 = $1.3310',
            },
            {
              label: 'Step 2: Switch to Normal Constant Growth g_n = 4% for Year 4',
              detail: 'Once the 3-year nonconstant phase ends, multiply D_3 by (1 + g_n) = 1.04 to obtain D_4.',
              formulaLatex: 'D_4 = D_3(1 + g_n) = \\$1.3310(1.04) = \\$1.3842',
              result: 'D_4 = $1.3842',
            },
          ],
          finalAnswer: 'D_1 = $1.1000 · D_2 = $1.2100 · D_3 = $1.3310 · D_4 = $1.3842',
          manualFormula: 'D_t = D_{t-1}(1 + g_t)',
        },
        {
          title: 'Zero-Growth Stock (Eq. 9.5) & Why g ≥ r_s Fails (Sec. 9-5D)',
          patternTag: 'Zero Growth & Model Limits',
          sourceRef: 'Brigham & Houston 15e · Section 9-5D & SelfTest (pp. 330–331)',
          scenario:
            'Inline SelfTest (p. 331): Firm A is expected to pay a dividend of $1.00 at the end of the year. The required rate of return is r_s = 11%. Other things held constant, what would the stock’s price be if the growth rate was 5%? What if g was 0%? Also check Keller’s case (p. 330) where D_0 = $1.00, r_s = 9.0%, and forecasted growth g = 10% (> r_s).',
          steps: [
            {
              label: 'Step 1: Firm A With Constant Growth g = 5%',
              detail: 'Because D_1 = $1.00 is expected at the end of the year, plug directly into Eq. 9.2.',
              formulaLatex: '\\hat{P}_0(g=5\\%) = \\frac{D_1}{r_s - g} = \\frac{\\$1.00}{0.11 - 0.05} = \\frac{\\$1.00}{0.06} = \\$16.67',
              result: '$16.67',
            },
            {
              label: 'Step 2: Firm A With Zero Growth g = 0% (Eq. 9.5 Perpetuity)',
              detail: 'Setting g = 0 reduces Eq. 9.2 to the Chapter 5 perpetuity formula P̂_0 = D / r_s.',
              formulaLatex: '\\hat{P}_0(g=0\\%) = \\frac{D}{r_s} = \\frac{\\$1.00}{0.11} = \\$9.09',
              result: '$9.09',
            },
            {
              label: 'Step 3: Invalid Condition When g > r_s (Keller, p. 330)',
              detail: 'If Keller’s forecasted growth rate were g = 10% (> r_s = 9.0%), D_1 = $1.00(1.10) = $1.10 and Eq. 9.2 gives a negative $110.00 — nonsense because stocks cannot have negative prices (and the true infinite PV sum diverges to +∞). If g = r_s, the denominator is zero (undefined).',
              formulaLatex: '\\hat{P}_0(g=10\\%) = \\frac{\\$1.00(1.10)}{0.09 - 0.10} = \\frac{\\$1.10}{-0.01} = -\\$110.00 \\;\\text{(nonsense!)}',
              result: '−$110.00 (invalid; requires r_s > g)',
            },
          ],
          finalAnswer: 'Firm A: $16.67 (g = 5%) vs. $9.09 (g = 0%) · Keller g = 10% > 9%: −$110.00 (nonsense)',
          manualFormula: 'Zero growth: P̂_0 = D / r_s; Constant growth valid ONLY when r_s > g',
        },
        {
          title: 'Declining (Negative) Growth Stock Valuation (Bon Temps · 9-23c & i)',
          patternTag: 'Negative Constant Growth',
          sourceRef: 'Brigham & Houston 15e · Integrated Case 9-23(c, d, i) (p. 348)',
          scenario:
            'Bon Temps has a beta of 1.2, r_RF = 3%, and r_M = 8% (giving r_s = 9.00%). Its last dividend paid yesterday was D_0 = $2.00. Suppose Bon Temps’s earnings and dividends are expected to decline at a constant rate of 4% per year, that is, g = −4%. Find its stock price and annual dividend and capital gains yields.',
          steps: [
            {
              label: 'Step 1: Compute CAPM Required Return r_s and Shrinking Dividend D_1',
              detail: 'From part c, r_s = 3% + (8% − 3%)(1.2) = 9.00%. Multiply D_0 = $2.00 by (1 + g) = (1 − 0.04) = 0.96 to get D_1 = $1.92.',
              formulaLatex: 'r_s = 3\\% + (8\\% - 3\\%)(1.2) = 9.00\\%, \\qquad D_1 = \\$2.00(1 - 0.04) = \\$1.92',
              result: 'r_s = 9.00%, D_1 = $1.92',
            },
            {
              label: 'Step 2: Watch the Double Negative in (r_s − g)',
              detail: 'Subtracting a negative growth rate adds |g|: 0.09 − (−0.04) = 0.13. Divide D_1 = $1.92 by 0.13 to get $14.7692 ≈ $14.77.',
              formulaLatex: '\\hat{P}_0 = \\frac{D_0(1 + g)}{r_s - g} = \\frac{\\$2.00(1 - 0.04)}{0.09 - (-0.04)} = \\frac{\\$1.92}{0.13} = \\$14.77',
              result: '$14.77',
            },
            {
              label: 'Step 3: Verify Dividend Yield & Capital Gains Yield',
              detail: 'Investors buy a declining-growth stock because the 13.00% dividend yield more than offsets the −4.00% expected capital loss, still delivering the competitive 9.00% required return.',
              formulaLatex: '\\text{DY} = \\frac{\\$1.92}{\\$14.7692} = 13.00\\%, \\quad \\text{CGY} = -4.00\\%, \\quad \\text{Total} = 13.00\\% + (-4.00\\%) = 9.00\\%',
              result: 'DY = 13.00%, CGY = −4.00%',
            },
          ],
          finalAnswer: 'P̂_0 = $14.77 · DY = 13.00% · CGY = −4.00% · Total = 9.00%',
          manualFormula: 'P̂_0 = D_0(1 − |g|) / (r_s + |g|)',
        },
      ],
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
        numericals: [
          {
            id: 'stk_c1_num',
            title: 'Problem 9-1 · Weston Corporation DPS Calculation',
            sourceRef: 'Brigham & Houston 15e · Problem 9-1 (p. 344)',
            difficulty: 'Core',
            marks: 5,
            patternTag: 'Multi-Period DPS Projection',
            matchedExampleIndex: 1,
            prompt:
              '9-1 DPS CALCULATION: Weston Corporation just paid a dividend of $1.00 a share (i.e., D_0 = $1.00). The dividend is expected to grow 12% a year for the next 3 years and then at 5% a year thereafter. What is the expected dividend per share for each of the next 5 years?',
            parts: [
              { id: 'd1', label: 'D_1 (Year 1 dividend)', unit: '$', expected: 1.12, tolerance: 0.02, decimals: 2 },
              { id: 'd2', label: 'D_2 (Year 2 dividend)', unit: '$', expected: 1.25, tolerance: 0.02, decimals: 2 },
              { id: 'd3', label: 'D_3 (Year 3 dividend)', unit: '$', expected: 1.4, tolerance: 0.02, decimals: 2 },
              { id: 'd4', label: 'D_4 (Year 4 dividend)', unit: '$', expected: 1.48, tolerance: 0.02, decimals: 2 },
              { id: 'd5', label: 'D_5 (Year 5 dividend)', unit: '$', expected: 1.55, tolerance: 0.02, decimals: 2 },
            ],
            hints: [
              'Compound D_0 = $1.00 at 12% for Years 1, 2, and 3: D_t = D_{t-1}(1.12).',
              'Switch to 5% growth starting in Year 4: D_4 = D_3(1.05), D_5 = D_4(1.05). Keep unrounded intermediates!',
            ],
            manualFormula: 'D_t = D_{t-1}(1 + g_t)',
            solutionSteps: [
              {
                label: 'Step 1: Project Years 1–3 at 12% Growth',
                detail: 'Keep full precision while chaining from D_0 = $1.00: D_1 = $1.1200, D_2 = $1.2544, D_3 = $1.4049.',
                formulaLatex: 'D_1 = \\$1.00(1.12) = \\$1.1200, \\quad D_2 = \\$1.12(1.12) = \\$1.2544, \\quad D_3 = \\$1.2544(1.12) = \\$1.4049',
                result: 'D_1 = $1.12, D_2 = $1.25, D_3 = $1.40',
              },
              {
                label: 'Step 2: Project Years 4–5 at 5% Constant Growth',
                detail: 'Multiply unrounded D_3 = $1.404928 by 1.05 to get D_4 = $1.4752, and by 1.05 again to get D_5 = $1.5489.',
                formulaLatex: 'D_4 = \\$1.4049(1.05) = \\$1.4752 \\approx \\$1.48, \\quad D_5 = \\$1.4752(1.05) = \\$1.5489 \\approx \\$1.55',
                result: 'D_4 = $1.48, D_5 = $1.55',
              },
            ],
          },
          {
            id: 'stk_c1_num_2',
            title: 'Problem 9-2 · Tresnan Brothers Constant Growth Valuation',
            sourceRef: 'Brigham & Houston 15e · Problem 9-2 (p. 344 · App. B Verified)',
            difficulty: 'Core',
            marks: 4,
            patternTag: 'Constant Growth (D_1 Given)',
            matchedExampleIndex: 0,
            prompt:
              '9-2 CONSTANT GROWTH VALUATION: Tresnan Brothers is expected to pay a $1.80 per share dividend at the end of the year (i.e., D_1 = $1.80). The dividend is expected to grow at a constant rate of 4% a year. The required rate of return on the stock, r_s, is 10%. What is the stock’s current value per share?',
            parts: [
              { id: 'p0', label: 'Current stock value P̂_0', unit: '$', expected: 30.0, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'D_1 = $1.80 is already given at Year 1 — do NOT multiply by 1.04!',
            ],
            manualFormula: 'P̂_0 = D_1 / (r_s − g)',
            solutionSteps: [
              {
                label: 'Apply Constant Growth Valuation Formula (Eq. 9.2)',
                detail: 'Since D_1 = $1.80 is already next year’s expected dividend, divide directly by (r_s − g) = 0.10 − 0.04 = 0.06.',
                formulaLatex: '\\hat{P}_0 = \\frac{D_1}{r_s - g} = \\frac{\\$1.80}{0.10 - 0.04} = \\frac{\\$1.80}{0.06} = \\$30.00',
                result: '$30.00',
              },
            ],
          },
          {
            id: 'stk_c1_num_3',
            title: 'Problem 9-11 · Constant Growth Expected Price P_4',
            sourceRef: 'Brigham & Houston 15e · Problem 9-11 (p. 345)',
            difficulty: 'Exam Level',
            marks: 6,
            patternTag: 'Constant Growth & Future Price',
            matchedExampleIndex: 0,
            prompt:
              '9-11 VALUATION OF A CONSTANT GROWTH STOCK: A stock is expected to pay a dividend of $2.75 at the end of the year (i.e., D_1 = $2.75), and it should continue to grow at a constant rate of 5% a year. If its required return is 15%, what is the stock’s expected price 4 years from today?',
            parts: [
              { id: 'p0', label: 'Intermediate: Current price P̂_0', unit: '$', expected: 27.5, tolerance: 0.05, decimals: 2 },
              { id: 'p4', label: 'Expected price 4 years from today P̂_4', unit: '$', expected: 33.43, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'First find P̂_0 = D_1 / (r_s − g) = $2.75 / (0.15 − 0.05).',
              'For a constant-growth stock, price grows at g = 5% every year: P̂_4 = P̂_0(1 + g)^4.',
            ],
            manualFormula: 'P̂_0 = D_1 / (r_s − g); P̂_4 = P̂_0(1 + g)^4',
            solutionSteps: [
              {
                label: 'Step 1: Find Today’s Intrinsic Value P̂_0',
                detail: 'D_1 = $2.75 is already at t = 1. Divide by (0.15 − 0.05) = 0.10 to get $27.50.',
                formulaLatex: '\\hat{P}_0 = \\frac{D_1}{r_s - g} = \\frac{\\$2.75}{0.15 - 0.05} = \\$27.50',
                result: '$27.50',
              },
              {
                label: 'Step 2: Escalate Price 4 Years at g = 5%',
                detail: 'Multiply $27.50 by (1.05)^4 = 1.215506 to get $33.4264 ≈ $33.43. (Check via D_5/(r_s − g) = $2.75(1.05)^4 / 0.10 = $33.43.)',
                formulaLatex: '\\hat{P}_4 = \\hat{P}_0(1 + g)^4 = \\$27.50(1.05)^4 = \\$33.4264 \\approx \\$33.43',
                result: '$33.43',
              },
            ],
          },
          {
            id: 'stk_c1_num_4',
            title: 'Problem 9-10 · Maxwell Mining Declining Growth Stock',
            sourceRef: 'Brigham & Houston 15e · Problem 9-10 (p. 345 · App. B Verified)',
            difficulty: 'Exam Level',
            marks: 5,
            patternTag: 'Negative Constant Growth',
            matchedExampleIndex: 3,
            prompt:
              '9-10 VALUATION OF A DECLINING GROWTH STOCK: Maxwell Mining Company’s ore reserves are being depleted, so its sales are falling. Also, because its pit is getting deeper each year, its costs are rising. As a result, the company’s earnings and dividends are declining at the constant rate of 6% per year. If D_0 = $3 and r_s = 10%, what is the value of Maxwell Mining’s stock?',
            parts: [
              { id: 'p0', label: 'Maxwell Mining stock value P̂_0', unit: '$', expected: 17.63, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'D_1 = $3.00(1 − 0.06) = $2.82.',
              'Watch the sign in the denominator: r_s − g = 0.10 − (−0.06) = 0.16!',
            ],
            manualFormula: 'P̂_0 = D_0(1 + g) / (r_s − g) with g = −0.06',
            solutionSteps: [
              {
                label: 'Step 1: Compute Shrinking Dividend D_1',
                detail: 'Since D_0 = $3.00 declines at 6%, D_1 = $3.00(1 − 0.06) = $2.82.',
                formulaLatex: 'D_1 = D_0(1 + g) = \\$3.00(0.94) = \\$2.82',
                result: '$2.82',
              },
              {
                label: 'Step 2: Apply Eq. 9.2 With Negative g',
                detail: 'Denominator = 0.10 − (−0.06) = 0.16. Divide $2.82 by 0.16 to obtain $17.625 ≈ $17.63.',
                formulaLatex: '\\hat{P}_0 = \\frac{\\$2.82}{0.10 - (-0.06)} = \\frac{\\$2.82}{0.16} = \\$17.625 \\approx \\$17.63',
                result: '$17.63',
              },
            ],
          },
          {
            id: 'stk_c1_num_5',
            title: 'Problem 9-12 · Mather Company Growth Sensitivity & g ≥ r_s',
            sourceRef: 'Brigham & Houston 15e · Problem 9-12 (p. 345 · App. B Verified)',
            difficulty: 'Challenge',
            marks: 10,
            patternTag: 'Zero Growth & Model Limits',
            matchedExampleIndex: 2,
            prompt:
              '9-12 VALUATION OF A CONSTANT GROWTH STOCK: Investors require an 8% rate of return on Mather Company’s stock (i.e., r_s = 8%).\na. What is its value if the previous dividend was D_0 = $1.25 and investors expect dividends to grow at a constant annual rate of (1) −2%, (2) 0%, (3) 3%, or (4) 5%?\nb. Using data from part a, what would the Gordon (constant growth) model value be if the required rate of return was 8% and the expected growth rate was (1) 8% or (2) 12%? Are these reasonable results? Explain.\nc. Is it reasonable to think that a constant growth stock could have g > r_s? Why or why not?',
            parts: [
              { id: 'a1', label: 'a(1). Value at g = −2%', unit: '$', expected: 12.25, tolerance: 0.05, decimals: 2 },
              { id: 'a2', label: 'a(2). Value at g = 0%', unit: '$', expected: 15.63, tolerance: 0.05, decimals: 2 },
              { id: 'a3', label: 'a(3). Value at g = 3%', unit: '$', expected: 25.75, tolerance: 0.05, decimals: 2 },
              { id: 'a4', label: 'a(4). Value at g = 5%', unit: '$', expected: 43.75, tolerance: 0.05, decimals: 2 },
              { id: 'b2', label: 'b(2). Gordon formula result at g = 12% (nonsense negative $)', unit: '$', expected: -35.0, tolerance: 0.1, decimals: 2 },
            ],
            hints: [
              'Always update D_1 = $1.25(1 + g) for each growth rate before dividing by (0.08 − g).',
              'Part b(1) (g = 8%): dividing by zero is Undefined! Part b(2) (g = 12%): negative price is mathematically produced but economically nonsense.',
            ],
            manualFormula: 'P̂_0 = D_0(1 + g) / (r_s − g), valid only for r_s > g',
            solutionSteps: [
              {
                label: 'a(1). g = −2% (Declining Growth)',
                detail: 'D_1 = $1.25(0.98) = $1.225; denominator = 0.08 − (−0.02) = 0.10.',
                formulaLatex: '\\hat{P}_0 = \\frac{\\$1.25(0.98)}{0.08 - (-0.02)} = \\frac{\\$1.225}{0.10} = \\$12.25',
                result: '$12.25',
              },
              {
                label: 'a(2). g = 0% (Zero Growth Perpetuity)',
                detail: 'D_1 = $1.25(1.00) = $1.25; denominator = 0.08 − 0 = 0.08.',
                formulaLatex: '\\hat{P}_0 = \\frac{\\$1.25}{0.08} = \\$15.625 \\approx \\$15.63',
                result: '$15.63',
              },
              {
                label: 'a(3). g = 3% (Moderate Growth)',
                detail: 'D_1 = $1.25(1.03) = $1.2875; denominator = 0.08 − 0.03 = 0.05.',
                formulaLatex: '\\hat{P}_0 = \\frac{\\$1.25(1.03)}{0.08 - 0.03} = \\frac{\\$1.2875}{0.05} = \\$25.75',
                result: '$25.75',
              },
              {
                label: 'a(4). g = 5% (Higher Constant Growth)',
                detail: 'D_1 = $1.25(1.05) = $1.3125; denominator = 0.08 − 0.05 = 0.03.',
                formulaLatex: '\\hat{P}_0 = \\frac{\\$1.25(1.05)}{0.08 - 0.05} = \\frac{\\$1.3125}{0.03} = \\$43.75',
                result: '$43.75',
              },
              {
                label: 'b(1) & b(2). Gordon Formula at g = 8% and g = 12% (Invalid Cases)',
                detail: 'At g = 8%, r_s − g = 0, so P̂_0 = $1.35 / 0 is Undefined (infinite). At g = 12%, P̂_0 = $1.25(1.12)/(0.08 − 0.12) = $1.40 / (−0.04) = −$35.00, which is nonsense — neither an infinite nor a negative stock price is economically possible.',
                formulaLatex: 'g=8\\%: \\frac{\\$1.35}{0} = \\text{Undefined}, \\qquad g=12\\%: \\frac{\\$1.40}{-0.04} = -\\$35.00 \\;\\text{(nonsense)}',
                result: 'b(1): Undefined · b(2): −$35.00 (nonsense)',
              },
              {
                label: 'c. Why a Constant Growth Stock Cannot Have g > r_s Forever',
                detail: 'No. If dividends grew faster than investors’ discount rate forever, each future dividend’s present value would be larger than the last, so the infinite PV series would diverge to infinity. High-growth firms can have g > r_s temporarily (nonconstant growth), never perpetually.',
              },
            ],
          },
        ],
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
      walkthroughs: [
        {
          title: 'Yield Decomposition & Next Year’s Price (Keller Medical Products)',
          patternTag: 'Yield Decomposition & P_1',
          sourceRef: 'Brigham & Houston 15e · Section 9-5A, Table 9.1 & SelfTest (pp. 326–328)',
          scenario:
            'Using Keller Medical Products (D_0 = $1.00, P_0 = $20.80, g = 4.00%), decompose expected total return into Dividend Yield and Capital Gains Yield, and find expected stock price P̂_1. (Also verify the Sec. 9-5 inline SelfTest: D_1 = $2.00, g = 6%, P_0 = $40.00.)',
          steps: [
            {
              label: 'Step 1: Compute Dividend Yield and Expected Capital Gains Yield',
              detail: 'First find D_1 = D_0(1 + g) = $1.00(1.04) = $1.04. Dividend Yield = $1.04 / $20.80 = 5.00%, and Capital Gains Yield = g = 4.00%. Their sum equals r̂_s = 9.00%.',
              formulaLatex: '\\hat{r}_s = \\frac{D_1}{P_0} + g = \\frac{\\$1.04}{\\$20.80} + 4.00\\% = 5.00\\% + 4.00\\% = 9.00\\%',
              result: 'DY = 5.00%, CGY = 4.00%, Total = 9.00%',
            },
            {
              label: 'Step 2: Project Expected Stock Price P̂_1 and Verify Capital Gains Yield',
              detail: 'Under constant growth, price escalates at g = 4%: P̂_1 = $20.80(1.04) = $21.632 ≈ $21.63. Capital gain = $21.63 − $20.80 = $0.83, and $0.83 / $20.80 = 4.0%. (Quick check on Sec. 9-5 SelfTest: $2.00/$40.00 = 5% DY, 6% CGY, 11% total.)',
              formulaLatex: '\\hat{P}_1 = P_0(1 + g) = \\$20.80(1.04) = \\$21.63, \\qquad \\text{CGY} = \\frac{\\$21.63 - \\$20.80}{\\$20.80} = 4.0\\%',
              result: '$21.63 (CGY = 4.0%)',
            },
          ],
          finalAnswer: 'Keller: DY = 5.00% · CGY = 4.00% · r̂_s = 9.00% · P̂_1 = $21.63',
          manualFormula: 'r̂_s = D_1 / P_0 + g; P̂_1 = P_0(1 + g)',
        },
        {
          title: 'Solving Implied Growth g & Future Price P̂_5 (ST-2 · Fletcher Company)',
          patternTag: 'Implied Growth & Future Price P_t',
          sourceRef: 'Brigham & Houston 15e · Ch 9 ST-2 (p. 343 · App. A p. A-12 Verified)',
          scenario:
            'ST-2 CONSTANT GROWTH STOCK VALUATION: Fletcher Company’s current stock price is $36.00, its last dividend was $2.40, and its required rate of return is 12%. If dividends are expected to grow at a constant rate, g, in the future, and if r_s is expected to remain at 12%, what is Fletcher’s expected stock price 5 years from now?',
          steps: [
            {
              label: 'Step 1: Solve for Implied Constant Growth Rate g',
              detail: 'Because D_1 is unknown while D_0 = $2.40 is known, substitute D_0(1 + g) into Eq. 9.2 and solve algebraically.',
              formulaLatex: '\\$36 = \\frac{\\$2.40(1 + g)}{0.12 - g} \\implies \\$4.32 - \\$36g = \\$2.40 + \\$2.40g \\implies \\$38.4g = \\$1.92 \\implies g = 5\\%',
              result: 'g = 5.00%',
            },
            {
              label: 'Step 2: Project Expected Stock Price 5 Years From Now (P̂_5)',
              detail: 'Use constant growth P̂_5 = D_0(1 + g)^6 / (r_s − g), or equivalently escalate today’s price at g: P̂_5 = P_0(1 + g)^5.',
              formulaLatex: '\\hat{P}_5 = \\frac{\\$2.40(1.05)^6}{0.12 - 0.05} = \\$36(1.05)^5 = \\$45.95',
              result: '$45.95',
            },
          ],
          finalAnswer: 'g = 5.00% · P̂_5 = $45.95',
          manualFormula: 'g = (P_0 r_s − D_0) / (P_0 + D_0) [or r_s − D_1/P_0 if D_1 known]; P̂_t = P_0(1 + g)^t',
        },
        {
          title: 'Future Prices & Yield Shift Over Time (ST-3 · Snyder Computers)',
          patternTag: 'Yield Shift & Holding-Period PV',
          sourceRef: 'Brigham & Houston 15e · Ch 9 ST-3 (p. 343 · App. A p. A-13 Verified)',
          scenario:
            'ST-3 NONCONSTANT GROWTH STOCK VALUATION: Snyder Computers Inc. is experiencing rapid growth. Earnings and dividends are expected to grow at a rate of 15% during the next 2 years, at 13% the following year, and at a constant rate of 6% during Year 4 and thereafter. Its last dividend was $1.15, and its required rate of return is 12%.\na. Calculate the value of the stock today.\nb. Calculate P̂_1 and P̂_2.\nc. Calculate the dividend and capital gains yields for Years 1, 2, and 3.',
          givenTable: {
            headers: ['Year', 'Dividend Yield', 'Capital Gains Yield', 'Total Return'],
            rows: [
              ['1', '$1.3225 / $25.23 ≈ 5.24%', '($26.93 − $25.23) / $25.23 ≈ 6.74%', '≈ 12%'],
              ['2', '$1.5209 / $26.93 ≈ 5.65%', '($28.64 − $26.93) / $26.93 ≈ 6.35%', '≈ 12%'],
              ['3', '$1.7186 / $28.64 ≈ 6.00%', '($30.36 − $28.64) / $28.64 ≈ 6.00%', '≈ 12%'],
            ],
          },
          steps: [
            {
              label: 'Step 1 (a): Dividends, Horizon Price P̂_3, and Today’s Value P̂_0',
              detail: 'D_1 = $1.15(1.15) = $1.3225; D_2 = $1.3225(1.15) = $1.5209; D_3 = $1.5209(1.13) = $1.7186. PV(D_1..D_3) = $1.1808 + $1.2125 + $1.2233 = $3.6166 ≈ $3.62. Horizon P̂_3 = $1.7186(1.06)/(0.12 − 0.06) = $30.36; PV(P̂_3) = $30.36/1.12^3 = $21.61. Total P̂_0 = $3.62 + $21.61 = $25.23.',
              formulaLatex: '\\hat{P}_3 = \\frac{\\$1.7186(1.06)}{0.12 - 0.06} = \\$30.36, \\qquad \\hat{P}_0 = \\$3.62 + \\frac{\\$30.36}{1.12^3} = \\$25.23',
              result: 'P̂_3 = $30.36 · P̂_0 = $25.23',
            },
            {
              label: 'Step 2 (b): Discount Remaining Dividends + Sale Price for P̂_1 and P̂_2',
              detail: 'Every future price equals the PV of remaining dividends plus future sale price P̂_3 (holding-period PV split!).',
              formulaLatex: '\\hat{P}_1 = \\frac{\\$1.5209}{1.12} + \\frac{\\$1.7186 + \\$30.36}{1.12^2} = \\$26.93, \\qquad \\hat{P}_2 = \\frac{\\$1.7186 + \\$30.36}{1.12} = \\$28.64',
              result: 'P̂_1 = $26.93 · P̂_2 = $28.64',
            },
            {
              label: 'Step 3 (c): Observe Dividend Yield Rising & Capital Gains Yield Falling',
              detail: 'As supernormal growth fades toward 6%, DY rises from 5.24% to 6.00% and CGY falls to g = 6.00%, summing to r_s = 12% every year. (Note: using unrounded intermediates gives Yr 1 CGY = 6.76%, matching 12.00% − 5.24%.)',
              formulaLatex: '\\text{DY}_t = \\frac{D_t}{\\hat{P}_{t-1}}, \\qquad \\text{CGY}_t = \\frac{\\hat{P}_t - \\hat{P}_{t-1}}{\\hat{P}_{t-1}}, \\qquad \\text{DY}_t + \\text{CGY}_t = 12\\%',
              result: 'Yr 3 steady state: DY = 6.00%, CGY = 6.00%',
            },
          ],
          finalAnswer: 'P̂_0 = $25.23 · P̂_1 = $26.93 · P̂_2 = $28.64 · P̂_3 = $30.36 · Steady-State Yields = 6% + 6%',
          manualFormula: 'P̂_t = PV of future D_{t+1..N} + PV of P̂_N; DY_t = D_t / P̂_{t-1}',
        },
      ],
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
        numericals: [
          {
            id: 'stk_c2_num',
            title: 'Problem 9-3 · Holtzman Clothiers Expected Price & Required Return',
            sourceRef: 'Brigham & Houston 15e · Problem 9-3 (p. 344)',
            difficulty: 'Core',
            marks: 5,
            patternTag: 'Yield Decomposition & P_1',
            matchedExampleIndex: 0,
            prompt:
              '9-3 CONSTANT GROWTH VALUATION: Holtzman Clothiers’s stock currently sells for $38.00 a share. It just paid a dividend of $2.00 a share (i.e., D_0 = $2.00). The dividend is expected to grow at a constant rate of 5% a year. What stock price is expected 1 year from now? What is the required rate of return?',
            parts: [
              { id: 'p1', label: 'Expected stock price 1 year from now P̂_1', unit: '$', expected: 39.9, tolerance: 0.05, decimals: 2 },
              { id: 'rs', label: 'Required rate of return r_s', unit: '%', expected: 10.53, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'P̂_1 = P_0(1 + g) = $38.00(1.05).',
              'Compute D_1 = $2.00(1.05) = $2.10 BEFORE dividing by P_0 = $38.00!',
            ],
            manualFormula: 'P̂_1 = P_0(1 + g); r_s = D_1 / P_0 + g',
            solutionSteps: [
              {
                label: 'Step 1: Expected Price at Year 1 (P̂_1)',
                detail: 'Under constant growth g = 5%, stock price grows at g each year.',
                formulaLatex: '\\hat{P}_1 = P_0(1 + g) = \\$38.00(1.05) = \\$39.90',
                result: '$39.90',
              },
              {
                label: 'Step 2: Required Rate of Return (r_s)',
                detail: 'In equilibrium, r_s = D_1/P_0 + g. Convert D_0 = $2.00 to D_1 = $2.10, find DY = $2.10/$38.00 = 5.5263%, and add g = 5.00%.',
                formulaLatex: 'r_s = \\frac{\\$2.00(1.05)}{\\$38.00} + 0.05 = 0.055263 + 0.05 = 10.5263\\% \\approx 10.53\\%',
                result: '10.53%',
              },
            ],
          },
          {
            id: 'stk_c2_num_2',
            title: 'Problem 9-23(c–e) · Bon Temps Constant Growth Price, Yields & r̂_s',
            sourceRef: 'Brigham & Houston 15e · Integrated Case 9-23(c, d, e) (p. 348)',
            difficulty: 'Core',
            marks: 8,
            patternTag: 'Yield Decomposition & P_1',
            matchedExampleIndex: 0,
            prompt:
              '9-23 STOCK VALUATION (Mutual of Chicago Insurance Company — Bon Temps Company): To illustrate the common stock valuation process, Balik and Kiefer have asked you to analyze the Bon Temps Company, an employment agency that supplies word-processor operators and computer programmers to businesses with temporarily heavy workloads.\nc. Assume that Bon Temps has a beta coefficient of 1.2, that the risk-free rate (the yield on T-bonds) is 3%, and that the required rate of return on the market is 8%. What is Bon Temps’s required rate of return?\nd. Assume that Bon Temps is a constant growth company whose last dividend (D_0, which was paid yesterday) was $2.00 and whose dividend is expected to grow indefinitely at a 4% rate.\n  1. What is the firm’s expected dividend stream over the next 3 years?\n  2. What is its current stock price?\n  3. What is the stock’s expected value 1 year from now?\n  4. What are the expected dividend yield, capital gains yield, and total return during the first year?\ne. Now assume that the stock is currently selling at $40.00. What is its expected rate of return?',
            parts: [
              { id: 'c_rs', label: 'c. Required return r_s (CAPM)', unit: '%', expected: 9.0, tolerance: 0.05, decimals: 2 },
              { id: 'd2_p0', label: 'd(2). Current stock price P̂_0', unit: '$', expected: 41.6, tolerance: 0.05, decimals: 2 },
              { id: 'd3_p1', label: 'd(3). Expected value 1 year from now P̂_1', unit: '$', expected: 43.26, tolerance: 0.05, decimals: 2 },
              { id: 'd4_dy', label: 'd(4). First-year dividend yield', unit: '%', expected: 5.0, tolerance: 0.05, decimals: 2 },
              { id: 'd4_cgy', label: 'd(4). First-year capital gains yield', unit: '%', expected: 4.0, tolerance: 0.05, decimals: 2 },
              { id: 'e_rhat', label: 'e. Expected return r̂_s if P_0 = $40.00', unit: '%', expected: 9.2, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'CAPM: r_s = 3% + (8% − 3%)(1.2) = 9.00%.',
              'd(1): D_1 = $2.08, D_2 = $2.1632, D_3 = $2.2497. Part e uses D_1 = $2.08 over P_0 = $40.00 + 4%.',
            ],
            manualFormula: 'r_s = r_RF + (r_M − r_RF)b; P̂_0 = D_1/(r_s − g); r̂_s = D_1/P_0 + g',
            solutionSteps: [
              {
                label: 'c. Bon Temps CAPM Required Return',
                detail: 'Market risk premium = 8% − 3% = 5%. Multiply by beta 1.2 and add r_RF = 3%.',
                formulaLatex: 'r_s = 3\\% + (8\\% - 3\\%)(1.2) = 9.00\\%',
                result: '9.00%',
              },
              {
                label: 'd(1)–d(3). Expected Dividends D_1..D_3, Price P̂_0, and Price P̂_1',
                detail: 'D_1 = $2.00(1.04) = $2.08; D_2 = $2.08(1.04) = $2.1632 ($2.16); D_3 = $2.1632(1.04) = $2.2497 ($2.25). P̂_0 = $2.08/(0.09 − 0.04) = $41.60. P̂_1 = $41.60(1.04) = $43.264 ≈ $43.26.',
                formulaLatex: '\\hat{P}_0 = \\frac{\\$2.08}{0.09 - 0.04} = \\$41.60, \\qquad \\hat{P}_1 = \\$41.60(1.04) = \\$43.26',
                result: 'D_1=$2.08, D_2=$2.16, D_3=$2.25; P̂_0=$41.60; P̂_1=$43.26',
              },
              {
                label: 'd(4). First-Year Dividend Yield, Capital Gains Yield & Total Return',
                detail: 'DY = $2.08/$41.60 = 5.00%; CGY = ($43.264 − $41.60)/$41.60 = 4.00%; Total = 5.00% + 4.00% = 9.00%.',
                formulaLatex: '\\text{DY} = 5.00\\%, \\quad \\text{CGY} = 4.00\\%, \\quad \\text{Total Return} = 9.00\\%',
                result: '5.00% + 4.00% = 9.00%',
              },
              {
                label: 'e. Expected Return If Selling at $40.00',
                detail: 'Use Eq. 9.3 with D_1 = $2.08 and P_0 = $40.00: DY = $2.08/$40.00 = 5.20%, plus g = 4.00% = 9.20%.',
                formulaLatex: '\\hat{r}_s = \\frac{\\$2.08}{\\$40.00} + 4.00\\% = 5.20\\% + 4.00\\% = 9.20\\%',
                result: '9.20%',
              },
            ],
          },
          {
            id: 'stk_c2_num_3',
            title: 'Problem 9-13 · Justus Corporation Equilibrium Future Price P̂_3',
            sourceRef: 'Brigham & Houston 15e · Problem 9-13 (p. 345)',
            difficulty: 'Exam Level',
            marks: 7,
            patternTag: 'Implied Growth & Future Price P_t',
            matchedExampleIndex: 1,
            prompt:
              '9-13 CONSTANT GROWTH: You are considering an investment in Justus Corporation’s stock, which is expected to pay a dividend of $2.25 a share at the end of the year (D_1 = $2.25) and has a beta of 0.9. The risk-free rate is 4.9%, and the market risk premium is 5%. Justus currently sells for $46.00 a share, and its dividend is expected to grow at some constant rate, g. Assuming the market is in equilibrium, what does the market believe will be the stock price at the end of 3 years? (That is, what is P̂_3?)',
            parts: [
              { id: 'rs', label: 'Intermediate: CAPM required return r_s', unit: '%', expected: 9.4, tolerance: 0.05, decimals: 2 },
              { id: 'g', label: 'Intermediate: Implied growth rate g', unit: '%', expected: 4.51, tolerance: 0.05, decimals: 2 },
              { id: 'p3', label: 'Expected stock price at Year 3, P̂_3', unit: '$', expected: 52.51, tolerance: 0.1, decimals: 2 },
            ],
            hints: [
              'CAPM gives r_s = 4.9% + 0.9(5%) = 9.40%. (Notice RP_M = 5% is already the market risk premium!)',
              'In equilibrium, r_s = D_1/P_0 + g → g = 9.40% − ($2.25/$46.00) = 4.5087%. Keep unrounded g when computing P̂_3!',
            ],
            manualFormula: 'r_s = r_RF + b(RP_M); g = r_s − D_1/P_0; P̂_3 = P_0(1 + g)^3',
            solutionSteps: [
              {
                label: 'Step 1: Compute CAPM Required Return r_s',
                detail: 'The market risk premium RP_M = 5% is given directly, so r_s = 4.9% + 0.9(5%) = 9.40%.',
                formulaLatex: 'r_s = 4.9\\% + 0.9(5.0\\%) = 9.40\\%',
                result: '9.40%',
              },
              {
                label: 'Step 2: Solve Market-Implied Constant Growth Rate g',
                detail: 'In equilibrium, r̂_s = r_s. Subtract Dividend Yield D_1/P_0 = $2.25/$46.00 = 4.8913% from 9.40%.',
                formulaLatex: 'g = r_s - \\frac{D_1}{P_0} = 9.40\\% - \\frac{\\$2.25}{\\$46.00} = 9.40\\% - 4.8913\\% = 4.5087\\%',
                result: '4.51%',
              },
              {
                label: 'Step 3: Project Expected Price at Year 3 (P̂_3)',
                detail: 'Compound P_0 = $46.00 at unrounded g = 4.5087% for 3 years.',
                formulaLatex: '\\hat{P}_3 = \\$46.00(1.045087)^3 = \\$46.00(1.141451) = \\$52.5067 \\approx \\$52.51',
                result: '$52.51',
              },
            ],
          },
          {
            id: 'stk_c2_num_4',
            title: 'Problem 9-17 · Bahnsen & Co. 3-Year Holding Period PV Split',
            sourceRef: 'Brigham & Houston 15e · Problem 9-17 (pp. 345–346)',
            difficulty: 'Exam Level',
            marks: 9,
            patternTag: 'Yield Shift & Holding-Period PV',
            matchedExampleIndex: 2,
            prompt:
              '9-17 CONSTANT GROWTH: Your broker offers to sell you some shares of Bahnsen & Co. common stock that paid a dividend of $2.00 yesterday. Bahnsen’s dividend is expected to grow at 5% per year for the next 3 years. If you buy the stock, you plan to hold it for 3 years and then sell it. The appropriate discount rate is 12%.\na. Find the expected dividend for each of the next 3 years; that is, calculate D_1, D_2, and D_3. Note that D_0 = $2.00.\nb. Given that the first dividend payment will occur 1 year from now, find the present value of the dividend stream; that is, calculate the PVs of D_1, D_2, and D_3, and then sum these PVs.\nc. You expect the price of the stock 3 years from now to be $34.73; that is, you expect P̂_3 to equal $34.73. Discounted at a 12% rate, what is the present value of this expected future stock price? In other words, calculate the PV of $34.73.\nd. If you plan to buy the stock, hold it for 3 years, and then sell it for $34.73, what is the most you should pay for it today?\ne. Use Equation 9.2 to calculate the present value of this stock. Assume that g = 5% and that it is constant.\nf. Is the value of this stock dependent upon how long you plan to hold it? In other words, if your planned holding period was 2 years or 5 years rather than 3 years, would this affect the value of the stock today, P̂_0? Explain.',
            parts: [
              { id: 'd1', label: 'a. Expected dividend D_1', unit: '$', expected: 2.1, tolerance: 0.02, decimals: 2 },
              { id: 'd2', label: 'a. Expected dividend D_2', unit: '$', expected: 2.21, tolerance: 0.02, decimals: 2 },
              { id: 'd3', label: 'a. Expected dividend D_3', unit: '$', expected: 2.32, tolerance: 0.02, decimals: 2 },
              { id: 'pvd', label: 'b. Sum of PVs of D_1, D_2, and D_3', unit: '$', expected: 5.28, tolerance: 0.05, decimals: 2 },
              { id: 'pvp3', label: 'c. PV of expected price P̂_3 ($34.73)', unit: '$', expected: 24.72, tolerance: 0.05, decimals: 2 },
              { id: 'p0_hold', label: 'd. Most to pay today (3-yr hold)', unit: '$', expected: 30.0, tolerance: 0.05, decimals: 2 },
              { id: 'p0_eq', label: 'e. Value via Eq. 9.2 (constant g = 5%)', unit: '$', expected: 30.0, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'Compound D_0 = $2.00 at 5%: D_1 = $2.1000, D_2 = $2.2050, D_3 = $2.31525.',
              'Discount D_1, D_2, D_3 and P̂_3 = $34.73 at r_s = 12%; parts d and e MUST match ($30.00)!',
            ],
            manualFormula: 'P̂_0 = Σ D_t / (1 + r_s)^t + P̂_3 / (1 + r_s)^3 = D_1 / (r_s − g)',
            solutionSteps: [
              {
                label: 'a. Expected Dividends D_1, D_2, and D_3',
                detail: 'Grow D_0 = $2.00 at 5% per year.',
                formulaLatex: 'D_1 = \\$2.00(1.05) = \\$2.10, \\quad D_2 = \\$2.10(1.05) = \\$2.205 \\approx \\$2.21, \\quad D_3 = \\$2.205(1.05) = \\$2.3153 \\approx \\$2.32',
                result: '$2.10, $2.21, $2.32',
              },
              {
                label: 'b. Present Value of Dividends D_1..D_3 at 12%',
                detail: 'PV(D_1) = $2.10/1.12 = $1.8750; PV(D_2) = $2.205/1.12^2 = $1.7578; PV(D_3) = $2.31525/1.12^3 = $1.6479. Sum = $5.2808 ≈ $5.28.',
                formulaLatex: '\\text{PV}(D_{1..3}) = \\$1.8750 + \\$1.7578 + \\$1.6479 = \\$5.28',
                result: '$5.28',
              },
              {
                label: 'c. Present Value of Expected Year-3 Price P̂_3 = $34.73',
                detail: 'Discount $34.73 back 3 years at 12%: $34.73 / 1.404928 = $24.7201 ≈ $24.72.',
                formulaLatex: '\\text{PV}(\\hat{P}_3) = \\frac{\\$34.73}{1.12^3} = \\$24.72',
                result: '$24.72',
              },
              {
                label: 'd & e. Maximum Price Today vs. Constant-Growth Eq. 9.2',
                detail: '3-year hold PV = $5.2808 + $24.7201 = $30.0009 ≈ $30.00. Eq. 9.2 gives D_1/(r_s − g) = $2.10/(0.12 − 0.05) = $30.00.',
                formulaLatex: '\\hat{P}_0 = \\$5.28 + \\$24.72 = \\frac{\\$2.10}{0.12 - 0.05} = \\$30.00',
                result: '$30.00',
              },
              {
                label: 'f. Holding-Period Independence',
                detail: 'No. The value of the stock today does NOT depend on whether you hold it for 2, 3, or 5 years. Any future buyer prices the stock at the PV of all remaining future dividends from that sale date onward, so the total PV discounted to t = 0 is always the exact same $30.00.',
              },
            ],
          },
          {
            id: 'stk_c2_num_5',
            title: 'Problem 9-21 · Wayne-Martin Electric (WME) Dividends, P̂_0 & Yield Transition',
            sourceRef: 'Brigham & Houston 15e · Problem 9-21 (p. 347)',
            difficulty: 'Challenge',
            marks: 12,
            patternTag: 'Yield Shift & Holding-Period PV',
            matchedExampleIndex: 2,
            prompt:
              '9-21 NONCONSTANT GROWTH: Assume that it is now January 1, 2019. Wayne-Martin Electric Inc. (WME) has developed a solar panel capable of generating 200% more electricity than any other solar panel currently on the market. As a result, WME is expected to experience a 15% annual growth rate for the next 5 years. Other firms will have developed comparable technology by the end of 5 years, and WME’s growth rate will slow to 5% per year indefinitely. Stockholders require a return of 12% on WME’s stock. The most recent annual dividend (D_0), which was paid yesterday, was $1.75 per share.\na. Calculate WME’s expected dividends for 2019, 2020, 2021, 2022, and 2023.\nb. Calculate the value of the stock today, P̂_0. Proceed by finding the present value of the dividends expected at the end of 2019, 2020, 2021, 2022, and 2023 plus the present value of the stock price that should exist at the end of 2023. The year end 2023 stock price can be found by using the constant growth equation. Notice that to find the December 31, 2023, price, you must use the dividend expected in 2024, which is 5% greater than the 2023 dividend.\nc. Calculate the expected dividend yield (D_1/P_0), capital gains yield, and total return (dividend yield plus capital gains yield) expected for 2019. (Assume that P̂_0 = P_0 and recognize that the capital gains yield is equal to the total return minus the dividend yield.) Then calculate these same three yields for 2024.\nd. How might an investor’s tax situation affect his or her decision to purchase stocks of companies in the early stages of their lives, when they are growing rapidly, versus stocks of older, more mature firms? When does WME’s stock become “mature” for purposes of this question?\ne. Suppose your boss tells you she believes that WME’s annual growth rate will be only 12% during the next 5 years and that the firm’s long-run growth rate will be only 4%. Without doing any calculations, what general effect would these growth rate changes have on the price of WME’s stock?\nf. Suppose your boss also tells you that she regards WME as being quite risky and that she believes the required rate of return should be 14%, not 12%. Without doing any calculations, determine how the higher required rate of return would affect the price of the stock, the capital gains yield, and the dividend yield. Again, assume that the long-run growth rate is 4%.',
            parts: [
              { id: 'd5', label: 'a. Expected 2023 dividend (D_5)', unit: '$', expected: 3.52, tolerance: 0.02, decimals: 2 },
              { id: 'p5', label: 'b. Horizon price at end of 2023 (P̂_5)', unit: '$', expected: 52.8, tolerance: 0.1, decimals: 2 },
              { id: 'p0', label: 'b. Value of the stock today (P̂_0)', unit: '$', expected: 39.44, tolerance: 0.1, decimals: 2 },
              { id: 'dy2019', label: 'c. 2019 Dividend Yield (D_1 / P_0)', unit: '%', expected: 5.1, tolerance: 0.05, decimals: 2 },
              { id: 'cgy2019', label: 'c. 2019 Capital Gains Yield', unit: '%', expected: 6.9, tolerance: 0.05, decimals: 2 },
              { id: 'dy2024', label: 'c. 2024 Dividend Yield', unit: '%', expected: 7.0, tolerance: 0.05, decimals: 2 },
              { id: 'cgy2024', label: 'c. 2024 Capital Gains Yield', unit: '%', expected: 5.0, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'Grow D_0 = $1.75 at 15% for 5 years to get D_1..D_5, then D_6 = D_5(1.05) = $3.6959.',
              'Discount all 5 dividends AND P̂_5 = $3.6959/(0.12 − 0.05) = $52.80 at 12%. Once mature in 2024, CGY = g = 5%!',
            ],
            manualFormula: 'P̂_5 = D_5(1.05) / (0.12 − 0.05); P̂_0 = Σ D_t/1.12^t + P̂_5/1.12^5; CGY_1 = r_s − DY_1',
            solutionSteps: [
              {
                label: 'a. Expected Dividends for 2019–2023 (15% Growth)',
                detail: 'D_1 (2019) = $2.0125; D_2 (2020) = $2.3144; D_3 (2021) = $2.6615; D_4 (2022) = $3.0608; D_5 (2023) = $3.5199 ≈ $3.52.',
                formulaLatex: 'D_1=\\$2.0125,\\; D_2=\\$2.3144,\\; D_3=\\$2.6615,\\; D_4=\\$3.0608,\\; D_5=\\$3.5199',
                result: 'D_5 = $3.52',
              },
              {
                label: 'b. Horizon Price P̂_5 and Stock Value Today P̂_0',
                detail: 'D_6 (2024) = $3.5199(1.05) = $3.6959 → P̂_5 = $3.6959/(0.12 − 0.05) = $52.7981 ≈ $52.80. PV(D_1..D_5) at 12% = $1.7969 + $1.8450 + $1.8944 + $1.9452 + $1.9973 = $9.4787. PV(P̂_5) = $52.7981/1.12^5 = $29.9591. Total P̂_0 = $39.4378 ≈ $39.44.',
                formulaLatex: '\\hat{P}_5 = \\$52.80, \\qquad \\hat{P}_0 = \\$9.4787 + \\frac{\\$52.7981}{1.12^5} = \\$9.4787 + \\$29.9591 = \\$39.44',
                result: 'P̂_5 = $52.80 · P̂_0 = $39.44',
              },
              {
                label: 'c. Yields in 2019 (Supernormal Phase) vs. 2024 (Mature Phase)',
                detail: '2019: DY_1 = $2.0125/$39.4378 = 5.1030% ≈ 5.10%; CGY_1 = 12.00% − 5.1030% = 6.8970% ≈ 6.90%; Total = 12.00%. 2024 (constant 5% growth): CGY = g = 5.00%; DY = 12.00% − 5.00% = 7.00%; Total = 12.00%.',
                formulaLatex: '2019: 5.10\\% + 6.90\\% = 12.00\\%, \\qquad 2024: 7.00\\% + 5.00\\% = 12.00\\%',
                result: '2019: 5.10% / 6.90% / 12% · 2024: 7.00% / 5.00% / 12%',
              },
              {
                label: 'd. Investor Tax Situation & When WME Becomes "Mature"',
                detail: 'Higher-tax-bracket investors often prefer young, fast-growing stocks because a larger share of total return comes from capital gains (deferred until sale, and taxed at lower long-term rates) rather than currently taxed dividends. Retirees or tax-exempt investors often prefer mature, high-dividend-yield firms. WME becomes "mature" at the start of 2024 (after Year 5 ends), when growth drops permanently to 5%.',
              },
              {
                label: 'e & f. Effect of Lower Growth (12% / 4%) and Higher Required Return (14%)',
                detail: 'e. Both the lower supernormal growth (12% vs. 15%) and lower long-run growth (4% vs. 5%) reduce future expected dividends and P̂_5, lowering WME’s stock price P̂_0. f. Raising r_s from 12% to 14% (holding long-run g = 4%) lowers the stock price P̂_0 sharply (higher discount rate & wider denominator), leaves the long-run capital gains yield unchanged at g = 4% (while raising Year-1 CGY slightly? No — wait: higher r_s lowers P̂_0, raising the dividend yield D_1/P̂_0 immediately and raising total steady-state return via the dividend yield, while long-run CGY stays fixed at g = 4%).',
              },
            ],
          },
        ],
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
      walkthroughs: [
        {
          title: 'Finding the Value of a Nonconstant Growth Stock (Figure 9.4 · Firm M)',
          patternTag: 'Standard Supernormal Growth',
          sourceRef: 'Brigham & Houston 15e · Section 9-6, Figure 9.4 (pp. 333–334)',
          scenario:
            'Firm M’s last dividend paid was D_0 = $1.00, stockholders’ required rate of return is r_s = 9.0%, nonconstant growth lasts N = 3 years at g_s = 10%, and normal constant growth thereafter is g_n = 4.0%. Find Firm M’s intrinsic stock value P̂_0.',
          steps: [
            {
              label: 'Step 1: Project Explicit Dividends During Nonconstant Growth (Years 1–3)',
              detail: 'Note that D_0 = $1.00 is used only to calculate D_1.',
              formulaLatex: 'D_1 = \\$1.00(1.10) = \\$1.1000, \\quad D_2 = \\$1.2100, \\quad D_3 = \\$1.3310',
              result: 'D_1=$1.1000, D_2=$1.2100, D_3=$1.3310',
            },
            {
              label: 'Step 2: Calculate D_4 and Horizon Price P̂_3 at Time 3',
              detail: 'After D_3 has been paid at Time 3, Firm M becomes a constant 4% growth stock. Place P̂_3 = $27.6848 directly at Time 3 alongside D_3.',
              formulaLatex: 'D_4 = \\$1.3310(1.04) = \\$1.3842, \\qquad \\hat{P}_3 = \\frac{\\$1.3842}{0.09 - 0.04} = \\$27.6848',
              result: 'P̂_3 = $27.6848 (Total CF_3 = $29.0158)',
            },
            {
              label: 'Step 3: Discount Cash Flows Back to Time 0 at r_s = 9.0%',
              detail: 'PV(D_1) = $1.10/1.09 = $1.0092; PV(D_2) = $1.21/1.09^2 = $1.0184; PV(D_3 + P̂_3) = $29.0158/1.09^3 = $22.4055. Sum = $24.4331 ≈ $24.43.',
              formulaLatex: '\\hat{P}_0 = \\$1.0092 + \\$1.0184 + \\$22.4055 = \\$24.4331 \\approx \\$24.43',
              result: '$24.43',
            },
          ],
          finalAnswer: 'Firm M: P̂_3 = $27.68 · P̂_0 = $24.43',
          manualFormula: 'P̂_N = D_N(1 + g_n)/(r_s − g_n); P̂_0 = Σ D_t/(1+r_s)^t + P̂_N/(1+r_s)^N',
        },
        {
          title: 'Multi-Rate Supernormal Growth & Yield Shift (ST-3 · Snyder Computers)',
          patternTag: 'Multi-Rate Supernormal & Yields',
          sourceRef: 'Brigham & Houston 15e · Ch 9 ST-3 (p. 343 · App. A p. A-13 Verified)',
          scenario:
            'Snyder Computers Inc. expects dividends to grow at 15% during the next 2 years, 13% in Year 3, and a constant 6% during Year 4 and thereafter. Last dividend D_0 = $1.15; required return r_s = 12%. Compute P̂_0, P̂_3, and Year-1 & Year-3 dividend and capital gains yields.',
          steps: [
            {
              label: 'Step 1: Project Varying-Rate Dividends & Horizon Price P̂_3',
              detail: 'D_1 = $1.15(1.15) = $1.3225; D_2 = $1.3225(1.15) = $1.5209; D_3 = $1.5209(1.13) = $1.7186. Constant 6% starts in Year 4: D_4 = $1.7186(1.06) = $1.8217.',
              formulaLatex: '\\hat{P}_3 = \\frac{\\$1.7186(1.06)}{0.12 - 0.06} = \\$30.36',
              result: 'P̂_3 = $30.36',
            },
            {
              label: 'Step 2: Discount Explicit Dividends and P̂_3 at r_s = 12%',
              detail: 'PV(D_1..D_3) = $1.1808 + $1.2125 + $1.2233 = $3.62. PV(P̂_3) = $30.36/1.12^3 = $21.61. Total P̂_0 = $25.23.',
              formulaLatex: '\\hat{P}_0 = \\$3.62 + \\$21.61 = \\$25.23',
              result: '$25.23',
            },
            {
              label: 'Step 3: Compare Year-1 vs. Steady-State Year-4 Yields',
              detail: 'Year 1: DY_1 = $1.3225/$25.23 = 5.24% and CGY_1 = 12.00% − 5.24% = 6.76% (6.74% using rounded prices in App. A). Once constant 6% growth begins (Year 3 into Year 4), DY = 6.00% and CGY = 6.00%.',
              formulaLatex: '\\text{Yr 1: } 5.24\\% + 6.76\\% = 12.00\\%, \\qquad \\text{Yr 3/4: } 6.00\\% + 6.00\\% = 12.00\\%',
              result: 'Yr 1: DY = 5.24%, CGY = 6.76% · Steady state: 6.00% / 6.00%',
            },
          ],
          finalAnswer: 'Snyder: P̂_3 = $30.36 · P̂_0 = $25.23 · Yr 1 DY = 5.24%, CGY = 6.76%',
          manualFormula: 'Chain each g_t separately; DY_1 = D_1/P̂_0; CGY_1 = r_s − DY_1',
        },
        {
          title: 'Delayed / Zero-Growth Period Then Constant Growth (Bon Temps · 9-23h)',
          patternTag: 'Delayed / Zero-Growth Transition',
          sourceRef: 'Brigham & Houston 15e · Integrated Case 9-23(c, d, h) (p. 348)',
          scenario:
            'Bon Temps has r_s = 9.00% (part c) and last dividend D_0 = $2.00 (part d). Suppose Bon Temps is expected to experience zero growth during the first 3 years and then resume its steady-state growth of 4% in the fourth year. What would be its value then, and what are its expected dividend and capital gains yields in Year 1 and Year 4?',
          steps: [
            {
              label: 'Step 1: List Flat Dividends D_1..D_3 and Horizon Price P̂_3',
              detail: 'Zero growth for 3 years means D_1 = D_2 = D_3 = $2.00. Growth resumes at 4% in Year 4, so D_4 = $2.00(1.04) = $2.08.',
              formulaLatex: '\\hat{P}_3 = \\frac{D_4}{r_s - g} = \\frac{\\$2.08}{0.09 - 0.04} = \\$41.60',
              result: 'P̂_3 = $41.60',
            },
            {
              label: 'Step 2: Discount D_1, D_2, and (D_3 + P̂_3) at r_s = 9%',
              detail: 'PV(D_1..D_3) = $2.00/1.09 + $2.00/1.09^2 + $2.00/1.09^3 = $5.0626. PV(P̂_3) = $41.60/1.09^3 = $32.1228. Sum = $37.1854 ≈ $37.19.',
              formulaLatex: '\\hat{P}_0 = \\frac{2.00}{1.09} + \\frac{2.00}{1.09^2} + \\frac{2.00 + 41.60}{1.09^3} = \\$37.19',
              result: '$37.19',
            },
            {
              label: 'Step 3: Compute Year-1 and Year-4 Yields',
              detail: 'Year 1: DY_1 = $2.00/$37.1854 = 5.38%; CGY_1 = 9.00% − 5.38% = 3.62%. In Year 4 (constant 4% growth), DY_4 = 5.00% and CGY_4 = 4.00%.',
              formulaLatex: '\\text{Yr 1: DY} = 5.38\\%,\\; \\text{CGY} = 3.62\\%, \\qquad \\text{Yr 4: DY} = 5.00\\%,\\; \\text{CGY} = 4.00\\%',
              result: 'Yr 1: 5.38%/3.62% · Yr 4: 5.00%/4.00%',
            },
          ],
          finalAnswer: 'P̂_3 = $41.60 · P̂_0 = $37.19 · Yr 1: 5.38% / 3.62% · Yr 4: 5.00% / 4.00%',
          manualFormula: 'Set D_t = 0 (or flat D_0) during delay years; place P̂_N at last nonconstant year N',
        },
        {
          title: 'Algebraic Reverse-Solve for Implied Growth g (ST-2 · Fletcher Company)',
          patternTag: 'Reverse-Solving Implied g',
          sourceRef: 'Brigham & Houston 15e · Ch 9 ST-2 (p. 343 · App. A p. A-12 Verified)',
          scenario:
            'Fletcher Company’s current price is P_0 = $36.00, last dividend was D_0 = $2.40, and required return is r_s = 12%. Isolate the unknown constant growth rate g algebraically from the Gordon equation (the exact final step needed after backing out P̂_N in reverse-solve nonconstant problems!).',
          steps: [
            {
              label: 'Step 1: Substitute Known P_0 (or Backed-Out P̂_N) Into Eq. 9.2',
              detail: 'Replace D_1 with D_0(1 + g) [or D_N(1 + g) at horizon year N], then cross-multiply to clear the denominator.',
              formulaLatex: '\\$36 = \\frac{\\$2.40(1 + g)}{0.12 - g} \\implies \\$4.32 - \\$36g = \\$2.40 + \\$2.40g',
              result: '$38.4g = $1.92',
            },
            {
              label: 'Step 2: Collect g Terms and Divide',
              detail: 'Isolate g on the left side: g = ($4.32 − $2.40) / ($36.00 + $2.40) = $1.92 / $38.40 = 0.05 (5.00%).',
              formulaLatex: 'g = \\frac{P_0 r_s - D_0}{P_0 + D_0} = \\frac{1.92}{38.40} = 5.00\\%',
              result: '5.00%',
            },
          ],
          finalAnswer: 'Implied constant growth rate g = 5.00%',
          manualFormula: 'g = (P_N · r_s − D_N) / (P_N + D_N)',
        },
      ],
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
        numericals: [
          {
            id: 'stk_c3_num',
            title: 'Problem 9-4 · Holt Enterprises Nonconstant Growth Valuation',
            sourceRef: 'Brigham & Houston 15e · Problem 9-4 (p. 344 · App. B Verified)',
            difficulty: 'Core',
            marks: 6,
            patternTag: 'Standard Supernormal Growth',
            matchedExampleIndex: 0,
            prompt:
              '9-4 NONCONSTANT GROWTH VALUATION: Holt Enterprises recently paid a dividend, D_0, of $2.75. It expects to have nonconstant growth of 18% for 2 years followed by a constant rate of 6% thereafter. The firm’s required return is 12%.\na. How far away is the horizon date?\nb. What is the firm’s horizon, or continuing, value?\nc. What is the firm’s intrinsic value today, P̂_0?',
            parts: [
              { id: 'n', label: 'a. Horizon date (years from today)', unit: 'yrs', expected: 2, tolerance: 0, decimals: 0 },
              { id: 'p2', label: 'b. Horizon (continuing) value P̂_2', unit: '$', expected: 67.65, tolerance: 0.05, decimals: 2 },
              { id: 'p0', label: 'c. Intrinsic value today P̂_0', unit: '$', expected: 59.88, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'Nonconstant 18% growth lasts 2 years before slowing to 6% in Year 3 → horizon date N = 2.',
              'D_1 = $3.2450, D_2 = $3.8291, D_3 = $3.8291(1.06) = $4.0588 → discount (D_2 + P̂_2) by 1.12^2!',
            ],
            manualFormula: 'P̂_2 = D_2(1.06) / (0.12 − 0.06); P̂_0 = D_1/1.12 + (D_2 + P̂_2)/1.12^2',
            solutionSteps: [
              {
                label: 'a. Identify Horizon Date',
                detail: 'Supernormal 18% growth ends at the end of Year 2, when constant 6% growth begins for Year 3 onward.',
                result: 'End of Year 2 (2 yrs)',
              },
              {
                label: 'b. Compute Horizon Value P̂_2',
                detail: 'D_1 = $2.75(1.18) = $3.2450; D_2 = $3.2450(1.18) = $3.8291; D_3 = $3.8291(1.06) = $4.058846.',
                formulaLatex: '\\hat{P}_2 = \\frac{\\$4.0588}{0.12 - 0.06} = \\$67.6474 \\approx \\$67.65',
                result: '$67.65',
              },
              {
                label: 'c. Discount D_1 and (D_2 + P̂_2) at 12% to Find P̂_0',
                detail: 'PV(D_1) = $3.2450/1.12 = $2.8973. PV(D_2 + P̂_2) = ($3.8291 + $67.6474)/1.12^2 = $56.9807. Sum = $59.8780 ≈ $59.88.',
                formulaLatex: '\\hat{P}_0 = \\frac{\\$3.2450}{1.12} + \\frac{\\$3.8291 + \\$67.6474}{1.12^2} = \\$59.88',
                result: '$59.88',
              },
            ],
          },
          {
            id: 'stk_c3_num_2',
            title: 'Problem 9-14 · Computech Delayed & Supernormal Growth Valuation',
            sourceRef: 'Brigham & Houston 15e · Problem 9-14 (p. 345 · App. B Verified)',
            difficulty: 'Exam Level',
            marks: 8,
            patternTag: 'Delayed / Zero-Growth Transition',
            matchedExampleIndex: 2,
            prompt:
              '9-14 NONCONSTANT GROWTH: Computech Corporation is expanding rapidly and currently needs to retain all of its earnings; hence, it does not pay dividends. However, investors expect Computech to begin paying dividends, beginning with a dividend of $0.50 coming 3 years from today. The dividend should grow rapidly—at a rate of 35% per year—during Years 4 and 5, but after Year 5, growth should be a constant 7% per year. If the required return on Computech is 13%, what is the value of the stock today?',
            parts: [
              { id: 'd5', label: 'Intermediate: Year-5 dividend D_5', unit: '$', expected: 0.91, tolerance: 0.01, decimals: 2 },
              { id: 'p5', label: 'Intermediate: Horizon price P̂_5', unit: '$', expected: 16.25, tolerance: 0.05, decimals: 2 },
              { id: 'p0', label: 'Value of the stock today P̂_0', unit: '$', expected: 10.08, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'D_1 = D_2 = $0, D_3 = $0.50 → D_4 = $0.50(1.35) = $0.6750 → D_5 = $0.6750(1.35) = $0.91125.',
              'P̂_5 = D_5(1.07)/(0.13 − 0.07) = $16.2506; discount (D_5 + P̂_5) by 1.13^5!',
            ],
            manualFormula: 'P̂_0 = D_3/1.13^3 + D_4/1.13^4 + (D_5 + P̂_5)/1.13^5',
            solutionSteps: [
              {
                label: 'Step 1: Project Explicit Dividends D_3, D_4, D_5',
                detail: 'No dividends in Years 1–2. First dividend is D_3 = $0.50; grow at 35% in Years 4 and 5.',
                formulaLatex: 'D_3 = \\$0.50, \\quad D_4 = \\$0.50(1.35) = \\$0.6750, \\quad D_5 = \\$0.6750(1.35) = \\$0.91125 \\approx \\$0.91',
                result: 'D_5 = $0.91',
              },
              {
                label: 'Step 2: Horizon Price P̂_5 at Year 5',
                detail: 'Constant 7% growth begins in Year 6: D_6 = $0.91125(1.07) = $0.9750375.',
                formulaLatex: '\\hat{P}_5 = \\frac{\\$0.9750375}{0.13 - 0.07} = \\$16.2506 \\approx \\$16.25',
                result: '$16.25',
              },
              {
                label: 'Step 3: Discount Cash Flows Back to Today at 13%',
                detail: 'PV(D_3) = $0.50/1.13^3 = $0.3465; PV(D_4) = $0.6750/1.13^4 = $0.4140; PV(D_5 + P̂_5) = $17.1619/1.13^5 = $9.3148. Sum = $10.0753 ≈ $10.08.',
                formulaLatex: '\\hat{P}_0 = \\$0.3465 + \\$0.4140 + \\$9.3148 = \\$10.08',
                result: '$10.08',
              },
            ],
          },
          {
            id: 'stk_c3_num_3',
            title: 'Problem 9-18 · Taussig Technologies (TTC) Valuation & Yield Shift',
            sourceRef: 'Brigham & Houston 15e · Problem 9-18 (p. 346 · App. B Verified)',
            difficulty: 'Exam Level',
            marks: 9,
            patternTag: 'Multi-Rate Supernormal & Yields',
            matchedExampleIndex: 1,
            prompt:
              '9-18 NONCONSTANT GROWTH STOCK VALUATION: Taussig Technologies Corporation (TTC) has been growing at a rate of 20% per year in recent years. This same growth rate is expected to last for another 2 years, then decline to g_n = 6%.\na. If D_0 = $1.60 and r_s = 10%, what is TTC’s stock worth today? What are its expected dividend, and capital gains yields at this time, that is, during Year 1?\nb. Now assume that TTC’s period of supernormal growth is to last for 5 years rather than 2 years. How would this affect the price, dividend yield, and capital gains yield? Answer in words only.\nc. What will TTC’s dividend and capital gains yields be once its period of supernormal growth ends? (Hint: These values will be the same regardless of whether you examine the case of 2 or 5 years of supernormal growth; the calculations are very easy.)\nd. Explain why investors are interested in the changing relationship between dividend and capital gains yields over time.',
            parts: [
              { id: 'p0', label: 'a. TTC stock price today P̂_0', unit: '$', expected: 54.11, tolerance: 0.1, decimals: 2 },
              { id: 'dy1', label: 'a. Year-1 dividend yield (D_1 / P_0)', unit: '%', expected: 3.55, tolerance: 0.05, decimals: 2 },
              { id: 'cgy1', label: 'a. Year-1 capital gains yield', unit: '%', expected: 6.45, tolerance: 0.05, decimals: 2 },
              { id: 'dy_end', label: 'c. Post-supernormal dividend yield', unit: '%', expected: 4.0, tolerance: 0.05, decimals: 2 },
              { id: 'cgy_end', label: 'c. Post-supernormal capital gains yield', unit: '%', expected: 6.0, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'D_1 = $1.60(1.20) = $1.92; D_2 = $2.304; P̂_2 = $2.304(1.06)/(0.10 − 0.06) = $61.056.',
              'Once supernormal growth ends, CGY = g_n = 6% and DY = r_s − g_n = 4%.',
            ],
            manualFormula: 'P̂_2 = D_2(1.06)/(0.10−0.06); DY_1 = D_1/P̂_0; CGY_1 = r_s − DY_1',
            solutionSteps: [
              {
                label: 'a. Intrinsic Price P̂_0 and Year-1 Yields',
                detail: 'D_1 = $1.92, D_2 = $2.304, P̂_2 = $2.304(1.06)/(0.10 − 0.06) = $61.056. P̂_0 = $1.92/1.10 + ($2.304 + $61.056)/1.10^2 = $1.7455 + $52.3636 = $54.1091 ≈ $54.11. DY_1 = $1.92/$54.1091 = 3.55%; CGY_1 = 10.00% − 3.55% = 6.45%.',
                formulaLatex: '\\hat{P}_0 = \\$54.11, \\qquad \\text{DY}_1 = \\frac{\\$1.92}{\\$54.1091} = 3.55\\%, \\qquad \\text{CGY}_1 = 6.45\\%',
                result: '$54.11 · DY = 3.55% · CGY = 6.45%',
              },
              {
                label: 'b. Qualitative Effect of Extending Supernormal Growth to 5 Years',
                detail: 'Extending 20% growth from 2 to 5 years produces much larger future dividends and a higher horizon price, so P̂_0 increases significantly. With D_1 unchanged ($1.92) and a higher P̂_0, the initial dividend yield D_1/P̂_0 falls, and because total expected return remains r_s = 10%, the Year-1 capital gains yield rises correspondingly.',
              },
              {
                label: 'c. Post-Supernormal Steady-State Yields',
                detail: 'Once growth drops to constant g_n = 6%, CGY equals g_n = 6.00% and DY equals r_s − g_n = 10.00% − 6.00% = 4.00%, regardless of whether supernormal growth lasted 2 or 5 years.',
                formulaLatex: '\\text{CGY} = g_n = 6.00\\%, \\qquad \\text{DY} = r_s - g_n = 4.00\\%',
                result: 'DY = 4.00% · CGY = 6.00%',
              },
              {
                label: 'd. Why Investors Care About Shifting Yields',
                detail: 'Investors face different tax rates and cash-flow preferences: dividends are taxed in the year received, whereas capital gains taxes are deferred until sale (often at lower long-term rates). Retirees or income-oriented investors prefer mature high-DY firms, while high-tax-bracket investors seeking tax deferral may prefer high-growth, high-CGY stocks.',
              },
            ],
          },
          {
            id: 'stk_c3_num_4',
            title: 'Problem 9-16 · Carnes Cosmetics Reverse-Solved Growth Rate g',
            sourceRef: 'Brigham & Houston 15e · Problem 9-16 (p. 345 · App. B Verified)',
            difficulty: 'Challenge',
            marks: 8,
            patternTag: 'Reverse-Solving Implied g',
            matchedExampleIndex: 3,
            prompt:
              '9-16 NONCONSTANT GROWTH: Carnes Cosmetics Co.’s stock price is $30, and it recently paid a $1.00 dividend. This dividend is expected to grow by 30% for the next 3 years, then grow forever at a constant rate, g; and r_s = 9%. At what constant rate is the stock expected to grow after Year 3?',
            parts: [
              { id: 'p3', label: 'Intermediate: Implied Horizon Price P̂_3', unit: '$', expected: 33.27, tolerance: 0.1, decimals: 2 },
              { id: 'g', label: 'Expected constant growth rate g after Year 3', unit: '%', expected: 2.25, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'D_1 = $1.30, D_2 = $1.69, D_3 = $2.197. Subtract PV(D_1..D_3) = $4.3116 from $30.00 to isolate PV(P̂_3) = $25.6884.',
              'Compound PV(P̂_3) forward 3 years to get P̂_3 = $33.2672, then solve g = (P̂_3·r_s − D_3) / (P̂_3 + D_3)!',
            ],
            manualFormula: 'P̂_3 = [P_0 − PV(D_1..D_3)](1+r_s)^3; g = (P̂_3 r_s − D_3) / (P̂_3 + D_3)',
            solutionSteps: [
              {
                label: 'Step 1: Isolate Implied Horizon Price P̂_3',
                detail: 'D_1 = $1.30, D_2 = $1.69, D_3 = $2.197. PV(D_1..D_3) at 9% = $1.1927 + $1.4224 + $1.6965 = $4.3116. Subtract from $30.00 → PV(P̂_3) = $25.6884. Compound 3 years forward: P̂_3 = $25.6884(1.09)^3 = $33.2672 ≈ $33.27.',
                formulaLatex: '\\hat{P}_3 = (\\$30.00 - \\$4.3116)(1.09)^3 = \\$25.6884(1.295029) = \\$33.27',
                result: '$33.27',
              },
              {
                label: 'Step 2: Reverse-Solve Post-Year-3 Constant Growth g',
                detail: 'Set $33.2672 = $2.197(1 + g)/(0.09 − g) and solve for g.',
                formulaLatex: 'g = \\frac{33.2672(0.09) - 2.197}{33.2672 + 2.197} = \\frac{0.7970}{35.4642} = 2.2475\\% \\approx 2.25\\%',
                result: '2.25%',
              },
            ],
          },
          {
            id: 'stk_c3_num_5',
            title: 'Problem 9-23(g) · Bon Temps 3-Stage Supernormal Growth & Yields',
            sourceRef: 'Brigham & Houston 15e · Integrated Case 9-23(g) (p. 348)',
            difficulty: 'Challenge',
            marks: 9,
            patternTag: 'Multi-Rate Supernormal & Yields',
            matchedExampleIndex: 1,
            prompt:
              '9-23 STOCK VALUATION (Bon Temps Company — setup from parts c & d: r_s = 9% with b = 1.2, r_RF = 3%, r_M = 8%; last dividend D_0 = $2.00):\ng. Now assume that Bon Temps’s dividend is expected to grow 30% the first year, 20% the second year, 10% the third year, and return to its long-run constant growth rate of 4%. What is the stock’s value under these conditions? What are its expected dividend and capital gains yields in Year 1? Year 4?',
            parts: [
              { id: 'p3', label: 'Intermediate: Horizon price P̂_3', unit: '$', expected: 71.39, tolerance: 0.1, decimals: 2 },
              { id: 'p0', label: 'g. Stock value today P̂_0', unit: '$', expected: 62.78, tolerance: 0.1, decimals: 2 },
              { id: 'dy1', label: 'g. Year-1 Dividend Yield', unit: '%', expected: 4.14, tolerance: 0.05, decimals: 2 },
              { id: 'cgy1', label: 'g. Year-1 Capital Gains Yield', unit: '%', expected: 4.86, tolerance: 0.05, decimals: 2 },
              { id: 'dy4', label: 'g. Year-4 Dividend Yield', unit: '%', expected: 5.0, tolerance: 0.05, decimals: 2 },
              { id: 'cgy4', label: 'g. Year-4 Capital Gains Yield', unit: '%', expected: 4.0, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'Chain three different rates: D_1 = 2.00(1.30) = $2.60, D_2 = 2.60(1.20) = $3.12, D_3 = 3.12(1.10) = $3.432.',
              'P̂_3 = $3.432(1.04)/(0.09 − 0.04) = $71.3856. Remember DY_4 + CGY_4 = 9.00% with CGY_4 = 4.00%!',
            ],
            manualFormula: 'D_1 = D_0(1.30), D_2 = D_1(1.20), D_3 = D_2(1.10); P̂_3 = D_3(1.04)/(0.09−0.04)',
            solutionSteps: [
              {
                label: 'Step 1: Chain 3-Stage Dividends & Horizon Price P̂_3',
                detail: 'D_1 = $2.60, D_2 = $3.12, D_3 = $3.432, D_4 = $3.432(1.04) = $3.56928.',
                formulaLatex: '\\hat{P}_3 = \\frac{\\$3.56928}{0.09 - 0.04} = \\$71.3856 \\approx \\$71.39',
                result: '$71.39',
              },
              {
                label: 'Step 2: Discount Explicit Dividends & P̂_3 at r_s = 9%',
                detail: 'PV(D_1..D_3) = $2.60/1.09 + $3.12/1.09^2 + $3.432/1.09^3 = $7.6615. PV(P̂_3) = $71.3856/1.09^3 = $55.1228. Total P̂_0 = $62.7843 ≈ $62.78.',
                formulaLatex: '\\hat{P}_0 = \\$7.6615 + \\$55.1228 = \\$62.78',
                result: '$62.78',
              },
              {
                label: 'Step 3: Year-1 vs. Year-4 Dividend & Capital Gains Yields',
                detail: 'Year 1: DY_1 = $2.60/$62.7843 = 4.1412% ≈ 4.14%; CGY_1 = 9.00% − 4.1412% = 4.8588% ≈ 4.86%. Year 4 (constant 4% growth): DY_4 = 5.00%, CGY_4 = 4.00%.',
                formulaLatex: '\\text{Yr 1: } 4.14\\% + 4.86\\% = 9.00\\%, \\qquad \\text{Yr 4: } 5.00\\% + 4.00\\% = 9.00\\%',
                result: 'Yr 1: 4.14% / 4.86% · Yr 4: 5.00% / 4.00%',
              },
            ],
          },
        ],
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
      walkthroughs: [
        {
          title: 'Enterprise Value (EV / EBITDA) Stock Valuation (TripleJ Corporation)',
          patternTag: 'EV / EBITDA Multiple Valuation',
          sourceRef: 'Brigham & Houston 15e · Section 9-7 Feature Box (p. 340)',
          scenario:
            'TripleJ Corporation’s forecasted EBITDA is $3 billion. The average company in TripleJ’s industry has an EV/EBITDA ratio of 10, and TripleJ’s estimated risk and growth opportunities are the same as the average firm in its industry. TripleJ currently has $11 billion of debt (at market value), $6 billion of cash and equivalents on its balance sheet, and 1 billion shares of common stock outstanding. Estimate the intrinsic share price.',
          steps: [
            {
              label: 'Step 1: Estimate Total Enterprise Value via Industry Multiple',
              detail: 'Multiply TripleJ’s EBITDA ($3B) by the industry average EV/EBITDA ratio (10).',
              formulaLatex: '\\text{EV} = 10 \\times \\$3\\text{ billion} = \\$30\\text{ billion}',
              result: '$30 billion',
            },
            {
              label: 'Step 2: Bridge EV to Market Value of Equity & Share Price',
              detail: 'Subtract market value of debt ($11B) and add cash and equivalents ($6B) to recover common equity ($25B), then divide by 1B shares.',
              formulaLatex: '\\text{Equity} = \\$30\\text{B} - \\$11\\text{B} + \\$6\\text{B} = \\$25\\text{B} \\implies \\hat{P}_0 = \\frac{\\$25\\text{B}}{1\\text{B}} = \\$25.00',
              result: '$25.00/share',
            },
          ],
          finalAnswer: 'TripleJ EV = $30B · Common Equity = $25B · Estimated Share Price = $25.00',
          manualFormula: 'Equity = (EV/EBITDA × EBITDA) − Debt + Cash; P̂_0 = Equity / Shares',
        },
        {
          title: 'Corporate Valuation Model Full Build (Allied Food Products · Table 9.2)',
          patternTag: 'FCF Formula Build & Full Corporate Model',
          sourceRef: 'Brigham & Houston 15e · Section 9-7A, Table 9.2 & fn. 17 (pp. 337–339)',
          scenario:
            'Senior analyst Susan Buskirk projects Allied Food Products’s operating cash flows for 2019–2023 (Tax rate = 40%, WACC = 10%, long-run g_FCF = 6.0%, zero nonoperating assets, debt & preferred = $860.0M, 50.0M shares). (Note: the printed header in the textbook erroneously titles Table 9.2 "Analysis of a Constant Growth Stock", though its contents are Allied’s Corporate Valuation FCF model.) Also verify footnote 17 if Allied held $100M of nonoperating assets.',
          givenTable: {
            headers: ['Line Item ($M)', '2018 (Hist.)', '2019', '2020', '2021', '2022', '2023'],
            rows: [
              ['Sales', '$3,000.0', '$3,300.0', '$3,597.0', '$3,920.7', '$4,273.6', '$4,615.5'],
              ['DEP = Depreciation', '100.0', '116.6', '168.0', '158.7', '171.4', '185.1'],
              ['EBIT', '$283.8', '$312.4', '$299.6', '$390.2', '$469.6', '$507.2'],
              ['EBIT × (1 − T) + DEP', '270.3', '304.1', '347.8', '392.8', '453.2', '489.4'],
              ['CAPEX (Gross = Net CAPEX + DEP)', '230.0', '196.6', '254.4', '252.0', '272.2', '294.0'],
              ['ΔNOWC', '150.0', '64.0', '69.1', '74.6', '80.6', '87.1'],
              ['FCF = EBIT(1−T)+DEP−CAPEX−ΔNOWC', '−$109.7', '$43.4', '$24.3', '$66.1', '$100.4', '$108.4'],
              ['PV of FCFs at WACC = 10%', 'N.A.', '$39.5', '$20.1', '$49.7', '$68.6', '$67.3'],
            ],
          },
          steps: [
            {
              label: 'Step 1: Compute FCFs & Sum Explicit PVs (2019–2023)',
              detail: 'Each year applies FCF = EBIT(1 − T) + DEP − CAPEX − ΔNOWC (using full Excel precision). Discounting 2019–2023 FCFs at WACC = 10% sums to $245.1M.',
              formulaLatex: '\\text{Sum of PVs of FCFs (2019–2023)} = \\$245.1\\text{M}',
              result: '$245.1M',
            },
            {
              label: 'Step 2: Horizon Value at 2023 (HV_2023) and Its PV',
              detail: 'Using unrounded Excel FCF_2023: FCF_2024 = $114.9M, HV_2023 = FCF_2024/(0.10 − 0.06) = $2,872.7M (vs. $2,872.6M if using printed rounded 108.4). PV(HV_2023) = $2,872.7M/1.10^5 = $1,783.7M.',
              formulaLatex: 'HV_{2023} = \\frac{\\$114.9\\text{M}}{0.10 - 0.06} = \\$2,872.7\\text{M}, \\qquad \\text{PV}(HV_{2023}) = \\frac{\\$2,872.7\\text{M}}{1.10^5} = \\$1,783.7\\text{M}',
              result: 'HV_2023 = $2,872.7M · PV = $1,783.7M',
            },
            {
              label: 'Step 3: Total Corporate Value → Common Equity → Intrinsic Price Per Share',
              detail: 'Total corporate value = $245.1M + $1,783.7M + $0.0M = $2,028.8M. Less Debt & Preferred ($860.0M) = $1,168.8M ÷ 50.0M shares = $23.38. (Footnote 17: adding $100M nonoperating assets raises total value to $2,128.8M, equity to $1,268.8M, and price by $2.00 to $25.38.)',
              formulaLatex: '\\hat{P}_0 = \\frac{\\$2,028.8\\text{M} - \\$860.0\\text{M}}{50.0\\text{M}} = \\frac{\\$1,168.8\\text{M}}{50.0\\text{M}} = \\$23.38',
              result: '$23.38/share ($25.38 with $100M NonOp)',
            },
          ],
          finalAnswer: 'Allied V_op = $2,028.8M · Equity = $1,168.8M · Intrinsic Value = $23.38/share',
          manualFormula: 'FCF = EBIT(1−T) + DEP − CAPEX − ΔNOWC; HV_N = FCF_N(1+g)/(WACC−g)',
        },
        {
          title: 'Multistage FCF With Nonoperating Assets (ST-4 · Shome Industries)',
          patternTag: 'Multistage FCF & Entity-to-Equity Bridge',
          sourceRef: 'Brigham & Houston 15e · Ch 9 ST-4 (p. 343 · App. A p. A-14 Verified)',
          scenario:
            'ST-4 CORPORATE VALUATION: Shome Industries retains and reinvests all its earnings, paying no dividends. Estimated free cash flows for the next 3 years are $5 million, $9 million, and $12 million, followed by constant 4% growth. Shome’s WACC is 10%, market value of debt and preferred stock totals $27.2727 million, non-operating assets are $10 million, and 5 million common shares are outstanding. Estimate Shome’s stock price.',
          steps: [
            {
              label: 'Step 1: Horizon Value at Year 3 (HV_3)',
              detail: 'Grow FCF_3 = $12M by 4% to get FCF_4 = $12.48M, then divide by (WACC − g) = 0.10 − 0.04 = 0.06.',
              formulaLatex: 'HV_3 = \\frac{\\$12\\text{M}(1.04)}{0.10 - 0.04} = \\frac{\\$12.48\\text{M}}{0.06} = \\$208\\text{M}',
              result: '$208.00M',
            },
            {
              label: 'Step 2: Value of Company’s Operations (V_op)',
              detail: 'Combine Year-3 FCF + HV_3 = $12M + $208M = $220M and discount all cash flows at WACC = 10%.',
              formulaLatex: 'V_{\\text{op}} = \\frac{5}{1.10} + \\frac{9}{1.10^2} + \\frac{220}{1.10^3} = 4.5454 + 7.4380 + 165.2893 = \\$177.2727\\text{M}',
              result: '$177.27M',
            },
            {
              label: 'Step 3: Entity-to-Equity Bridge & Price Per Share',
              detail: 'Add $10M non-operating assets = $187.2727M total firm value; subtract $27.2727M debt & preferred = $160.00M common equity; divide by 5M shares.',
              formulaLatex: 'P_0 = \\frac{\\$177.2727\\text{M} + \\$10\\text{M} - \\$27.2727\\text{M}}{5\\text{M}} = \\frac{\\$160\\text{M}}{5\\text{M}} = \\$32.00',
              result: '$32.00/share',
            },
          ],
          finalAnswer: 'HV_3 = $208.00M · V_op = $177.27M · Equity = $160.00M · P_0 = $32.00/share',
          manualFormula: 'Equity = V_op + NonOp − Debt − Pref; P_0 = Equity / Shares',
        },
      ],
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
        numericals: [
          {
            id: 'stk_c4_num',
            title: 'Problem 9-5 · Scampini Technologies Constant-Growth FCF',
            sourceRef: 'Brigham & Houston 15e · Problem 9-5 (p. 344)',
            difficulty: 'Core',
            marks: 5,
            patternTag: 'FCF Formula Build & Full Corporate Model',
            matchedExampleIndex: 1,
            prompt:
              '9-5 CORPORATE VALUATION: Scampini Technologies is expected to generate $25 million in free cash flow next year, and FCF is expected to grow at a constant rate of 4% per year indefinitely. Scampini has no debt or preferred stock, and its WACC is 10%. If Scampini has 40 million shares of stock outstanding, what is the stock’s value per share?',
            parts: [
              { id: 'vop', label: 'Intermediate: Value of operations V_op', unit: '$M', expected: 416.67, tolerance: 0.5, decimals: 2 },
              { id: 'p0', label: 'Stock value per share P_0', unit: '$', expected: 10.42, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              '$25M is already next year’s FCF (FCF_1), so do NOT multiply by 1.04!',
            ],
            manualFormula: 'V_op = FCF_1 / (WACC − g); P_0 = V_op / Shares (no debt/pref)',
            solutionSteps: [
              {
                label: 'Step 1: Capitalize Constant-Growth FCF_1 at (WACC − g)',
                detail: 'Divide $25M by (0.10 − 0.04) = 0.06.',
                formulaLatex: 'V_{\\text{op}} = \\frac{\\$25\\text{M}}{0.10 - 0.04} = \\$416.6667\\text{M} \\approx \\$416.67\\text{M}',
                result: '$416.67M',
              },
              {
                label: 'Step 2: Divide Equity Value by 40M Shares',
                detail: 'With zero debt, preferred stock, and non-operating assets, equity equals V_op.',
                formulaLatex: 'P_0 = \\frac{\\$416.6667\\text{M}}{40\\text{M}} = \\$10.4167 \\approx \\$10.42',
                result: '$10.42',
              },
            ],
          },
          {
            id: 'stk_c4_num_2',
            title: 'Problem 9-15 · Dantzler Corporation Multistage FCF',
            sourceRef: 'Brigham & Houston 15e · Problem 9-15 (p. 345)',
            difficulty: 'Exam Level',
            marks: 8,
            patternTag: 'Multistage FCF & Entity-to-Equity Bridge',
            matchedExampleIndex: 2,
            prompt:
              '9-15 CORPORATE VALUATION: Dantzler Corporation is a fast-growing supplier of office products. Analysts project the following free cash flows (FCFs) during the next 3 years, after which FCF is expected to grow at a constant 5% rate. Dantzler’s WACC is 11%.\na. What is Dantzler’s horizon, or continuing, value? (Hint: Find the value of all free cash flows beyond Year 3 discounted back to Year 3.)\nb. What is the firm’s market value today? Assume that Dantzler has zero non-operating assets.\nc. Suppose Dantzler has $112.60 million of debt and 25 million shares of stock outstanding. What is your estimate of the current price per share?',
            givenTable: {
              headers: ['Year', '0', '1', '2', '3'],
              rows: [['FCF ($ millions)', '', '−$11', '$17', '$45']],
            },
            parts: [
              { id: 'hv3', label: 'a. Horizon (continuing) value HV_3', unit: '$M', expected: 787.5, tolerance: 0.5, decimals: 2 },
              { id: 'vop', label: 'b. Firm’s market value today V_op', unit: '$M', expected: 612.6, tolerance: 0.5, decimals: 2 },
              { id: 'p0', label: 'c. Estimated current price per share', unit: '$', expected: 20.0, tolerance: 0.1, decimals: 2 },
            ],
            hints: [
              'HV_3 = $45M(1.05)/(0.11 − 0.05) = $787.50M.',
              'Keep the minus sign on Year-1 FCF (−$11M)! Discount (−11, +17, 45 + 787.50) at WACC = 11%.',
            ],
            manualFormula: 'HV_3 = FCF_3(1.05)/(0.11−0.05); P_0 = (V_op − Debt) / Shares',
            solutionSteps: [
              {
                label: 'a. Horizon Value at Year 3 (HV_3)',
                detail: 'FCF_4 = $45M(1.05) = $47.25M; divide by (0.11 − 0.05) = 0.06.',
                formulaLatex: 'HV_3 = \\frac{\\$45\\text{M}(1.05)}{0.11 - 0.05} = \\$787.50\\text{M}',
                result: '$787.50M',
              },
              {
                label: 'b. Firm’s Market Value Today (V_op)',
                detail: 'PV(FCF_1..3) = −11/1.11 (−9.910M) + 17/1.11^2 (13.798M) + 45/1.11^3 (32.904M) = $36.7913M. PV(HV_3) = 787.50/1.11^3 = $575.8132M. Total = $612.6045M ≈ $612.60M.',
                formulaLatex: 'V_{\\text{op}} = \\frac{-11}{1.11} + \\frac{17}{1.11^2} + \\frac{45 + 787.50}{1.11^3} = \\$612.60\\text{M}',
                result: '$612.60M',
              },
              {
                label: 'c. Intrinsic Price Per Share',
                detail: 'Subtract $112.60M debt from $612.6045M to get $500.00M common equity, then divide by 25M shares.',
                formulaLatex: 'P_0 = \\frac{\\$612.60\\text{M} - \\$112.60\\text{M}}{25\\text{M}} = \\$20.00',
                result: '$20.00',
              },
            ],
          },
          {
            id: 'stk_c4_num_3',
            title: 'Problem 9-19 · Brandtly Industries 4-Year FCF & Non-Operating Assets',
            sourceRef: 'Brigham & Houston 15e · Problem 9-19 (p. 346)',
            difficulty: 'Exam Level',
            marks: 9,
            patternTag: 'Multistage FCF & Entity-to-Equity Bridge',
            matchedExampleIndex: 2,
            prompt:
              '9-19 CORPORATE VALUATION: Brandtly Industries invests a large sum of money in R&D; as a result, it retains and reinvests all of its earnings. In other words, Brandtly does not pay any dividends, and it has no plans to pay dividends in the near future. A major pension fund is interested in purchasing Brandtly’s stock. The pension fund manager has estimated Brandtly’s free cash flows for the next 4 years as follows: $3 million, $6 million, $8 million, and $16 million. After the fourth year, free cash flow is projected to grow at a constant 3%. Brandtly’s WACC is 9%, the market value of its debt and preferred stock totals $75 million, the firm has $15 million in non-operating assets, and it has 7.5 million shares of common stock outstanding.\na. What is the present value of the free cash flows projected during the next 4 years?\nb. What is the firm’s horizon, or continuing, value?\nc. What is the market value of the company’s operations? What is the firm’s total market value today?\nd. What is an estimate of Brandtly’s price per share?',
            parts: [
              { id: 'pv_fcf', label: 'a. PV of FCFs for Years 1–4', unit: '$M', expected: 25.31, tolerance: 0.1, decimals: 2 },
              { id: 'hv4', label: 'b. Horizon (continuing) value HV_4', unit: '$M', expected: 274.67, tolerance: 0.2, decimals: 2 },
              { id: 'vop', label: 'c. Market value of operations V_op', unit: '$M', expected: 219.9, tolerance: 0.2, decimals: 2 },
              { id: 'total_v', label: 'c. Firm’s total market value today', unit: '$M', expected: 234.9, tolerance: 0.2, decimals: 2 },
              { id: 'p0', label: 'd. Estimated price per share', unit: '$', expected: 21.32, tolerance: 0.08, decimals: 2 },
            ],
            hints: [
              'Discount [$3M, $6M, $8M, $16M] at WACC = 9% and sum them for part a.',
              'Remember to ADD the $15M non-operating assets to V_op before subtracting $75M debt & preferred!',
            ],
            manualFormula: 'HV_4 = FCF_4(1.03)/(0.09−0.03); Equity = V_op + $15M − $75M',
            solutionSteps: [
              {
                label: 'a. PV of Explicit Free Cash Flows (Years 1–4)',
                detail: 'Discount at WACC = 9%: $3/1.09 ($2.7523M) + $6/1.09^2 ($5.0501M) + $8/1.09^3 ($6.1775M) + $16/1.09^4 ($11.3348M) = $25.3146M ≈ $25.31M.',
                formulaLatex: '\\text{PV}(\\text{FCF}_{1..4}) = 2.7523 + 5.0501 + 6.1775 + 11.3348 = \\$25.31\\text{M}',
                result: '$25.31M',
              },
              {
                label: 'b. Horizon Value at Year 4 (HV_4)',
                detail: 'FCF_5 = $16M(1.03) = $16.48M; divide by (0.09 − 0.03) = 0.06.',
                formulaLatex: 'HV_4 = \\frac{\\$16\\text{M}(1.03)}{0.09 - 0.03} = \\frac{\\$16.48\\text{M}}{0.06} = \\$274.6667\\text{M} \\approx \\$274.67\\text{M}',
                result: '$274.67M',
              },
              {
                label: 'c. Value of Operations & Total Firm Market Value',
                detail: 'PV(HV_4) = $274.6667M / 1.09^4 = $194.5808M. V_op = $25.3146M + $194.5808M = $219.8954M ≈ $219.90M. Add $15M non-operating assets → Total value = $234.8954M ≈ $234.90M.',
                formulaLatex: 'V_{\\text{op}} = \\$219.90\\text{M}, \\qquad \\text{Total Value} = \\$219.90\\text{M} + \\$15.00\\text{M} = \\$234.90\\text{M}',
                result: 'V_op = $219.90M · Total = $234.90M',
              },
              {
                label: 'd. Intrinsic Price Per Share',
                detail: 'Common equity = $234.8954M − $75.00M = $159.8954M. Divide by 7.5M shares.',
                formulaLatex: 'P_0 = \\frac{\\$159.8954\\text{M}}{7.5\\text{M}} = \\$21.3194 \\approx \\$21.32',
                result: '$21.32',
              },
            ],
          },
          {
            id: 'stk_c4_num_4',
            title: 'Problem 9-20 · Abner Airlines FCF Build & WACC vs. r_s Trap',
            sourceRef: 'Brigham & Houston 15e · Problem 9-20 (pp. 346–347 · App. B Verified)',
            difficulty: 'Challenge',
            marks: 9,
            patternTag: 'FCF Formula Build & Full Corporate Model',
            matchedExampleIndex: 1,
            prompt:
              '9-20 CORPORATE VALUE MODEL: Assume that today is December 31, 2018, and that the following information applies to Abner Airlines:\n• After-tax operating income [EBIT(1 − T)] for 2019 is expected to be $400 million.\n• The depreciation expense for 2019 is expected to be $140 million.\n• The capital expenditures for 2019 are expected to be $225 million.\n• No change is expected in net operating working capital.\n• The free cash flow is expected to grow at a constant rate of 6% per year.\n• The required return on equity is 14%.\n• The WACC is 10%.\n• The firm has $200 million of non-operating assets.\n• The market value of the company’s debt is $3.875 billion.\n• 200 million shares of stock are outstanding.\nUsing the corporate valuation model approach, what should be the company’s stock price today?',
            parts: [
              { id: 'fcf1', label: 'Intermediate: Expected 2019 FCF_1', unit: '$M', expected: 315.0, tolerance: 0.5, decimals: 2 },
              { id: 'vop', label: 'Intermediate: Value of operations V_op', unit: '$M', expected: 7875.0, tolerance: 5.0, decimals: 2 },
              { id: 'p0', label: 'Abner Airlines stock price today', unit: '$', expected: 21.0, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'FCF_1 = EBIT(1 − T) + DEP − CAPEX − ΔNOWC = 400 + 140 − 225 − 0.',
              'Ignore r_s = 14% (distractor!): ALWAYS discount FCF at WACC = 10%! And convert $3.875 billion debt to $3,875 million!',
            ],
            manualFormula: 'FCF_1 = EBIT(1−T)+DEP−CAPEX−ΔNOWC; V_op = FCF_1/(WACC−g)',
            solutionSteps: [
              {
                label: 'Step 1: Compute Expected 2019 Free Cash Flow (FCF_1)',
                detail: 'Add depreciation back to NOPAT and subtract gross capital expenditures and ΔNOWC.',
                formulaLatex: 'FCF_{2019} = \\$400\\text{M} + \\$140\\text{M} - \\$225\\text{M} - \\$0 = \\$315\\text{M}',
                result: '$315.00M',
              },
              {
                label: 'Step 2: Value of Operations Using WACC = 10% (Not r_s = 14%!)',
                detail: 'Capitalize FCF_1 at (WACC − g) = 0.10 − 0.06 = 0.04.',
                formulaLatex: 'V_{\\text{op}} = \\frac{\\$315\\text{M}}{0.10 - 0.06} = \\$7,875\\text{M}',
                result: '$7,875.00M',
              },
              {
                label: 'Step 3: Bridge to Equity (Matching $M Units) & Share Price',
                detail: 'Total value = $7,875M + $200M = $8,075M. Convert $3.875B debt = $3,875M. Equity = $8,075M − $3,875M = $4,200M ÷ 200M shares = $21.00.',
                formulaLatex: 'P_0 = \\frac{\\$7,875\\text{M} + \\$200\\text{M} - \\$3,875\\text{M}}{200\\text{M}} = \\frac{\\$4,200\\text{M}}{200\\text{M}} = \\$21.00',
                result: '$21.00',
              },
            ],
          },
          {
            id: 'stk_c4_num_5',
            title: 'Problem 9-22(d) · Taussig Technologies 10-Year FCF Corporate Valuation',
            sourceRef: 'Brigham & Houston 15e · Comprehensive Problem 9-22(d) (p. 347)',
            difficulty: 'Challenge',
            marks: 10,
            patternTag: 'Multistage FCF & Entity-to-Equity Bridge',
            matchedExampleIndex: 2,
            prompt:
              '9-22 NONCONSTANT GROWTH AND CORPORATE VALUATION: Rework problem 9-18, parts a, b, and c, using a spreadsheet model. For part b, calculate the price, dividend yield, and capital gains yield as called for in the problem. After completing parts a through c, answer the following additional question, using the spreadsheet model:\nd. TTC recently introduced a new line of products that has been wildly successful. On the basis of this success and anticipated future success, the following free cash flows were projected:\nAfter the tenth year, TTC’s financial planners anticipate that its free cash flow will grow at a constant rate of 6%. Also, the firm concluded that the new product caused the WACC to fall to 9%. The market value of TTC’s debt is $1,200 million, it uses no preferred stock, it has zero non-operating assets; and there are 20 million shares of common stock outstanding. Use the corporate valuation model to value the stock.',
            givenTable: {
              headers: ['Year', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
              rows: [['FCF', '$5.5', '$12.1', '$23.8', '$44.1', '$69.0', '$88.8', '$107.5', '$128.9', '$147.1', '$161.3']],
            },
            parts: [
              { id: 'pv_fcf', label: 'Intermediate: PV of FCFs (Years 1–10)', unit: '$M', expected: 422.0, tolerance: 0.5, decimals: 2 },
              { id: 'hv10', label: 'Intermediate: Horizon value HV_10', unit: '$M', expected: 5699.27, tolerance: 1.5, decimals: 2 },
              { id: 'vop', label: 'Intermediate: Value of operations V_op', unit: '$M', expected: 2829.44, tolerance: 1.5, decimals: 2 },
              { id: 'p0', label: 'd. TTC stock value per share', unit: '$', expected: 81.47, tolerance: 0.15, decimals: 2 },
            ],
            hints: [
              'All FCFs in the table are in $ millions (matching $1,200M debt).',
              'HV_10 = $161.3M(1.06)/(0.09 − 0.06) = $5,699.27M; discount HV_10 back 10 years at WACC = 9%!',
            ],
            manualFormula: 'HV_10 = FCF_10(1.06)/(0.09−0.06); P_0 = (PV(FCF_1..10) + HV_10/1.09^10 − Debt) / 20M',
            solutionSteps: [
              {
                label: 'Step 1: Discount Explicit 10-Year FCFs at WACC = 9%',
                detail: 'PVs ($M): Yr1 5.05 + Yr2 10.18 + Yr3 18.38 + Yr4 31.24 + Yr5 44.85 + Yr6 52.95 + Yr7 58.81 + Yr8 64.69 + Yr9 67.73 + Yr10 68.13 = $422.0041M ≈ $422.00M.',
                formulaLatex: '\\text{PV}(\\text{FCF}_{1..10}) = \\sum_{t=1}^{10} \\frac{FCF_t}{1.09^t} = \\$422.00\\text{M}',
                result: '$422.00M',
              },
              {
                label: 'Step 2: Horizon Value HV_10 and Its Present Value',
                detail: 'FCF_11 = $161.3M(1.06) = $170.978M. Divide by (0.09 − 0.06) = 0.03 to get HV_10 = $5,699.2667M, then discount by 1.09^10.',
                formulaLatex: 'HV_{10} = \\frac{\\$170.978\\text{M}}{0.03} = \\$5,699.27\\text{M}, \\qquad \\text{PV}(HV_{10}) = \\frac{\\$5,699.2667\\text{M}}{1.09^{10}} = \\$2,407.43\\text{M}',
                result: 'HV_10 = $5,699.27M · PV = $2,407.43M',
              },
              {
                label: 'Step 3: Value of Operations, Equity & Share Price',
                detail: 'V_op = $422.0041M + $2,407.4318M = $2,829.4359M. Subtract $1,200M debt → $1,629.4359M equity ÷ 20M shares = $81.4718 ≈ $81.47.',
                formulaLatex: 'P_0 = \\frac{\\$2,829.44\\text{M} - \\$1,200\\text{M}}{20\\text{M}} = \\frac{\\$1,629.44\\text{M}}{20\\text{M}} = \\$81.47',
                result: '$81.47',
              },
            ],
          },
        ],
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
      walkthroughs: [
        {
          title: 'Perpetual & Finite-Maturity Preferred Stock (Allied Food Discussion)',
          patternTag: 'Perpetual Preferred Valuation & Yield',
          sourceRef: 'Brigham & Houston 15e · Section 9-8, Eq. 9.10 & 9.10a (p. 342)',
          scenario:
            'Allied Food has no preferred outstanding, but discussions about such an issue suggested that its preferred should pay a dividend of $10 per year. Its required return is 10.3%. Find its value as a perpetuity (Eq. 9.10), and also verify the textbook’s finite 50-year maturity note (if required return is 8% vs. 10%, FV = $100).',
          steps: [
            {
              label: 'Step 1: Perpetual Preferred Value (Eq. 9.10)',
              detail: 'Because perpetual preferred stock pays fixed D_p = $10.00 forever (g = 0), divide by required return r_p = 0.103.',
              formulaLatex: 'V_p = \\frac{D_p}{r_p} = \\frac{\\$10.00}{0.103} = \\$97.09',
              result: '$97.09',
            },
            {
              label: 'Step 2: Solving for Expected Yield r̂_p (Eq. 9.10a)',
              detail: 'Rearranging Eq. 9.10 solves for expected return given price and dividend: r̂_p = $10.00 / $97.09 = 10.30%. (For quarterly payouts D_q, multiply D_q/V_p by 4 for nominal and compound [(1 + D_q/V_p)^4 − 1] for EFF%.)',
              formulaLatex: '\\hat{r}_p = \\frac{D_p}{V_p} = \\frac{\\$10.00}{\\$97.09} = 10.30\\%',
              result: '10.30%',
            },
            {
              label: 'Step 3: Compare With a 50-Year Finite-Maturity Preferred',
              detail: 'If it matured in 50 years (N = 50, PMT = $10, FV = $100): at r_p = 8%, V_p = $124.47; if r_p rose to 10%, V_p = $100.00 (par).',
              formulaLatex: 'V_p(N=50,\\; r_p=8\\%) = \\$124.47, \\qquad V_p(N=50,\\; r_p=10\\%) = \\$100.00',
              result: '$124.47 (at 8%) · $100.00 (at 10%)',
            },
          ],
          finalAnswer: 'Perpetual V_p = $97.09 · r̂_p = 10.30% · 50-yr V_p = $124.47 (@ 8%) / $100.00 (@ 10%)',
          manualFormula: 'V_p = D_p / r_p; r̂_p = D_p / V_p',
        },
        {
          title: 'Stock Market Equilibrium Adjustment (Appendix 9A-1 · Stock X)',
          patternTag: 'CAPM & Equilibrium Adjustment',
          sourceRef: 'Brigham & Houston 15e · Appendix 9A-1 (pp. 351–352)',
          scenario:
            'The risk-free rate is 3%, the market risk premium is 5%, and Stock X has a beta of 2.0. Stock X’s last dividend was D_0 = $1.9231 with constant expected growth g = 4% (so D_1 = $2.00). Current price P_0 is $25. Should an investor buy, sell, or hold Stock X, and what price restores equilibrium?',
          steps: [
            {
              label: 'Step 1: Compute Required Return r_X (CAPM) vs. Expected Return r̂_X',
              detail: 'From the SML: r_X = 3% + (5%)(2.0) = 13%. At P_0 = $25, r̂_X = $2/$25 + 4% = 8% + 4% = 12% (< 13%, plotting below the SML).',
              formulaLatex: 'r_X = 3\\% + 5\\%(2.0) = 13\\%, \\qquad \\hat{r}_X = \\frac{\\$2.00}{\\$25.00} + 4\\% = 12\\% < 13\\%',
              result: 'r_X = 13%, r̂_X = 12% (Overpriced → Sell)',
            },
            {
              label: 'Step 2: Adjust Price Until r̂_X = r_X (Equilibrium)',
              detail: 'Because expected return (12%) is below required return (13%), owners sell and drive the price down until equilibrium P_0 = $22.22, where r̂_X = $2.00/$22.22 + 4% = 9% + 4% = 13%.',
              formulaLatex: '\\hat{P}_0 = \\frac{\\$2.00}{0.13 - 0.04} = \\$22.22 \\implies \\hat{r}_X = \\frac{\\$2.00}{\\$22.22} + 4\\% = 13\\% = r_X',
              result: '$22.22',
            },
          ],
          finalAnswer: 'Sell at $25 (12% < 13%) · Equilibrium Price = $22.22 (r̂_X = r_X = 13%)',
          manualFormula: 'r_i = r_RF + (RP_M)b_i; Equilibrium: r̂_i = r_i and P_0 = P̂_0',
        },
        {
          title: 'Changes in Equilibrium Stock Prices (Appendix 9A-2 · Stock X Shock Table)',
          patternTag: 'Equilibrium Sensitivity to Macro & Beta Shifts',
          sourceRef: 'Brigham & Houston 15e · Appendix 9A-2 (pp. 352–353)',
          scenario:
            'Assume Stock X is in equilibrium selling at $22.22 per share. Now suppose economic and firm conditions change simultaneously as shown in the Appendix 9A-2 table. Determine the new required return r_X and new equilibrium price P̂_0.',
          givenTable: {
            headers: ['Variable Value', 'Original', 'New'],
            rows: [
              ['Risk-free rate, r_RF', '3%', '2%'],
              ['Market risk premium, r_M − r_RF', '5%', '4%'],
              ['Stock X’s beta coefficient, b_X', '2.0', '1.25'],
              ['Stock X’s expected growth rate, g_X', '4%', '5%'],
              ['D_0', '$1.9231', '$1.9231'],
              ['Price of Stock X', '$22.22', '?'],
            ],
          },
          steps: [
            {
              label: 'Step 1: Recompute Required Return r_X Under New Conditions',
              detail: 'The drops in r_RF, RP_M, and beta each lower r_X from 13% down to 7%.',
              formulaLatex: '\\text{Original } r_X = 3\\% + 5\\%(2.0) = 13\\%, \\qquad \\text{New } r_X = 2\\% + 4\\%(1.25) = 7\\%',
              result: 'r_X drops from 13% to 7%',
            },
            {
              label: 'Step 2: Revalue Stock X Using New r_X = 7% and New g = 5%',
              detail: 'Every change boosts price: D_1 rises to $1.9231(1.05) = $2.0193 while (r_X − g) shrinks from 0.09 to 0.02, sending P̂_0 up 354% from $22.22 to $100.96.',
              formulaLatex: '\\text{New } \\hat{P}_0 = \\frac{\\$1.9231(1.05)}{0.07 - 0.05} = \\frac{\\$2.0193}{0.02} = \\$100.96',
              result: '$100.96 (+354%)',
            },
            {
              label: 'Step 3: Confirm Equilibrium Return Equality',
              detail: 'At $100.96, expected return equals the new 7% required return.',
              formulaLatex: '\\hat{r}_X = \\frac{\\$2.0193}{\\$100.96} + 5\\% = 7\\% = r_X',
              result: '7% = 7%',
            },
          ],
          finalAnswer: 'New r_X = 7% · New Equilibrium Price = $100.96 (up ≈ 354%)',
          manualFormula: 'Recompute r_i = r_RF + (r_M − r_RF)b_i, then P̂_0 = D_1 / (r_i − g)',
        },
      ],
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
        numericals: [
          {
            id: 'stk_c5_num',
            title: 'Problem 9-6 · Farley Inc. Perpetual Preferred Required Return',
            sourceRef: 'Brigham & Houston 15e · Problem 9-6 (p. 344 · App. B Verified)',
            difficulty: 'Core',
            marks: 4,
            patternTag: 'Perpetual Preferred Valuation & Yield',
            matchedExampleIndex: 0,
            prompt:
              '9-6 PREFERRED STOCK VALUATION: Farley Inc. has perpetual preferred stock outstanding that sells for $30 a share and pays a dividend of $2.75 at the end of each year. What is the required rate of return?',
            parts: [
              { id: 'rp', label: 'Required rate of return r_p', unit: '%', expected: 9.17, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'Perpetual preferred has zero growth, so r_p = D_p / V_p.',
            ],
            manualFormula: 'r_p = D_p / V_p',
            solutionSteps: [
              {
                label: 'Apply Eq. 9.10a',
                detail: 'Divide annual preferred dividend $2.75 by market price $30.00.',
                formulaLatex: 'r_p = \\frac{D_p}{V_p} = \\frac{\\$2.75}{\\$30.00} = 9.1667\\% \\approx 9.17\\%',
                result: '9.17%',
              },
            ],
          },
          {
            id: 'stk_c5_num_2',
            title: 'Problem 9-7 · Perpetual Preferred Return Across Market Prices',
            sourceRef: 'Brigham & Houston 15e · Problem 9-7 (p. 344)',
            difficulty: 'Core',
            marks: 6,
            patternTag: 'Perpetual Preferred Valuation & Yield',
            matchedExampleIndex: 0,
            prompt:
              '9-7 PREFERRED STOCK RATE OF RETURN: What will be the nominal rate of return on a perpetual preferred stock with a $100 par value, a stated dividend of 10% of par, and a current market price of (a) $61, (b) $90, (c) $100, and (d) $138?',
            parts: [
              { id: 'p61', label: 'a. Return at market price = $61', unit: '%', expected: 16.39, tolerance: 0.05, decimals: 2 },
              { id: 'p90', label: 'b. Return at market price = $90', unit: '%', expected: 11.11, tolerance: 0.05, decimals: 2 },
              { id: 'p100', label: 'c. Return at market price = $100', unit: '%', expected: 10.0, tolerance: 0.05, decimals: 2 },
              { id: 'p138', label: 'd. Return at market price = $138', unit: '%', expected: 7.25, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'Annual dividend D_p = 10% × $100 par = $10.00 stays FIXED across all four prices!',
            ],
            manualFormula: 'r_p = (Stated % × Par) / V_p',
            solutionSteps: [
              {
                label: 'Fixed Dividend D_p = $10.00 Divided by Each Market Price',
                detail: 'As market price rises, fixed dividend yield r_p falls inversely.',
                formulaLatex: 'a: \\frac{10}{61}=16.39\\%,\\; b: \\frac{10}{90}=11.11\\%,\\; c: \\frac{10}{100}=10.00\\%,\\; d: \\frac{10}{138}=7.25\\%',
                result: '16.39% · 11.11% · 10.00% · 7.25%',
              },
            ],
          },
          {
            id: 'stk_c5_num_3',
            title: 'Problem 9-8 · Earley Corporation Preferred Value & Yield Sensitivity',
            sourceRef: 'Brigham & Houston 15e · Problem 9-8 (p. 344 · App. B Verified)',
            difficulty: 'Exam Level',
            marks: 6,
            patternTag: 'Perpetual Preferred Valuation & Yield',
            matchedExampleIndex: 0,
            prompt:
              '9-8 PREFERRED STOCK VALUATION: Earley Corporation issued perpetual preferred stock with an 8% annual dividend. The stock currently yields 7%, and its par value is $100.\na. What is the stock’s value?\nb. Suppose interest rates rise and pull the preferred stock’s yield up to 9%. What is its new market value?',
            parts: [
              { id: 'v7', label: 'a. Stock value at 7% yield', unit: '$', expected: 114.29, tolerance: 0.05, decimals: 2 },
              { id: 'v9', label: 'b. New market value at 9% yield', unit: '$', expected: 88.89, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'D_p = 8% × $100 par = $8.00/year. Apply V_p = D_p / r_p at 7% and at 9%.',
            ],
            manualFormula: 'V_p = D_p / r_p',
            solutionSteps: [
              {
                label: 'a. Value at 7% Yield',
                detail: 'Fixed dividend D_p = 8% × $100 = $8.00; divide by 0.07.',
                formulaLatex: 'V_p(7\\%) = \\frac{\\$8.00}{0.07} = \\$114.2857 \\approx \\$114.29',
                result: '$114.29',
              },
              {
                label: 'b. New Value at 9% Yield',
                detail: 'Rising rates pull the fixed-dividend preferred share price sharply down below par.',
                formulaLatex: 'V_p(9\\%) = \\frac{\\$8.00}{0.09} = \\$88.8889 \\approx \\$88.89',
                result: '$88.89',
              },
            ],
          },
          {
            id: 'stk_c5_num_4',
            title: 'Problem 9-9 · Avondale Aeronautics Quarterly Preferred Returns',
            sourceRef: 'Brigham & Houston 15e · Problem 9-9 (p. 345)',
            difficulty: 'Exam Level',
            marks: 6,
            patternTag: 'Quarterly Preferred Yield (EFF%)',
            matchedExampleIndex: 0,
            prompt:
              '9-9 PREFERRED STOCK RETURNS: Avondale Aeronautics has perpetual preferred stock outstanding with a par value of $100. The stock pays a quarterly dividend of $1.00 and its current price is $45.\na. What is its nominal annual rate of return?\nb. What is its effective annual rate of return?',
            parts: [
              { id: 'nom', label: 'a. Nominal annual rate of return', unit: '%', expected: 8.89, tolerance: 0.05, decimals: 2 },
              { id: 'eff', label: 'b. Effective annual rate of return (EFF%)', unit: '%', expected: 9.19, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'Quarterly periodic return r_q = $1.00 / $45.00 = 2.2222% per quarter.',
              'Nominal = 4 × r_q; EFF% = (1 + r_q)^4 − 1.',
            ],
            manualFormula: 'r_Nom = 4(D_q / V_p); EFF% = (1 + D_q / V_p)^4 − 1',
            solutionSteps: [
              {
                label: 'a. Nominal Annual Rate of Return',
                detail: 'Annual dividend = 4 × $1.00 = $4.00. Divide by market price V_p = $45.00 (ignoring $100 par!).',
                formulaLatex: 'r_{\\text{Nom}} = \\frac{4 \\times \\$1.00}{\\$45.00} = 8.8889\\% \\approx 8.89\\%',
                result: '8.89%',
              },
              {
                label: 'b. Effective Annual Rate of Return (EFF%)',
                detail: 'Compound the quarterly yield r_q = $1/$45 = 0.022222 over 4 quarters.',
                formulaLatex: '\\text{EFF\\%} = \\left(1 + \\frac{1.00}{45.00}\\right)^4 - 1 = (1.022222)^4 - 1 = 9.1896\\% \\approx 9.19\\%',
                result: '9.19%',
              },
            ],
          },
          {
            id: 'stk_c5_num_5',
            title: 'Problem 9A-2 · Upton Company Equilibrium Stock Price Shifts',
            sourceRef: 'Brigham & Houston 15e · Appendix 9A, Problem 9A-2 (p. 354 · App. B Verified)',
            difficulty: 'Challenge',
            marks: 10,
            patternTag: 'Equilibrium Sensitivity to Macro & Beta Shifts',
            matchedExampleIndex: 2,
            prompt:
              '9A-2 EQUILIBRIUM STOCK PRICE: The risk-free rate of return, r_RF, is 6%; the required rate of return on the market, r_M, is 10%, and Upton Company’s stock has a beta coefficient of 1.5.\na. If the dividend expected during the coming year, D_1, is $2.25 and if g = a constant 5%, at what price should Upton’s stock sell?\nb. Now suppose the Federal Reserve Board increases the money supply, causing the risk-free rate to drop to 5% and r_M to fall to 9%. What would happen to Upton’s price?\nc. In addition to the change in part b, suppose investors’ risk aversion declines and this, combined with the decline in r_RF, causes r_M to fall to 8%. Now what is Upton’s price?\nd. Suppose Upton has a change in management. The new group institutes policies that increase the expected constant growth rate from 5% to 6%. Also, the new management smoothes out fluctuations in sales and profits, causing beta to decline from 1.5 to 1.3. Assume that r_RF and r_M are equal to the values in part c. After all these changes, what is its new equilibrium price? (Note: D_1 is now $2.27.)',
            parts: [
              { id: 'pa', label: 'a. Initial equilibrium price P̂_0', unit: '$', expected: 32.14, tolerance: 0.08, decimals: 2 },
              { id: 'pb', label: 'b. Price after Fed drop (r_RF=5%, r_M=9%)', unit: '$', expected: 37.5, tolerance: 0.08, decimals: 2 },
              { id: 'pc', label: 'c. Price after risk-aversion drop (r_M=8%)', unit: '$', expected: 50.0, tolerance: 0.1, decimals: 2 },
              { id: 'pd', label: 'd. Price after management overhaul (D_1=$2.27)', unit: '$', expected: 78.28, tolerance: 0.15, decimals: 2 },
            ],
            hints: [
              'Track CAPM step by step: (a) r = 6% + 1.5(4%) = 12%; (b) r = 5% + 1.5(4%) = 11%; (c) r = 5% + 1.5(3%) = 9.5%; (d) r = 5% + 1.3(3%) = 8.9%.',
              'In part d, don’t miss the updated D_1 = $2.27 AND new g = 6%!',
            ],
            manualFormula: 'r_s = r_RF + (r_M − r_RF)b; P̂_0 = D_1 / (r_s − g)',
            solutionSteps: [
              {
                label: 'a. Initial Equilibrium Price',
                detail: 'r_s = 6% + 1.5(10% − 6%) = 12.0%. Divide D_1 = $2.25 by (0.12 − 0.05) = 0.07.',
                formulaLatex: '\\hat{P}_0 = \\frac{\\$2.25}{0.12 - 0.05} = \\$32.1429 \\approx \\$32.14',
                result: '$32.14',
              },
              {
                label: 'b. After Fed Drops r_RF to 5% and r_M to 9%',
                detail: 'RP_M stays 4%, so r_s = 5% + 1.5(4%) = 11.0%. Price rises to $2.25 / (0.11 − 0.05) = $37.50.',
                formulaLatex: '\\hat{P}_0 = \\frac{\\$2.25}{0.11 - 0.05} = \\$37.50',
                result: '$37.50',
              },
              {
                label: 'c. After Risk Aversion Drops (r_RF = 5%, r_M = 8%)',
                detail: 'RP_M falls to 3%, so r_s = 5% + 1.5(3%) = 9.5%. Divide $2.25 by (0.095 − 0.05) = 0.045.',
                formulaLatex: '\\hat{P}_0 = \\frac{\\$2.25}{0.095 - 0.05} = \\$50.00',
                result: '$50.00',
              },
              {
                label: 'd. After Management Overhaul (b = 1.3, g = 6%, D_1 = $2.27)',
                detail: 'r_s = 5% + 1.3(8% − 5%) = 8.9%. Divide $2.27 by (0.089 − 0.06) = 0.029.',
                formulaLatex: '\\hat{P}_0 = \\frac{\\$2.27}{0.089 - 0.06} = \\$78.2759 \\approx \\$78.28',
                result: '$78.28',
              },
            ],
          },
        ],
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
