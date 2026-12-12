import type { ModuleSectionContent } from '../../types';

export const riskReturnData: ModuleSectionContent = {
  id: 'risk-return',
  overview:
    'Risk and Rates of Return (Brigham & Houston 15e Chapter 8 · Whiteboard Ch 8, plus Ch 2 Sec. 2-7 Market Efficiency) teaches how to measure stand-alone risk (discrete probability σ, historical Est. σ with N − 1, CV, and Sharpe Ratio), quantify diversification and correlation ρ, calculate portfolio Beta, and price securities via the CAPM Security Market Line (SML).',
  learningGoals: [
    'Calculate expected return (r̂), standard deviation (σ), Coefficient of Variation (CV), and Sharpe Ratio from discrete state probabilities.',
    'Compute historical average returns and Estimated Sample Standard Deviation (Est. σ) dividing by (N − 1) per Equation 8.2a.',
    'Explain how combining assets with ρ < +1.0 reduces unsystematic (diversifiable) risk down to systematic market risk.',
    'Calculate Beta from historical slope or correlation (σ_i / σ_M)ρ, compute portfolio Beta, model SML shifts (inflation vs. risk aversion), and distinguish EMH forms & Fama-French empirical concerns (Sec. 8-5).',
  ],
  analogy: {
    title: 'Why Holding One Umbrella Seller Is Risky—Until You Pair It With Sunglasses',
    headline: 'Investors pay you for weather swings only if you can’t diversify them away.',
    paragraphs: [
      'Think of two businesses (like Figures 8.4 Stocks W and M, or Pay Up Inc. in 15e Sec. 8-3): Sunny Sunglasses booms during dry summers and flops in rain; RainShield Umbrellas booms in monsoons and stalls in sunshine. Held alone, both stocks swing wildly (high σ). Combine them 50/50 and the ups and downs cancel—stabilizing your total portfolio!',
      'Because diversified investors hold large ~40–50 stock portfolios or index funds, company-specific risk (strikes, lawsuits, R&D misses) washes out. Therefore, CAPM says the market pays a risk premium ONLY for systematic market Beta (b_i), never for diversifiable volatility!',
    ],
    takeaway:
      'Use σ, CV, and Sharpe Ratio to compare stand-alone investments; use Beta (b_i) inside a well-diversified portfolio!',
  },
  keyFormulas: [
    {
      label: 'Discrete Probability vs. Historical Est. σ (Same Deviation Square Twin)',
      latex: '\\sigma_{\\text{prob}} = \\sqrt{\\sum P_i(r_i - \\hat{r})^2} \\quad\\Longleftrightarrow\\quad \\text{Est. } \\sigma_{\\text{hist}} = \\sqrt{\\frac{\\sum (r_t - \\bar{r})^2}{N - 1}}',
      note: 'Identical squared-deviation core: multiply by P_i for future states, divide by (N − 1) for past years',
    },
    {
      label: 'CV vs. Sharpe Ratio & Linear Weighted Averages (r̂_p ↔ b_p)',
      latex: 'CV = \\frac{\\sigma}{\\hat{r}}, \\;\\; \\text{Sharpe} = \\frac{\\hat{r} - r_{RF}}{\\sigma} \\qquad \\hat{r}_p = \\sum w_i\\hat{r}_i \\;\\Longleftrightarrow\\; b_p = \\sum w_i b_i',
      note: 'Return and Beta share the exact same linear weighted sum; σ_p is non-linear via ρ_12',
    },
    {
      label: 'Beta Slope Formula & Portfolio Beta Swap Shortcut',
      latex: 'b_i = \\left(\\frac{\\sigma_i}{\\sigma_M}\\right)\\rho_{i,M} = \\frac{\\text{Cov}(r_i, r_M)}{\\sigma_M^2} \\qquad b_{\\text{new}} = b_{\\text{old}} + \\frac{b_{\\text{bought}} - b_{\\text{sold}}}{N}',
      note: 'Covariance links σ_p (numerator) and Beta (divide by Market Variance σ_M²)',
    },
    {
      label: 'CAPM Security Market Line & Shift Equation (15e Eq. 8.6 / 8.7)',
      latex: 'r_i = (r^* + \\text{IP}) + (RP_M)b_i \\quad\\implies\\quad \\Delta r_i = \\Delta\\text{IP} + b_i(\\Delta RP_M)',
      note: 'Same linear equation shows total required return AND inflation / risk-aversion shifts!',
    },
  ],
  mentalModelTitle: 'Stand-Alone vs. Portfolio Risk Architecture (15e Ch 8)',
  mentalModelPoints: [
    {
      title: 'Distribute Probabilities P_i vs. Divide Historical Samples by (N − 1)',
      detail:
        'Check whether a table gives future economic state probabilities P_i (Boom/Normal/Recession summing to 1.00) or past calendar years (2013–2017). Probabilities multiply squared deviations directly by P_i (Eq. 8.2); historical years divide summed squared deviations by (N - 1) (Eq. 8.2a).',
      formulaLatex: '\\sigma_{\\text{prob}} = \\sqrt{\\sum (r_i - \\hat{r})^2 P_i} \\quad \\Big| \\quad \\text{Est. }\\sigma_{\\text{hist}} = \\sqrt{\\frac{\\sum (r_t - \\bar{r})^2}{N - 1}}',
    },
    {
      title: 'Sharpe Ratio vs. Coefficient of Variation (Sec. 8-2D)',
      detail:
        'Lower CV (= σ / r̂) means less risk per unit of return. HIGHER Sharpe Ratio (= (Return − r_RF) / σ) means superior excess return above the risk-free rate per unit of risk! Note that if expected return exceeds r_RF cleanly, Sharpe Ratio and CV rank safely.',
      formulaLatex: '\\text{Sharpe} = \\frac{\\text{Return} - r_{RF}}{\\sigma} \\qquad CV = \\frac{\\sigma}{\\hat{r}}',
    },
    {
      title: 'Portfolio Risk Drops Below Average SD Whenever ρ < +1.0',
      detail:
        'Because diversification eliminates diversifiable risk when asset correlation ρ < +1.0, combining 40–50 randomly picked stocks drives total σ_p toward the market’s minimum attainable floor (~20%). Only ρ = +1.0 gives zero diversification benefit!',
      formulaLatex: '\\sigma_p = \\sqrt{w_1^2\\sigma_1^2 + w_2^2\\sigma_2^2 + 2w_1w_2\\rho_{12}\\sigma_1\\sigma_2} < w_1\\sigma_1 + w_2\\sigma_2',
    },
    {
      title: 'Intercept Shifts vs. Slope Rotations on the SML (Sec. 8-4)',
      detail:
        'A jump in expected inflation raises r_RF and shifts the entire SML UP in parallel (every stock rises equally regardless of beta). An increase in investor risk aversion steepens RP_M (rotating SML upward around r_RF), hitting high-beta stocks much harder than low-beta stocks.',
      formulaLatex: '\\Delta r_i = \\Delta IP + b_i(\\Delta RP_M)',
    },
    {
      title: 'EMH (Sec. 2-7) & Empirical CAPM Critique (Fama-French, Sec. 8-5)',
      detail:
        'Weak EMH = past price patterns cannot earn excess returns; Semistrong EMH = all public info is priced in; Strong EMH = even inside info is priced in (often fails in practice). Section 8-5 notes Fama & French’s finding that Size and Market/Book ratios explain historical stock returns better than beta, though single-factor CAPM remains standard on corporate finance exams.',
    },
  ],
  conceptSections: [
    {
      id: 'rr-c1',
      number: '01',
      title: 'Expected Return, SD, CV & Sharpe Ratio (Sec. 8-2A to 8-2D)',
      subtitle: 'Evaluating stand-alone probability distributions (Martin Products & U.S. Water) using σ, CV & Sharpe Ratio.',
      intuition: [
        'In 15e Table 8.1, Martin Products and U.S. Water both have a 10% expected return r̂ = Sum(P_i × r_i). Yet in a weak economy Martin loses -60% while U.S. Water still earns +5%! Expected return alone cannot separate safe from reckless investments.',
        'Standard deviation σ measures how tightly outcomes cluster around r̂: Martin has σ = 54.22%, while U.S. Water has σ = 3.87%. When two stocks also have different expected returns, use two standardized tie-breakers: Coefficient of Variation (CV = σ / r̂, where LOWER is better) and Sharpe Ratio ((Return - r_RF) / σ, where HIGHER is better!).',
      ],
      formulaLatex: '\\hat{r} = \\sum_{i=1}^N P_i r_i \\qquad \\sigma = \\sqrt{\\sum_{i=1}^N (r_i - \\hat{r})^2 P_i} \\qquad CV = \\frac{\\sigma}{\\hat{r}} \\qquad \\text{Sharpe} = \\frac{\\text{Return} - r_{RF}}{\\sigma}',
      formulaNote: 'Brigham & Houston 15e Equations 8.1, 8.2, 8.3 & Sec. 8-2D Appendix C',
      symbolLegend: [
        { symbol: 'P_i', meaning: 'Probability of economic demand state i (weights sum to 1.00)' },
        { symbol: 'CV', meaning: 'Standard deviation divided by expected return (risk per unit return)' },
        { symbol: 'Sharpe', meaning: 'Excess return over r_RF divided by σ (risk-adjusted performance)' },
      ],
      deepExplanation: [
        'For Martin Products vs. U.S. Water assuming r_RF = 4% (Sec. 8-2D): U.S. Water’s CV is 3.87/10 = 0.39 and Sharpe Ratio is (10% - 4%)/3.87% = 1.55. Martin’s CV is 54.22/10 = 5.42 and Sharpe Ratio is (10% - 4%)/54.22% = 0.11. Both criteria agree: U.S. Water dominates on a stand-alone risk-adjusted basis!',
        'Important warning on negative or tiny expected returns: CV can break down or look misleading when r̂ ≤ 0 or close to zero, whereas Sharpe Ratio remains clean by measuring excess return above Treasury bills in the numerator.',
      ],
      walkthrough: {
        title: 'Martin Products Discrete Mean, SD, CV & Sharpe Ratio (Table 8.1 & 8.2)',
        sourceRef: 'Brigham & Houston 15e · Table 8.1, Table 8.2 & Sec. 8-2D',
        scenario: 'Martin Products has returns +80% (P = 0.30 Strong), +10% (P = 0.40 Normal), and -60% (P = 0.30 Weak). Given r_RF = 4%, compute r̂, σ, CV, and Sharpe Ratio.',
        steps: [
          {
            label: 'Step 1: Compute Expected Return r̂',
            detail: '0.30(80%) + 0.40(10%) + 0.30(-60%) = 24% + 4% - 18% = 10.0%.',
            formulaLatex: '\\hat{r} = 10.0\\%',
          },
          {
            label: 'Step 2: Sum P_i × (r_i - r̂)^2 & Extract σ, CV, Sharpe',
            detail: 'Variance = 0.30(70%)^2 + 0.40(0%)^2 + 0.30(-70%)^2 = 2,940 (%^2) = 0.2940 → σ = sqrt(0.2940) = 54.22%.',
            formulaLatex: '\\sigma = 54.22\\%, \\quad CV = 5.42, \\quad \\text{Sharpe} = \\frac{10\\% - 4\\%}{54.22\\%} = 0.11',
          },
        ],
        finalAnswer: 'r̂ = 10.0% · σ = 54.22% · CV = 5.42 · Sharpe = 0.11',
      },
      commonMistake: {
        trap: 'Using (N - 1) on a probability distribution OR flipping the Sharpe Ratio numerator to (r_RF - Return)',
        whyWrong: 'Probability distributions already give exact weights P_i summing to 1.00 (no N - 1 denominator), and Sharpe Ratio always measures excess return ABOVE r_RF.',
        howToAvoid: 'Write σ = sqrt(Sum (r_i - r̂)^2 P_i) for probabilities, and Sharpe = (r - r_RF)/σ!',
      },
      practice: {
        mcq: {
          id: 'rr_c1_mcq',
          question:
            'Over the past decade (15e Question 8-10), Stock A has a Sharpe ratio of 1.3 and Stock B has a Sharpe ratio of 0.8. On a stand-alone risk-adjusted basis, which stock performed better?',
          options: [
            'Stock A, because it earned 1.3% of excess return per 1% of standard deviation vs. 0.8% for Stock B',
            'Stock B, because a lower Sharpe ratio always indicates lower risk',
            'They performed identically if both had the same variance',
            'Neither can be compared without knowing Market Beta',
          ],
          correctIndex: 0,
          explanation:
            'Unlike Coefficient of Variation (where lower is better), a HIGHER Sharpe Ratio indicates superior excess return above the risk-free rate per unit of standard deviation σ.',
        },
        numerical: {
          id: 'rr_c1_num',
          title: 'Problem 8-6 · Two-Stock Expected Return, SD, CV & Sharpe Ratio',
          sourceRef: '15e Problem 8-6 (App. B Verified)',
          difficulty: 'Core',
          marks: 7,
          prompt:
            'Stocks A and B have probability weights P = [0.1, 0.2, 0.4, 0.2, 0.1]:\nStock A returns = [-10%, 2%, 12%, 20%, 38%] (given r̂_A = 12.0%).\nStock B returns = [-35%, 0%, 20%, 25%, 45%] (given σ_B = 20.35%).\nGiven r_RF = 2.5%, compute (a) r̂_B (%), (b) σ_A (%), (c) CV_B, (d) Sharpe Ratio of A, and (e) Sharpe Ratio of B.',
          parts: [
            { id: 'rb', label: 'a. Stock B expected return r̂_B (%)', unit: '%', expected: 14.0, tolerance: 0.05, decimals: 2 },
            { id: 'siga', label: 'b. Stock A standard deviation σ_A (%)', unit: '%', expected: 12.2, tolerance: 0.1, decimals: 2 },
            { id: 'cvb', label: 'c. Stock B Coefficient of Variation CV_B', unit: 'ratio', expected: 1.45, tolerance: 0.04, decimals: 2 },
            { id: 'sha', label: 'd. Stock A Sharpe Ratio', unit: 'ratio', expected: 0.7787, tolerance: 0.01, decimals: 4 },
            { id: 'shb', label: 'e. Stock B Sharpe Ratio', unit: 'ratio', expected: 0.5651, tolerance: 0.01, decimals: 4 },
          ],
          hints: [
            'r̂_B = 0.1(-35) + 0.2(0) + 0.4(20) + 0.2(25) + 0.1(45) = 14.0%.',
            'Var_A = 0.1(-22)^2 + 0.2(-10)^2 + 0.4(0)^2 + 0.2(8)^2 + 0.1(26)^2 = 148.8 (%^2) → σ_A = sqrt(148.8) = 12.20%.',
          ],
          solutionSteps: [
            {
              label: 'a–c. Expected Return, Standard Deviation & CV',
              detail: 'r̂_B = 14.00%; σ_A = sqrt(148.8) = 12.20%; CV_B = 20.35 / 14.00 = 1.45 (Appendix B exact!).',
              formulaLatex: '\\hat{r}_B = 14.0\\%, \\quad \\sigma_A = 12.20\\%, \\quad CV_B = 1.45',
            },
            {
              label: 'd–e. Sharpe Ratios @ r_RF = 2.5%',
              detail: 'Sharpe_A = (12.0 - 2.5)/12.20 = 0.7788; Sharpe_B = (14.0 - 2.5)/20.35 = 0.5651 (Stock A is superior per unit risk!).',
              formulaLatex: '\\text{Sharpe}_A = 0.7788, \\quad \\text{Sharpe}_B = 0.5651',
            },
          ],
        },
      },
    },
    {
      id: 'rr-c2',
      number: '02',
      title: 'Historical Realized Returns & Sample SD (N − 1 Rule, Eq. 8.2a)',
      subtitle: 'Estimating return, sample volatility (Est. σ), CV, and Sharpe Ratio from past annual data.',
      intuition: [
        'Instead of subjective probabilities, corporate analysts frequently pull 4–5 years of historical realized returns r_t (from prices + dividends: (P_t - P_{t-1} + D_t)/P_{t-1}). How do we estimate volatility σ from a historical sample of N years?',
        'Brigham & Houston 15e Equation 8.2a divides the sum of squared deviations from the sample mean by (N - 1), NOT N! Subtracting 1 degrees of freedom compensates for estimating the mean r_Avg from the same small sample—matching Excel’s STDEV function.',
        'Notice also the Quick Question pattern in 15e Sec. 8-2D: computing average returns, sample SD, CV, and Sharpe Ratios cleanly lets you rank past risk-adjusted performance even when one stock had much higher average returns and higher volatility!',
      ],
      formulaLatex: '\\bar{r}_{\\text{Avg}} = \\frac{1}{N}\\sum_{t=1}^N r_t \\qquad \\text{Est. } \\sigma = \\sqrt{\\frac{\\sum_{t=1}^N (r_t - \\bar{r}_{\\text{Avg}})^2}{N - 1}} \\qquad r_t = \\frac{P_t - P_{t-1} + D_t}{P_{t-1}}',
      formulaNote: 'Brigham & Houston 15e Eq. 8.2a & Table 8.3 Historical Sample Standard Deviation',
      symbolLegend: [
        { symbol: 'N', meaning: 'Number of observed historical return periods (denominator is N − 1!)' },
        { symbol: 'r_Avg', meaning: 'Arithmetic mean of the N historical annual returns' },
        { symbol: 'Est. σ', meaning: 'Sample standard deviation estimating future volatility' },
      ],
      deepExplanation: [
        'Trace Problem 8-20 Step-by-Step: Stock A has 5 past returns [-18.0%, 33.0%, 15.0%, -0.5%, 27.0%]. Sum = 56.5% → Average = 56.5% / 5 = 11.30%.',
        'Deviations from 11.30%: [-29.3, +21.7, +3.7, -11.8, +15.7]. Squares: 858.49 + 470.89 + 13.69 + 139.24 + 246.49 = 1,728.80 (%^2). Divide by (N - 1) = 4 → Sample variance = 432.20 (%^2) → Est. σ = sqrt(432.20) = 20.79% ≈ 20.8%!',
      ],
      walkthrough: {
        title: '5-Year Historical CV & Sharpe Ratio Comparison (Ch 8 Quick Question)',
        sourceRef: 'Brigham & Houston 15e · Sec. 8-2D Quick Question (p. 280–281)',
        scenario: 'Stock A returned [20%, 30%, -2%, 6%, 18%] and Stock B returned [25%, 18%, 50%, 10%, 21.5%] over 5 years. Risk-free rate r_RF = 3%. Compare Est. σ, CV, and Sharpe Ratios.',
        steps: [
          {
            label: 'Step 1: Means & Sample SDs (N − 1 = 4)',
            detail: 'r_A = 14.4%, Est. σ_A = sqrt(627.2/4) = 12.52%. r_B = 24.9%, Est. σ_B = sqrt(910.7/4) = 15.09%.',
            formulaLatex: '\\text{Est. }\\sigma_A = 12.52\\%, \\qquad \\text{Est. }\\sigma_B = 15.09\\%',
          },
          {
            label: 'Step 2: Coefficients of Variation & Sharpe Ratios',
            detail: 'CV_A = 12.52/14.4 = 0.87 vs. CV_B = 15.09/24.9 = 0.61. Sharpe_A = (14.4-3)/12.52 = 0.91 vs. Sharpe_B = (24.9-3)/15.09 = 1.45.',
            formulaLatex: 'CV_B = 0.61 < 0.87, \\quad \\text{Sharpe}_B = 1.45 > 0.91',
          },
        ],
        finalAnswer: 'Stock B outperforms with lower CV (0.61) and higher Sharpe Ratio (1.45)',
      },
      commonMistake: {
        trap: 'Dividing by N = 5 instead of (N - 1) = 4 on historical returns',
        whyWrong: 'Population division N systematically understates sample volatility.',
        howToAvoid: 'Always use (N - 1) for historical columns, and reserve P_i for future economic-state tables!',
      },
      practice: {
        mcq: {
          id: 'rr_c2_mcq',
          question:
            'When calculating Estimated Standard Deviation (Eq. 8.2a) from 5 years of past stock returns (2013–2017), what denominator sits inside the square root?',
          options: [
            'N - 1 = 4',
            'N = 5',
            'N + 1 = 6',
            'Equal probability 0.20 outside the sum',
          ],
          correctIndex: 0,
          explanation:
            'Dividing historical squared deviations by (N - 1) produces the unbiased sample standard deviation Est. σ (matching Excel STDEV).',
        },
        numerical: {
          id: 'rr_c2_num',
          title: 'Problem 8-20 · Historical Return, Est. σ & 50/50 Portfolio Diversification',
          sourceRef: '15e Problem 8-20 (App. B Verified)',
          difficulty: 'Exam Level',
          marks: 7,
          prompt:
            'Stocks A and B had 5-year historical returns:\nStock A: [-18.0%, 33.0%, 15.0%, -0.5%, 27.0%]\nStock B: [-14.5%, 21.8%, 30.5%, -7.6%, 26.3%]\nForm a 50/50 portfolio (r_{p,t} = 0.5 r_{A,t} + 0.5 r_{B,t}). Compute (a) average return r_p (%), (b) Stock A Est. σ (%), (c) Portfolio AB Est. σ (%), and (d) Portfolio CV_p.',
          parts: [
            { id: 'rp', label: 'a. Portfolio 5-year average return (%)', unit: '%', expected: 11.3, tolerance: 0.05, decimals: 2 },
            { id: 'sda', label: 'b. Stock A Est. σ (%)', unit: '%', expected: 20.8, tolerance: 0.2, decimals: 1 },
            { id: 'sdp', label: 'c. Portfolio AB Est. σ (%)', unit: '%', expected: 20.1, tolerance: 0.2, decimals: 1 },
            { id: 'cvp', label: 'd. Portfolio CV_p', unit: 'ratio', expected: 1.78, tolerance: 0.04, decimals: 2 },
          ],
          hints: [
            'Both Stock A and B average 11.30%, so portfolio AB also averages 11.30%. Yearly portfolio returns = [-16.25, 27.40, 22.75, -4.05, 26.65].',
            'Sum squared deviations of portfolio ÷ 4 = 405.13 → sqrt = 20.13% ≈ 20.1%.',
          ],
          solutionSteps: [
            {
              label: 'a–c. Yearly Portfolio Series & Sample SD (N − 1 = 4)',
              detail: 'Yearly portfolio returns = [-16.25%, 27.40%, 22.75%, -4.05%, 26.65%] → mean 11.30%. Est. σ_A = 20.79% ≈ 20.8%; Est. σ_p = 20.13% ≈ 20.1%.',
              formulaLatex: '\\bar{r}_p = 11.30\\%, \\quad \\text{Est. }\\sigma_A = 20.8\\%, \\quad \\text{Est. }\\sigma_p = 20.1\\%',
            },
            {
              label: 'd. Portfolio CV Drop (Diversification Benefit)',
              detail: 'CV drops from 1.84 (standalone A & B) down to 20.13 / 11.30 = 1.78 (Appendix B exact!).',
              formulaLatex: 'CV_p = \\frac{20.13}{11.30} = 1.78 < 1.84',
            },
          ],
        },
      },
    },
    {
      id: 'rr-c3',
      number: '03',
      title: 'Portfolio Return, Correlation (ρ) & Diversification Benefit (Sec. 8-3A to 8-3B)',
      subtitle: 'How holding negatively or imperfectly correlated stocks slashes unsystematic volatility without sacrificing return.',
      intuition: [
        'While portfolio expected return r̂_p is a simple weighted average of individual expected returns (Eq. 8.4), portfolio risk σ_p is almost ALWAYS strictly LESS than the weighted average of the stocks’ standard deviations!',
        'Why? Whenever two stocks move out of sync (correlation ρ < +1.0), good surprises in Stock B cushion bad surprises in Stock A. At ρ = -1.0 (like Figure 8.4 Stocks W and M), risk vanishes completely to 0%! In real markets, random stock pairs average ρ ≈ +0.30, so diversifying across ~40–50 stocks cuts volatility nearly in half—leaving only non-diversifiable market risk (σ_M ≈ 20%).',
        'Know the Quick Question logic from p. 294: if Stock A (σ=25%) and Stock B (σ=35%) combine 50/50 with correlation ρ = 0.4, you don’t even need a square root to know portfolio σ_p MUST be strictly less than the 30% weighted average!',
      ],
      formulaLatex: '\\hat{r}_p = \\sum_{i=1}^N w_i \\hat{r}_i \\qquad \\sigma_p = \\sqrt{w_1^2\\sigma_1^2 + w_2^2\\sigma_2^2 + 2w_1w_2\\rho_{12}\\sigma_1\\sigma_2}',
      formulaNote: 'Brigham & Houston 15e Eq. 8.4 & Sec. 8-3B Correlation Diversification Principle',
      symbolLegend: [
        { symbol: 'w_i', meaning: 'Fraction of total portfolio dollars in asset i' },
        { symbol: 'ρ_12', meaning: 'Correlation coefficient in [-1.0, +1.0]' },
        { symbol: 'Market Risk', meaning: 'Residual risk remaining (~20% σ) after adding 40–50 stocks' },
      ],
      deepExplanation: [
        'Trace 15e Chapter 8 ST-2 carefully: Stock A and Stock B over 2013–2017 have Est. σ_A = 25.84% and Est. σ_B = 23.15%. Combining them 50/50 cuts portfolio SD to 22.96%—only a small drop because their correlation ρ = +0.76 is strongly positive.',
        'If instead you added ~40+ randomly selected stocks to that portfolio, σ_p would drop smoothly toward ~20% (not 0%, and not staying flat!). Only ρ = -1.0 (perfect negative correlation) or zero correlation across infinite assets can drive σ_p to 0%.',
      ],
      walkthrough: {
        title: '50/50 Historical Portfolio Return, Est. σ & Sharpe Ratio (Ch 8 ST-2)',
        sourceRef: 'Brigham & Houston 15e · Chapter 8 ST-2 (App. A Verified)',
        scenario: 'Stock A returned [-24.25%, 18.50%, 38.67%, 14.33%, 39.13%] (avg 17.28%, Est. σ 25.84%) and Stock B returned [5.50%, 26.73%, 48.25%, -4.50%, 43.86%] (avg 23.97%, Est. σ 23.15%) with r_RF = 3.5%. Evaluate a 50/50 portfolio.',
        steps: [
          {
            label: 'Step 1: Compute Annual 50/50 Portfolio Realized Returns',
            detail: '2013: -9.38%, 2014: 22.62%, 2015: 43.46%, 2016: 4.92%, 2017: 41.50% → Average = 20.62%.',
            formulaLatex: '\\bar{r}_{AB} = 20.62\\%, \\qquad \\text{Est. }\\sigma_{AB} = 22.96\\%',
          },
          {
            label: 'Step 2: Compute Sharpe Ratio & Interpret Small Risk Reduction',
            detail: 'Sharpe_AB = (20.62% - 3.5%)/22.96% = 0.7456. Because σ_AB (22.96%) dropped very little below σ_A/σ_B, correlation ρ ≈ +0.8 (+0.76 exact).',
            formulaLatex: '\\text{Sharpe}_{AB} = 0.7456 \\quad (\\rho \\approx +0.76)',
          },
        ],
        finalAnswer: 'r_AB = 20.62% · Est. σ_AB = 22.96% · Sharpe = 0.7456',
      },
      commonMistake: {
        trap: 'Claiming σ_p equals w_A σ_A + w_B σ_B (or claiming diversifying across 40–50 NYSE stocks eliminates ALL risk down to 0%)',
        whyWrong: 'Both fail to account for positive market co-movement: macroeconomic factors affect almost all stocks together, leaving ~20% market risk even in a 2,000-stock portfolio.',
        howToAvoid: 'Remember: weighted average SD holds ONLY when ρ = +1.0; broad diversification removes ONLY diversifiable risk!',
      },
      practice: {
        mcq: {
          id: 'rr_c3_mcq',
          question:
            'Portfolio P invests 50% in Stock A (σ = 25%, b = 1.2) and 50% in Stock B (σ = 35%, b = 0.8), with correlation ρ = +0.40 (15e Sec. 8-3 Quick Question). Which two facts are true?',
          options: [
            'σ_p is strictly LESS than 30%, while b_p equals exactly 1.0 (Stock A is riskier to a diversified investor)',
            'σ_p equals 30% and b_p is less than 1.0',
            'σ_p exceeds 30% and Stock B is riskier to a diversified investor',
            'Diversification eliminates all risk regardless of correlation',
          ],
          correctIndex: 0,
          explanation:
            'Because ρ = 0.40 < +1.0, diversification reduces σ_p strictly below 0.5(25%) + 0.5(35%) = 30% (25.30% exact). Meanwhile, portfolio beta is linear: 0.5(1.2) + 0.5(0.8) = 1.0, making Stock A (b=1.2) riskier to diversified holders.',
        },
        numerical: {
          id: 'rr_c3_num',
          title: 'Two-Asset σ_p & Problem 8-13 · Equal-Weighted 3-Stock Fund P',
          sourceRef: '15e Sec. 8-3 & Problem 8-13',
          difficulty: 'Exam Level',
          marks: 7,
          prompt:
            'Part A: Compute exact portfolio standard deviation σ_p (%) for the Quick Question above (w_A = 0.50, σ_A = 25%, w_B = 0.50, σ_B = 35%, ρ = +0.40).\nPart B (8-13): Fund P holds 1/3 each in Stock A (r̂=9.55%, b=0.9), Stock B (r̂=10.45%, b=1.1), and Stock C (r̂=12.70%, b=1.6), with r_RF = 5.5% in equilibrium. Compute (b1) implied Market Risk Premium RP_M (%), (b2) Fund P Beta, and (b3) Fund P required return (%).',
          parts: [
            { id: 'sigp', label: 'A. Two-asset portfolio σ_p (%)', unit: '%', expected: 25.25, tolerance: 0.1, decimals: 2 },
            { id: 'rpm', label: 'B1. Implied Market Risk Premium RP_M (%)', unit: '%', expected: 4.5, tolerance: 0.05, decimals: 2 },
            { id: 'bp13', label: 'B2. Fund P Beta (b_p)', unit: '', expected: 1.2, tolerance: 0.02, decimals: 2 },
            { id: 'rp13', label: 'B3. Fund P required return (%)', unit: '%', expected: 10.9, tolerance: 0.05, decimals: 2 },
          ],
          hints: [
            'Part A: Var_p = 0.25(625) + 0.25(1225) + 2(0.5)(0.5)(0.4)(25)(35) = 156.25 + 306.25 + 175 = 637.50 → sqrt.',
            'Part B: Plug Stock A into SML: 9.55% = 5.5% + 0.9(RP_M) → RP_M = 4.5%.',
          ],
          solutionSteps: [
            {
              label: 'Part A: Two-Asset Portfolio SD',
              detail: 'sqrt(156.25 + 306.25 + 175) = sqrt(637.50) = 25.25%.',
              formulaLatex: '\\sigma_p = \\sqrt{156.25 + 306.25 + 175.00} = 25.25\\%',
            },
            {
              label: 'Part B (8-13): Market Risk Premium & Fund P Return',
              detail: 'RP_M = (9.55 - 5.5)/0.9 = 4.5%. b_p = (0.9 + 1.1 + 1.6)/3 = 1.20 → r_p = 5.5% + 1.2(4.5%) = 10.90%.',
              formulaLatex: 'RP_M = 4.5\\%, \\quad b_p = 1.20, \\quad r_p = 10.90\\%',
            },
          ],
        },
      },
    },
    {
      id: 'rr-c4',
      number: '04',
      title: 'Beta Coefficient (b_i), Market Risk & Portfolio Beta (Sec. 8-3C, Eq. 8.5)',
      subtitle: 'Measuring systematic volatility relative to the market portfolio and rebalancing portfolios.',
      intuition: [
        'Figure 8.7 in 15e Ch 8 plots three stocks against the overall market: when the market rises +10%, average Stock A (b = 1.0) rises +10%; aggressive Stock H (b = 2.0) surges +20%; defensive Stock L (b = 0.5) rises only +5%. The slope of that characteristic line IS Beta!',
        'Mathematically, Beta equals Cov(r_i, r_M) / Var(r_M) = (σ_i / σ_M) × ρ_{i,M}. Notice a classic contrast: stand-alone risk (σ) ignores diversification, while Beta measures ONLY a stock’s contribution to a diversified portfolio’s market risk. High-volatility Netflix in Table 8.5 had wild price swings yet a below-average beta (0.95) because most of its volatility was company-specific!',
        'Unlike portfolio σ_p, Portfolio Beta IS an exact weighted average (Eq. 8.5: b_p = Sum w_i b_i). To change a portfolio’s riskiness, swap weights into lower- or higher-beta stocks.',
      ],
      formulaLatex: 'b_i = \\left(\\frac{\\sigma_i}{\\sigma_M}\\right)\\rho_{i,M} = \\frac{\\sum_{t=1}^N (r_{i,t}-\\bar{r}_i)(r_{M,t}-\\bar{r}_M)}{\\sum_{t=1}^N (r_{M,t}-\\bar{r}_M)^2} \\qquad b_p = \\sum_{i=1}^N w_i b_i',
      formulaNote: 'Brigham & Houston 15e Sec. 8-3C & Equation 8.5',
      symbolLegend: [
        { symbol: 'b = 1.0', meaning: 'Average-risk stock moving 1-for-1 with the broad market' },
        { symbol: 'b < 0', meaning: 'Countercyclical hedge stock rising when the market falls (like U.S. Water or Pay Up)' },
        { symbol: 'w_i', meaning: 'Dollar fraction invested in stock i inside the portfolio' },
      ],
      deepExplanation: [
        'For equal-weighted portfolio rebalancing (like 15e Problem 8-14: 20 stocks × $7,500 each, b_p = 1.25; sell one b = 1.00 stock and buy b = 0.80 stock), each stock has weight 1/20 = 5%. Change in beta = (0.80 - 1.00)/20 = -0.01 → new b_p = 1.24!',
        'When adding NEW money to an existing portfolio (like 15e Problem 8-16 or 8-17): suppose a $20M portfolio (b = 1.7) receives $5M more cash (new total = $25M, so old money is 80% weight and new money is 20% weight). Simply solve b_new_total = 0.80(1.7) + 0.20(b_added) to hit your target required return!',
      ],
      walkthrough: {
        title: 'ECRI Holding Company Strategic Portfolio Beta Shift (Ch 8 ST-3)',
        sourceRef: 'Brigham & Houston 15e · Chapter 8 ST-3 (App. A Verified)',
        scenario: 'ECRI holds 60% Electric Utility (b=0.70), 25% Cable (b=0.90), 10% Real Estate (b=1.30), and 5% International (b=1.50) with r_RF = 4%, RP_M = 5%. If it shifts 10% out of Utility (to 50%) into International (to 15%), find before/after betas and required returns.',
        steps: [
          {
            label: 'Step 1: Initial Holding Company Beta & CAPM Return',
            detail: 'b_old = 0.60(0.70) + 0.25(0.90) + 0.10(1.30) + 0.05(1.50) = 0.85.',
            formulaLatex: 'r_{\\text{old}} = 4\\% + (5\\%)(0.85) = 8.25\\%',
          },
          {
            label: 'Step 2: Revised Strategy After Shifting 10% From 0.70 to 1.50',
            detail: 'b_new = 0.85 + 0.10(1.50 - 0.70) = 0.93 → r_new = 4% + 5%(0.93) = 8.65%.',
            formulaLatex: 'b_{\\text{new}} = 0.93, \\qquad r_{\\text{new}} = 8.65\\%',
          },
        ],
        finalAnswer: 'Initial: b = 0.85, r = 8.25% → Revised: b = 0.93, r = 8.65%',
      },
      commonMistake: {
        trap: 'Adding weights linearly instead of re-weighting existing dollars when NEW cash is added to a portfolio',
        whyWrong: 'Adding $500k to a $5M portfolio dilutes the original $5M to weight 5.0/5.5 = 90.91%, not 100%!',
        howToAvoid: 'Always divide EVERY dollar holding by the NEW total portfolio value ($old + $new)!',
      },
      practice: {
        mcq: {
          id: 'rr_c4_mcq',
          question:
            'Stock A has σ = 35%, expected return 7%, correlation -0.3 with market, and beta -0.5. Stock B has σ = 10%, expected return 12%, correlation +0.7, and beta 1.0 (15e Question 8-5). Which stock is riskier to a well-diversified investor?',
          options: [
            'Stock B (b = 1.0), because diversifiable risk cancels out and Stock A’s negative beta actually lowers portfolio risk',
            'Stock A (σ = 35%), because standard deviation is always more important than beta',
            'Both are equally risky in any portfolio',
            'Neither has any market risk',
          ],
          correctIndex: 0,
          explanation:
            'Relevant risk in a diversified portfolio is Beta, not stand-alone σ! Adding negative-beta Stock A hedges market downturns.',
        },
        numerical: {
          id: 'rr_c4_num',
          title: 'Problems 8-8, 8-14 & 8-17 · Equilibrium Beta, Stock Swap & Added-Cash Beta',
          sourceRef: '15e Problems 8-8, 8-14 & 8-17 (App. B Verified)',
          difficulty: 'Exam Level',
          marks: 7,
          prompt:
            'Part A (8-8): In equilibrium, Stock L has expected return 10.5%, r_RF = 3.5%, and market return r_M = 9.5%. Find Stock L’s Beta.\nPart B (8-14): An equal-weighted 20-stock portfolio ($7,500 each) has beta 1.25. You sell one stock with b = 1.00 and buy one with b = 0.80. Find the new portfolio beta.\nPart C (8-17): A $20M fund (b = 1.70, r_RF = 4.5%, RP_M = 7.0%) receives an extra $5M (total $25M) and targets a 15.0% overall required return. What average beta must the new $5M stocks have?',
          parts: [
            { id: 'bl', label: 'A. Stock L equilibrium Beta', unit: '', expected: 1.1667, tolerance: 0.01, decimals: 4 },
            { id: 'bp14', label: 'B. New 20-stock portfolio Beta', unit: '', expected: 1.24, tolerance: 0.005, decimals: 2 },
            { id: 'bnew17', label: 'C. Required Beta of new $5M stocks', unit: '', expected: 0.70, tolerance: 0.02, decimals: 2 },
          ],
          hints: [
            '8-8: 10.5% = 3.5% + (9.5% - 3.5%)b_L → b_L = 7% / 6%.',
            '8-14: b_new = 1.25 + (0.80 - 1.00)/20.',
            '8-17: 15% = 4.5% + 7% × b_target → b_target = 1.50 = 0.80(1.70) + 0.20(b_new)!',
          ],
          solutionSteps: [
            {
              label: 'Parts A & B (8-8 & 8-14): Beta Solve & Equal-Weight Swap',
              detail: 'b_L = (10.5 - 3.5)/(9.5 - 3.5) = 1.1667. b_14 = 1.25 - 0.20/20 = 1.24 (App. B exact!).',
              formulaLatex: 'b_L = 1.1667, \\qquad b_{\\text{new,14}} = 1.24',
            },
            {
              label: 'Part C (8-17): Target New-Cash Portfolio Beta',
              detail: 'Target b_p = (15 - 4.5)/7 = 1.50. Solve 1.50 = (20/25)(1.70) + (5/25)(b_new) = 1.36 + 0.20 b_new → b_new = 0.14 / 0.20 = 0.70.',
              formulaLatex: 'b_{\\text{new stocks}} = \\frac{1.50 - 1.36}{0.20} = 0.70',
            },
          ],
        },
      },
    },
    {
      id: 'rr-c5',
      number: '05',
      title: 'CAPM, SML Shifts, Alpha, EMH & Fama-French Critique (Sec. 8-4, 8-5 & Ch 2-7)',
      subtitle: 'Separating r_M from RP_M, inflation vs. risk-aversion shifts, positive alpha, and empirical tests.',
      intuition: [
        'The Security Market Line (SML, Eq. 8.7) maps systematic risk (b_i) onto minimum required return (r_i = r_RF + (r_M - r_RF)b_i). Any stock whose expected/realized return sits ABOVE the SML earns Positive Alpha (undervalued / outperforming); any stock below the SML earns Negative Alpha.',
        'Watch the two SML movements cleanly: (1) If expected inflation rises by +2%, BOTH r_RF and r_M rise by +2%, leaving RP_M unchanged — the entire SML shifts upward in PARALLEL! (2) If investors become more risk-averse (inflation unchanged), RP_M widens from 5% to 7.5% — the SML ROTATES counterclockwise, hurting high-beta stocks far more than low-beta stocks.',
        'Know the empirical reality too (15e Sec. 8-5 & Ch 2-7): Weak/Semistrong/Strong EMH explain how quickly prices react to public info, while Fama & French found firm size (small firms) and market/book ratios (low M/B value firms) historically explained returns better than beta alone—though single-factor CAPM remains the dominant tool on exams.',
      ],
      formulaLatex: 'r_i = r_{RF} + (r_M - r_{RF})b_i = r_{RF} + (RP_M)b_i \\qquad \\Delta r_i = \\Delta IP + b_i(\\Delta RP_M) \\qquad \\alpha_i = \\hat{r}_i - r_i',
      formulaNote: 'Brigham & Houston 15e Eq. 8.6, 8.7 & Section 8-4 / 8-5',
      symbolLegend: [
        { symbol: 'RP_M', meaning: 'Market Risk Premium = r_M − r_RF (note wording carefully!)' },
        { symbol: 'r_RF', meaning: 'r* + IP (Nominal risk-free yield on SML y-intercept)' },
        { symbol: 'Alpha (α)', meaning: 'Actual/Expected return minus CAPM required return' },
      ],
      deepExplanation: [
        'Study 15e Problem 8-12 closely—that single wording distinction separates A students from C students: in Part (b), "r_RF increases to 5% while the SML slope (RP_M = 6%) remains constant" → r_M ALSO rises from 10% to 11%! Conversely in Part (c), "r_RF stays at 4%, while r_M increases to 12% (slope changes!)" → RP_M widens from 6% to 8%, rotating the SML.',
        'Also remember Question 8-8: "If a company’s beta doubles, does its required return also double?" NO! Suppose r_RF = 3% and RP_M = 5%. At b = 1.0, r = 8%. Double b to 2.0 → r = 3% + 10% = 13%, NOT 16%! Only the risk premium (RP_M × b_i) doubles!',
      ],
      walkthrough: {
        title: 'Keller Medical Products Beta Shift & SML Slope vs. Inflation (Sec. 8-4)',
        sourceRef: 'Brigham & Houston 15e · Sec. 8-4A, 8-4B & 8-4C (p. 299–302)',
        scenario: 'Starting at SML1: r_RF = 3%, r_M = 8% (RP_M = 5%), Keller Medical has b = 1.20. Test (1) +2% expected inflation, (2) risk aversion raising RP_M to 7.5% at Stock L (b=0.5) vs. b=1.5, and (3) Keller’s beta jumping from 1.2 to 2.0.',
        steps: [
          {
            label: 'Step 1: Base Return & +2% Parallel Inflation Shift',
            detail: 'Base r = 3% + (5%)(1.2) = 9.0%. +2% inflation adds +2% to r_RF (to 5%) and r_M (to 10%), giving r_new = 5% + (5%)(1.2) = 11.0% (+2% everywhere!).',
            formulaLatex: 'r_{\\text{base}} = 9.0\\% \\xrightarrow{\\Delta IP=+2\\%} 11.0\\%',
          },
          {
            label: 'Step 2: Risk-Aversion Rotation & Keller Beta Jump',
            detail: 'RP_M 5% → 7.5% raises b=0.5 from 5.5% to 6.75% (+1.25%), while raising b=1.5 from 10.5% to 14.25% (+3.75%). Raising Keller b from 1.2 to 2.0 pushes r from 9% to 3% + 5%(2.0) = 13%.',
            formulaLatex: 'r_{\\text{Keller}}(b=2.0) = 3\\% + (5\\%)(2.0) = 13.0\\%',
          },
        ],
        finalAnswer: 'Parallel +2% inflation → 11% | Keller b→2.0 → 13%',
      },
      commonMistake: {
        trap: 'Doubling total r_i when beta doubles, OR subtracting r_RF from an already-given RP_M ("market risk premium")',
        whyWrong: 'r_RF is a fixed intercept independent of beta, and "market risk premium" ALREADY equals (r_M - r_RF)!',
        howToAvoid: 'Circle the exact phrase: "market RETURN r_M" needs (- r_RF); "market RISK PREMIUM RP_M" goes directly times b_i!',
      },
      practice: {
        mcq: {
          id: 'rr_c5_mcq',
          question:
            'In 15e Section 8-5 ("Some Concerns about Beta and the CAPM"), what did Eugene Fama and Kenneth French discover empirically about historical stock returns?',
          options: [
            'Stock returns were related to firm size (small firms) and market/book ratios, with no consistent historical relationship to market beta',
            'Treasury bills have a beta of +1.5',
            'Inflation reduces both r_RF and r_M downward in parallel',
            'Diversifying across 40 stocks raises portfolio standard deviation to 50%',
          ],
          correctIndex: 0,
          explanation:
            'Section 8-5 explains that Fama & French found firm size and Market/Book ratios explained returns better than beta, though single-factor CAPM remains the most widely used model in practice.',
        },
        numerical: {
          id: 'rr_c5_num',
          title: 'Problem 8-12 & Quick Q · SML Shifts: Inflation vs. Market Risk Premium',
          sourceRef: '15e Problem 8-12 (App. B Verified)',
          difficulty: 'Core',
          marks: 6,
          prompt:
            'Suppose initially r_RF = 4.0%, r_M = 10.0%, and b_i = 1.4.\nCompute (a) initial required return r_i (%), (b) new r_i (%) if expected inflation pushes r_RF to 5.0% while the SML slope (RP_M) stays CONSTANT, and (c) new r_i (%) if r_RF returns to 4.0% while increased risk aversion pushes r_M to 12.0%.',
          parts: [
            { id: 'ri_a', label: 'a. Initial required return r_i (%)', unit: '%', expected: 12.4, tolerance: 0.05, decimals: 2 },
            { id: 'ri_b', label: 'b. After parallel r_RF → 5.0% shift (%)', unit: '%', expected: 13.4, tolerance: 0.05, decimals: 2 },
            { id: 'ri_c', label: 'c. After r_M → 12.0% slope rotation (%)', unit: '%', expected: 15.2, tolerance: 0.05, decimals: 2 },
          ],
          hints: [
            'Part a: RP_M = 10% - 4% = 6% → 4% + 1.4(6%).',
            'Part b: Constant slope means RP_M stays 6% (so r_M rises to 11%).',
            'Part c: New RP_M = 12% - 4% = 8% → 4% + 1.4(8%).',
          ],
          solutionSteps: [
            {
              label: 'a–c. Three SML Calculations (Prob 8-12)',
              detail: 'a: 4 + 1.4(6) = 12.4%. b: 5 + 1.4(6) = 13.4%. c: 4 + 1.4(8) = 15.2% (all verified in App. B!).',
              formulaLatex: 'r_a = 12.4\\%, \\quad r_b = 13.4\\%, \\quad r_c = 15.2\\%',
            },
          ],
        },
      },
    },
  ],
  comparisonTable: {
    title: 'Brigham & Houston 15e Chapter 8 · Stand-Alone vs. Portfolio Risk Metrics',
    headers: ['Concept / Formula', 'Use When', 'Key 15e Formula & Trap Check'],
    rows: [
      {
        feature: 'Discrete State SD (σ)',
        columns: ['Future economic probabilities P_i given', 'sqrt(Sum (r_i - r̂)^2 P_i) — NO division by N - 1!'],
      },
      {
        feature: 'Historical Sample SD (Est. σ)',
        columns: ['Past N years of realized returns given', 'sqrt(Sum (r_t - r_Avg)^2 / (N - 1)) — Eq. 8.2a'],
      },
      {
        feature: 'Sharpe Ratio vs. CV',
        columns: ['Compare stand-alone risk-adjusted return', 'Sharpe = (Return - r_RF)/σ (higher better); CV = σ/r̂ (lower better)'],
      },
      {
        feature: 'Relevant Market Risk (Beta)',
        columns: ['Asset held inside a diversified portfolio', 'b_i = (σ_i/σ_M)ρ; Portfolio b_p = Sum w_i b_i'],
      },
      {
        feature: 'SML / CAPM',
        columns: ['Required return from systematic risk', 'r_i = r_RF + (r_M - r_RF)b_i = r_RF + (RP_M)b_i'],
      },
    ],
  },
  traps: [
    {
      id: 'rr-trap-rpm',
      title: 'Trap #1: Subtracting r_RF When Given "Market Risk Premium (RP_M)"',
      summary:
        'Using RP_M - r_RF instead of RP_M directly inside CAPM.',
      whyItFails:
        'RP_M is ALREADY defined as (r_M - r_RF) per Eq. 8.6. Subtracting r_RF a second time understates every required return.',
      fixSummary: 'Use (r_M - r_RF) ONLY when given "expected return on the market r_M".',
      fixFormulaLatex: 'RP_M = r_M - r_{RF} \\implies r_i = r_{RF} + (RP_M)b_i',
    },
    {
      id: 'rr-trap-t-minus-1',
      title: 'Trap #2: Dividing Historical Squared Deviations by N Instead of (N − 1)',
      summary:
        'Forgetting the minus-1 adjustment in Equation 8.2a when computing historical Est. σ.',
      whyItFails:
        'Eq. 8.2a uses (N - 1) degrees of freedom, matching Excel STDEV. Using N understates Est. σ and inflates Sharpe Ratios.',
      fixSummary: 'Always divide historical variance by (N − 1).',
      fixFormulaLatex: '\\text{Est. } \\sigma = \\sqrt{\\frac{\\sum_{t=1}^N (r_t - \\bar{r}_{\\text{Avg}})^2}{N - 1}}',
    },
    {
      id: 'rr-trap-double-beta',
      title: 'Trap #3: Claiming Doubling Beta Doubles Total CAPM Required Return',
      summary:
        'Assuming r_i doubles from 10% to 20% when beta doubles from 1.0 to 2.0 (Question 8-8).',
      whyItFails:
        'The risk-free intercept r_RF does not change with beta; ONLY the risk premium RP_i = (RP_M)b_i doubles.',
      fixSummary: 'Recompute r_RF + RP_M × (2b) manually!',
    },
  ],
  examples: [
    {
      id: 'rr-ex-1',
      title: 'Merrill Finch T-Bills, High Tech, Collections & U.S. Rubber (Prob 8-23 Style)',
      sourceRef: 'Brigham & Houston 15e · Integrated Case 8-23 Insight',
      description:
        'Collections Inc. earns +24.5% during recessions and -20.0% during booms (b = -0.50!), whereas High Tech earns -29.5% in recessions and +42.5% in booms (b = 1.31). Should an investor avoid Collections simply because its expected return (1.2%) is below T-bills (3.0%)?',
      givenData: ['T-bills = 3.0%', 'Collections E[r] = 1.2%, b = -0.50'],
      steps: [
        {
          label: 'Check Required CAPM Return for Negative-Beta Collections Inc.',
          detail: 'With r_RF = 3% and RP_M = 5%, a negative-beta stock requires r_Coll = 3% + (-0.50)(5%) = +0.5% < 3.0%!',
          formulaLatex: 'r_{\\text{Coll}} = 3.0\\% + (5.0\\%)(-0.50) = 0.50\\%',
        },
      ],
      finalAnswer: 'Collections adds valuable recession insurance (lowering total portfolio risk)!',
    },
    {
      id: 'rr-ex-2',
      title: 'Comparing Two Investments Across States (Prob 8-1)',
      sourceRef: 'Brigham & Houston 15e · Problem 8-1 Pattern',
      description:
        'Given Weak 0.1 (-30%), Below Avg 0.1 (-14%), Avg 0.3 (11%), Above Avg 0.3 (20%), Strong 0.2 (45%) with r_RF = 2%, find expected return, σ, CV, and Sharpe Ratio.',
      givenData: ['Probabilities sum to 1.00', 'r_RF = 2%'],
      steps: [
        {
          label: 'Step 1: Expected Return',
          detail: '0.1(-30) + 0.1(-14) + 0.3(11) + 0.3(20) + 0.2(45) = -3.0 - 1.4 + 3.3 + 6.0 + 9.0 = 13.90%.',
          formulaLatex: '\\hat{r} = 13.90\\%',
        },
        {
          label: 'Step 2: SD, CV & Sharpe Ratio',
          detail: 'Variance = 445.09 (%^2) → σ = sqrt(445.09) = 21.10%. CV = 21.10/13.90 = 1.52; Sharpe = (13.90-2)/21.10 = 0.564.',
          formulaLatex: '\\sigma = 21.10\\%, \\quad CV = 1.52, \\quad \\text{Sharpe} = 0.564',
        },
      ],
      finalAnswer: 'r̂ = 13.90% · σ = 21.10% · CV = 1.52 · Sharpe = 0.564',
    },
  ],
  practiceProblems: [
    {
      id: 'rr_p1',
      title: 'Problem 8-7 · Four-Stock Investment Fund Beta & CAPM Return',
      sourceRef: '15e Problem 8-7',
      difficulty: 'Core',
      marks: 8,
      prompt:
        'You manage a $4.82 million fund invested across four stocks:\n• Stock A: $460,000 invested, b = 1.50\n• Stock B: $500,000 invested, b = -0.50\n• Stock C: $1,260,000 invested, b = 1.25\n• Stock D: $2,600,000 invested, b = 0.75\nGiven r_RF = 4.0% and Market Required Return r_M = 8.0%, compute (a) Portfolio Beta b_p and (b) Fund Required Return (%).',
      parts: [
        { id: 'bp', label: 'a. Fund Portfolio Beta (b_p)', unit: '', expected: 0.8226, tolerance: 0.01, decimals: 4 },
        { id: 'rp', label: 'b. Fund CAPM Required Return (%)', unit: '%', expected: 7.29, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        'Divide each stock holding by $4,820,000 to get weights (sum = 1.00), then sum w_i × b_i.',
        'Watch sign: Stock B has negative beta (-0.50), and r_M = 8% means RP_M = 8% - 4% = 4%!',
      ],
      solutionSteps: [
        {
          label: 'a. Portfolio Weighted-Average Beta',
          detail: '(460×1.50 + 500×(-0.50) + 1,260×1.25 + 2,600×0.75) / 4,820 = (690 - 250 + 1,575 + 1,950) / 4,820 = 3,965 / 4,820 = 0.8226.',
          formulaLatex: 'b_p = \\frac{3,965}{4,820} = 0.8226',
        },
        {
          label: 'b. CAPM Required Return',
          detail: 'RP_M = 8% - 4% = 4% → r_p = 4% + 0.8226(4%) = 7.2905% ≈ 7.29%.',
          formulaLatex: 'r_p = 4.0\\% + 0.8226(8.0\\% - 4.0\\%) = 7.29\\%',
        },
      ],
    },
    {
      id: 'rr_p2',
      title: 'Problem 8-22 · Bartman Industries & Winslow 5000 Regression Beta + Sharpe',
      sourceRef: '15e Problem 8-22 (Selected Numericals)',
      difficulty: 'Challenge',
      marks: 12,
      prompt:
        'Using 15e Problem 8-22 data (2012–2017 prices & dividends → 5 annual return observations 2013–2017):\nBartman prices [7.62, 11.37, 10.75, 16.50, 14.75, 17.25], dividends [—, 0.90, 0.95, 1.00, 1.06, 1.15].\nWinslow 5000 Index (includes dividends): [4705.97, 5602.28, 6434.03, 8679.98, 8785.70, 11663.98].\nAssume r_RF = 3.0% historically for Sharpe Ratios, and use forward T-bond r_RF = 4.5% with r_M = 10.0% for SML.\nCompute (a) Bartman 5-yr average return (%), (b) Bartman Est. σ (%), (c) Bartman Sharpe Ratio (@ 3%), (d) Bartman regression Beta vs. Winslow 5000, and (e) Bartman SML required return (@ 4.5%, r_M = 10%) (%).',
      parts: [
        { id: 'avg', label: 'a. Bartman 5-yr average return (%)', unit: '%', expected: 29.46, tolerance: 0.2, decimals: 2 },
        { id: 'sd', label: 'b. Bartman Est. σ (%)', unit: '%', expected: 31.49, tolerance: 0.3, decimals: 2 },
        { id: 'sh', label: 'c. Bartman Sharpe Ratio (r_RF=3%)', unit: 'ratio', expected: 0.84, tolerance: 0.02, decimals: 3 },
        { id: 'beta', label: 'd. Bartman regression Beta', unit: '', expected: 1.539, tolerance: 0.03, decimals: 3 },
        { id: 'req', label: 'e. Bartman SML required return (%)', unit: '%', expected: 12.96, tolerance: 0.15, decimals: 2 },
      ],
      hints: [
        'Annual returns r_t = (P_t - P_{t-1} + D_t)/P_{t-1}: Bartman [61.02%, 2.90%, 62.79%, -4.18%, 24.75%] → avg 29.46%.',
        'Winslow returns: [19.05%, 14.85%, 34.91%, 1.22%, 32.76%] → avg 20.56%, Est. σ = 13.82%. Beta = Cov(r_B, r_W) / Var(r_W).',
      ],
      solutionSteps: [
        {
          label: 'a–c. Bartman Annual Holding Returns, Est. σ & Sharpe Ratio',
          detail: '2013–2017 returns = [61.02%, 2.90%, 62.79%, -4.18%, 24.75%] → Avg = 29.46%, Est. σ (N−1=4) = 31.49%, Sharpe = (29.46 - 3.0)/31.49 = 0.840.',
          formulaLatex: '\\bar{r} = 29.46\\%, \\quad \\text{Est. }\\sigma = 31.49\\%, \\quad \\text{Sharpe} = 0.840',
        },
        {
          label: 'd–e. Regression Beta Slope & CAPM Required Return',
          detail: 'Cov / Var_Winslow = 1.539. Required return = 4.5% + 1.539(10.0% - 4.5%) = 12.96%.',
          formulaLatex: 'b_{\\text{Bartman}} = 1.539, \\quad r_{\\text{Bartman}} = 4.5\\% + 1.539(5.5\\%) = 12.96\\%',
        },
      ],
    },
    {
      id: 'rr_p3',
      title: 'Problem 8-21 · Kish Hedge Fund, Discrete Market SML & New Position Hurdle',
      sourceRef: '15e Problem 8-21',
      difficulty: 'Exam Level',
      marks: 10,
      prompt:
        'Kish Hedge Fund invests $500M across 5 stocks: A $160M (b=0.5), B $120M (b=1.2), C $80M (b=1.8), D $80M (b=1.0), and E $60M (b=1.6). Risk-free rate r_RF = 6.0%. Future market returns have probabilities: 0.1 (-28%), 0.2 (0%), 0.4 (12%), 0.2 (30%), and 0.1 (50%).\nCompute (a) Expected Market Return r_M (%), (b) Kish Fund Beta b_p, (c) Kish Fund Required Return (%), and (d) minimum indifference expected return (%) for a new $50M stock with Beta = 1.5.',
      parts: [
        { id: 'rm', label: 'a. Expected market return r_M (%)', unit: '%', expected: 13.0, tolerance: 0.05, decimals: 2 },
        { id: 'bp', label: 'b. Kish Hedge Fund Beta', unit: '', expected: 1.088, tolerance: 0.01, decimals: 3 },
        { id: 'rkish', label: 'c. Kish Fund required return (%)', unit: '%', expected: 13.62, tolerance: 0.05, decimals: 2 },
        { id: 'rhurdle', label: 'd. New stock indifference return (b=1.5) (%)', unit: '%', expected: 16.5, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        'r_M = 0.1(-28) + 0.2(0) + 0.4(12) + 0.2(30) + 0.1(50) = 13.0% → RP_M = 13% - 6% = 7.0%.',
        'Kish beta = (160×0.5 + 120×1.2 + 80×1.8 + 80×1.0 + 60×1.6) / 500 = 544 / 500.',
      ],
      solutionSteps: [
        {
          label: 'a–b. Market SML & Fund Beta',
          detail: 'r_M = -2.8 + 0 + 4.8 + 6.0 + 5.0 = 13.0% (RP_M = 7.0%). b_Kish = 544 / 500 = 1.088.',
          formulaLatex: 'r_M = 13.0\\%, \\quad b_{\\text{Kish}} = 1.088',
        },
        {
          label: 'c–d. Required Returns via CAPM',
          detail: 'Kish: 6% + 1.088(7%) = 13.616% ≈ 13.62%. New stock (b=1.5): 6% + 1.5(7%) = 16.50% (since offered 15% < 16.5%, REJECT!).',
          formulaLatex: 'r_{\\text{Kish}} = 13.62\\%, \\quad r_{\\text{indiff}} = 16.50\\%',
        },
      ],
    },
    {
      id: 'rr_p4',
      title: 'Five-State Probability Distribution: Expected Return & Std Dev',
      sourceRef: 'Brigham & Houston 15e, Ch. 8 · Problem 8-1',
      difficulty: 'Core',
      marks: 10,
      prompt:
        'A stock has the following five-state probability distribution of returns: (p=0.1, r=−30%), (p=0.1, r=−14%), (p=0.3, r=11%), (p=0.3, r=20%), and (p=0.2, r=45%). Calculate its expected rate of return and standard deviation.',
      parts: [
        { id: 'rr_p4_a', label: 'Expected return E[r]', unit: '%', expected: 13.90, tolerance: 0.05, decimals: 2 },
        { id: 'rr_p4_b', label: 'Standard deviation σ', unit: '%', expected: 21.86, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        'Check probabilities sum to 1.0: 0.1 + 0.1 + 0.3 + 0.3 + 0.2 = 1.0.',
        'Compute variance = Σ p_i (r_i − 13.90)^2, then take the square root.',
      ],
      manualFormula: 'E[r] = Σ p_i r_i; σ = √[ Σ p_i (r_i − E[r])^2 ]',
      solutionSteps: [
        {
          label: 'Step 1: Expected Return',
          detail: 'E[r] = 0.1(−30) + 0.1(−14) + 0.3(11) + 0.3(20) + 0.2(45) = −3.0 − 1.4 + 3.3 + 6.0 + 9.0 = 13.90%.',
          formulaLatex: 'E[r] = 13.90\\%',
        },
        {
          label: 'Step 2: Variance & Standard Deviation',
          detail: 'σ² = 0.1(−43.9)^2 + 0.1(−27.9)^2 + 0.3(−2.9)^2 + 0.3(6.1)^2 + 0.2(31.1)^2 = 477.69 → σ = 21.86%.',
          formulaLatex: '\\sigma = \\sqrt{477.69} = 21.86\\%',
        },
      ],
    },
    {
      id: 'rr_p5',
      title: 'Two-Stock Portfolio Beta & Core CAPM Equations',
      sourceRef: 'Brigham & Houston 15e, Ch. 8 · Problems 8-2, 8-3 & 8-4',
      difficulty: 'Core',
      marks: 12,
      prompt:
        'Part A (8-2): You invest $20,000 in a low-risk stock (beta = 0.6) and $75,000 in a high-risk stock (beta = 2.5). What is your portfolio beta?\n\nPart B (8-3): If r_RF = 5.5%, r_M = 12%, and Stock i has beta = 2.0, what is its CAPM required return?\n\nPart C (8-4): Suppose r_RF = 3.5% and the market risk premium (r_M − r_RF) = 4.0%. Find (1) the expected return on the market and (2) the required return on a stock with beta = 0.8.',
      parts: [
        { id: 'rr_p5_a', label: '8-2: Portfolio beta b_p', unit: '', expected: 2.10, tolerance: 0.02, decimals: 2 },
        { id: 'rr_p5_b', label: '8-3: Stock required return (b=2.0)', unit: '%', expected: 18.50, tolerance: 0.05, decimals: 2 },
        { id: 'rr_p5_c', label: '8-4: Market expected return r_M', unit: '%', expected: 7.50, tolerance: 0.05, decimals: 2 },
        { id: 'rr_p5_d', label: '8-4: Stock required return (b=0.8)', unit: '%', expected: 6.70, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        '8-2: Total investment = $95,000. Weight each beta by dollars ÷ 95,000.',
        '8-4: Remember r_M = r_RF + RP_M = 3.5% + 4.0% = 7.5%.',
      ],
      manualFormula: 'b_p = Σ w_i b_i; r_i = r_RF + (r_M − r_RF)·b_i',
      solutionSteps: [
        {
          label: 'Parts A & B (8-2 & 8-3)',
          detail: 'b_p = (20,000×0.6 + 75,000×2.5) / 95,000 = 199,500 / 95,000 = 2.10. CAPM (8-3): 5.5% + (12% − 5.5%)×2.0 = 18.50%.',
          formulaLatex: 'b_p = 2.10, \\quad r_{8\\text{-}3} = 18.50\\%',
        },
        {
          label: 'Part C (8-4): SML Return',
          detail: 'r_M = 3.5% + 4.0% = 7.50%. For b=0.8: 3.5% + 4.0%(0.8) = 6.70%.',
          formulaLatex: 'r_M = 7.50\\%, \\quad r_{0.8} = 6.70\\%',
        },
      ],
    },
    {
      id: 'rr_p6',
      title: 'CAPM Beta Back-Solve & Inflation-Shift SML Spread',
      sourceRef: 'Brigham & Houston 15e, Ch. 8 · Problems 8-5 & 8-15',
      difficulty: 'Exam Level',
      marks: 14,
      prompt:
        'Part A (8-5): A stock currently has a required return of 9.0%, while r_RF = 4.5% and the market risk premium RP_M = 3.0%. Solve for the stock’s beta, then compute its new required return if investors demand RP_M = 5.0% (beta & r_RF unchanged).\n\nPart B (8-15): Stock HRI has b = 1.6 and Stock LRI has b = 0.8. After expected inflation falls by 1.5 percentage points, the new r_RF = 4.5% and new r_M = 10.5%. Find the spread (r_HRI − r_LRI) between their required returns.',
      parts: [
        { id: 'rr_p6_a', label: '8-5: Original stock beta b', unit: '', expected: 1.50, tolerance: 0.02, decimals: 2 },
        { id: 'rr_p6_b', label: '8-5: New required return at RP_M = 5%', unit: '%', expected: 12.00, tolerance: 0.05, decimals: 2 },
        { id: 'rr_p6_c', label: '8-15: Return spread (r_HRI − r_LRI)', unit: '%', expected: 4.80, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        '8-5: b = (9.0% − 4.5%) / 3.0% = 1.50.',
        '8-15: r_M − r_RF = 10.5% − 4.5% = 6.0%. Spread = (b_HRI − b_LRI) × RP_M.',
      ],
      manualFormula: 'b_i = (r_i − r_RF) / RP_M; Δr = (b_1 − b_2) × RP_M',
      solutionSteps: [
        {
          label: 'Part A (8-5): Solving for Beta & Shifted SML Slope',
          detail: 'b = (9.0 − 4.5)/3.0 = 1.50. When RP_M rises to 5.0%, r_new = 4.5% + 1.50(5.0%) = 12.00%.',
          formulaLatex: 'b = 1.50, \\quad r_{\\text{new}} = 12.00\\%',
        },
        {
          label: 'Part B (8-15): HRI vs. LRI Spread',
          detail: 'r_HRI = 4.5 + 1.6(6.0) = 14.10%; r_LRI = 4.5 + 0.8(6.0) = 9.30%. Spread = 14.10% − 9.30% = 4.80%.',
          formulaLatex: 'r_{\\text{HRI}} - r_{\\text{LRI}} = (1.6 - 0.8)(6.0\\%) = 4.80\\%',
        },
      ],
    },
    {
      id: 'rr_p7',
      title: 'Portfolio Expansion Re-Weighting & Risk Aversion Expected Values',
      sourceRef: 'Brigham & Houston 15e, Ch. 8 · Problems 8-16 & 8-18',
      difficulty: 'Exam Level',
      marks: 14,
      prompt:
        'Part A (8-16): A $5.0M mutual fund has a beta of 1.15 and a CAPM required return of 11.475%, while r_RF = 4.0%. You receive $500,000 in new money and invest it in a stock with b = 0.85. What is the new portfolio’s CAPM required return?\n\nPart B (8-18): Lottery choice: $0.5M sure thing vs. coin flip for $1M or $0. Next, if you hold $0.5M, a stock has a 50/50 chance of being worth $1,150,000 or $0 after 1 year. Compute (1) coin-flip EV ($M) and (2) expected percentage return on that $0.5M risky stock.',
      parts: [
        { id: 'rr_p7_a', label: '8-16: New $5.5M portfolio required return', unit: '%', expected: 11.30, tolerance: 0.05, decimals: 2 },
        { id: 'rr_p7_b', label: '8-18a: Coin-flip expected value ($M)', unit: '$M', expected: 0.50, tolerance: 0.02, decimals: 2 },
        { id: 'rr_p7_c', label: '8-18d: Expected return on the 50/50 stock', unit: '%', expected: 15.00, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        '8-16: First extract RP_M = (11.475% − 4.0%) / 1.15 = 6.50%, then compute new b_p = (5.0×1.15 + 0.5×0.85)/5.5.',
        '8-18d: Expected payoff = 0.5($1,150,000) + 0.5($0) = $575,000 on a $500,000 investment.',
      ],
      manualFormula: 'b_p,new = (5.0·b_old + 0.5·b_add)/5.5; E[r] = (E[Payoff] − Cost) / Cost',
      solutionSteps: [
        {
          label: 'Part A (8-16): Re-Weighted Mutual Fund Return',
          detail: 'RP_M = (11.475 − 4.0)/1.15 = 6.50%. New b_p = (5.0×1.15 + 0.5×0.85)/5.5 = 6.175/5.5 = 1.12273. r_p = 4.0% + 1.12273(6.50%) = 11.30%.',
          formulaLatex: 'r_p = 4.0\\% + 1.12273(6.50\\%) = 11.30\\%',
        },
        {
          label: 'Part B (8-18): Lottery EV & Stock Return',
          detail: 'Coin EV = 0.5($1M) + 0.5($0) = $0.50M. Stock expected ending value = 0.5($1,150k) = $575k → profit = $75k / $500k = 15.00%.',
          formulaLatex: 'E[V_{\\text{stock}}] = \\$575\\text{k} \\implies E[r] = 15.00\\%',
        },
      ],
    },
    {
      id: 'rr_p8',
      title: 'Coefficient of Variation vs. Diversified CAPM Portfolio',
      sourceRef: 'Brigham & Houston 15e, Ch. 8 · Problem 8-19',
      difficulty: 'Challenge',
      marks: 15,
      prompt:
        'Stock X has E[r] = 10%, b = 0.9, and σ = 35%. Stock Y has E[r] = 12.5%, b = 1.2, and σ = 25%. Assume r_RF = 6.0% and RP_M = 5.0%. Find (a) CV_X and CV_Y, (c) CAPM required return for X and Y (to pick which undervalued stock a diversified investor prefers), and (e) the CAPM required return of a portfolio holding $7,500 in Stock X and $2,500 in Stock Y.',
      parts: [
        { id: 'rr_p8_a', label: 'CV of Stock X (σ / E[r])', unit: '', expected: 3.50, tolerance: 0.02, decimals: 2 },
        { id: 'rr_p8_b', label: 'CV of Stock Y (σ / E[r])', unit: '', expected: 2.00, tolerance: 0.02, decimals: 2 },
        { id: 'rr_p8_c', label: 'Required return of Stock X', unit: '%', expected: 10.50, tolerance: 0.05, decimals: 2 },
        { id: 'rr_p8_d', label: 'Required return of Stock Y', unit: '%', expected: 12.00, tolerance: 0.05, decimals: 2 },
        { id: 'rr_p8_e', label: 'Required return of $7,500 X / $2,500 Y portfolio', unit: '%', expected: 10.88, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        'Note: Stock Y has E[r]=12.5% > r_req=12.0% (+0.5% alpha), whereas X has 10.0% < 10.5%!',
        'Portfolio weights: w_X = 0.75, w_Y = 0.25 → r_p = 0.75(10.50%) + 0.25(12.00%) or 6% + b_p(5%).',
      ],
      manualFormula: 'CV = σ / E[r]; r_p = 0.75 r_X + 0.25 r_Y',
      solutionSteps: [
        {
          label: 'a & c. Stand-Alone CV vs. CAPM Required Return',
          detail: 'CV_X = 35/10 = 3.50; CV_Y = 25/12.5 = 2.00. CAPM: r_X = 6 + 0.9(5) = 10.50% (overvalued); r_Y = 6 + 1.2(5) = 12.00% (undervalued, preferred!).',
          formulaLatex: 'r_X = 10.50\\%, \\quad r_Y = 12.00\\%',
        },
        {
          label: 'e. Portfolio Beta & Required Return ($7,500 X / $2,500 Y)',
          detail: 'b_p = 0.75(0.9) + 0.25(1.2) = 0.975. r_p = 6% + 0.975(5%) = 10.875% ≈ 10.88%.',
          formulaLatex: 'r_p = 0.75(10.50\\%) + 0.25(12.00\\%) = 10.875\\% \\approx 10.88\\%',
        },
      ],
    },
    {
      id: 'rr_p9',
      title: 'Merrill Finch Integrated Case: 5-State Risk, Two-Stock Portfolio & Negative Beta',
      sourceRef: 'Brigham & Houston 15e, Ch. 8 · Integrated Case 8-23(b–j)',
      difficulty: 'Challenge',
      marks: 20,
      prompt:
        'Using the Merrill Finch Inc. 5-state probability table (T-bills always 3.0%):\n• States [Prob]: Recession [0.1], Below Avg [0.2], Average [0.4], Above Avg [0.2], Boom [0.1].\n• High Tech (b = 1.31): [-29.5%, -9.5%, 12.5%, 27.5%, 42.5%]\n• Collections (b = -0.50): [24.5%, 10.5%, -1.0%, -5.0%, -20.0%]\n• Market (b = 1.00): [-19.5%, -5.5%, 7.5%, 22.5%, 35.5%]\nCompute (a) High Tech E[r] (%), (b) High Tech SD σ (%), (c) High Tech Sharpe Ratio, (d) 50/50 High Tech + Collections Portfolio E[r] (%), (e) 50/50 Portfolio SD σ_p (%), (f) 50/50 Portfolio Sharpe Ratio, and (g) CAPM required return for negative-beta Collections (%).',
      parts: [
        { id: 'rr_p9_a', label: '8-23b: High Tech expected return E[r]', unit: '%', expected: 9.90, tolerance: 0.08, decimals: 2 },
        { id: 'rr_p9_b', label: '8-23c: High Tech standard deviation σ', unit: '%', expected: 20.04, tolerance: 0.15, decimals: 2 },
        { id: 'rr_p9_c', label: '8-23e: High Tech Sharpe ratio', unit: 'ratio', expected: 0.344, tolerance: 0.015, decimals: 3 },
        { id: 'rr_p9_d', label: '8-23f: 50/50 HT + Collections E[r]', unit: '%', expected: 5.53, tolerance: 0.1, decimals: 2 },
        { id: 'rr_p9_e', label: '8-23f: 50/50 Portfolio SD σ_p', unit: '%', expected: 4.62, tolerance: 0.1, decimals: 2 },
        { id: 'rr_p9_f', label: '8-23f: 50/50 Portfolio Sharpe ratio', unit: 'ratio', expected: 0.547, tolerance: 0.02, decimals: 3 },
        { id: 'rr_p9_g', label: '8-23j: Collections CAPM required return', unit: '%', expected: 0.50, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        '50/50 High Tech + Collections state returns: [-2.5%, +0.5%, +5.75%, +11.25%, +11.25%] → E[r_p] = 5.525%, σ_p = 4.62%!',
        'Market E[r_M] = 8.00% and r_RF = 3.00% → RP_M = 5.00%. Collections r = 3.0% + (-0.50)(5.0%) = +0.50% < r_RF!',
      ],
      manualFormula: 'σ_p = √[Σ P_i (r_{p,i} − E[r_p])^2]; r_Coll = r_RF + (-0.50)(RP_M)',
      solutionSteps: [
        {
          label: 'High Tech & Counter-Cyclical Diversification (8-23b..f)',
          detail: 'High Tech: E[r] = 9.90%, σ = 20.04%, Sharpe = (9.90−3.0)/20.04 = 0.344. Pairing 50/50 with counter-cyclical Collections slashes σ_p down to 4.62% and boosts Sharpe to 0.547!',
          formulaLatex: '\\sigma_{\\text{HT}} = 20.04\\% \\xrightarrow{\\text{50/50 Coll}} \\sigma_p = 4.62\\%',
        },
        {
          label: 'Negative-Beta CAPM Insurance (8-23j)',
          detail: 'r_Coll = 3.0% + (−0.50)(8.0% − 3.0%) = 0.50%. Investors accept less than the 3% T-bill return because Collections pays off in recessions!',
          formulaLatex: 'r_{\\text{Coll}} = 3.0\\% - 2.5\\% = 0.50\\%',
        },
      ],
    },
    {
      id: 'rr_p10',
      title: 'Reynolds Inc. Regression Beta, 50/50 Pair & 4-Stock Rebalanced CAPM',
      sourceRef: 'Brigham & Houston 15e, Ch. 8 · Comprehensive Problem 8-22(a–i Reynolds & Portfolios)',
      difficulty: 'Challenge',
      marks: 18,
      prompt:
        'Complete the second half of 15e Problem 8-22 using 2012–2017 data (Bartman beta = 1.539, Winslow 5000 returns = [19.05%, 14.85%, 34.91%, 1.22%, 32.76%]):\nReynolds prices [55.75, 60.00, 57.25, 48.75, 52.30, 48.75], dividends [—, 2.25, 2.50, 2.75, 2.90, 3.00].\nUse historical r_RF = 3.0% for Sharpe Ratio, and forward r_RF = 4.5%, r_M = 10.0% for CAPM.\nCompute (a) Reynolds 5-yr average return (%), (b) Reynolds Est. σ (%), (c) Reynolds regression Beta vs. Winslow 5000, (d) 50% Bartman / 50% Reynolds portfolio Beta, (e) 50/50 portfolio CAPM required return (%), and (f) required return (%) of a 4-stock portfolio: 25% Bartman + 15% Stock A (b=0.769) + 40% Stock B (b=0.985) + 20% Stock C (b=1.423).',
      parts: [
        { id: 'rr_p10_a', label: '8-22a: Reynolds 5-yr average return', unit: '%', expected: 2.68, tolerance: 0.1, decimals: 2 },
        { id: 'rr_p10_b', label: '8-22b: Reynolds sample Est. σ (N−1)', unit: '%', expected: 9.71, tolerance: 0.15, decimals: 2 },
        { id: 'rr_p10_c', label: '8-22f: Reynolds regression Beta', unit: '', expected: -0.560, tolerance: 0.03, decimals: 3 },
        { id: 'rr_p10_d', label: '8-22h: 50% Bartman / 50% Reynolds Beta', unit: '', expected: 0.489, tolerance: 0.02, decimals: 3 },
        { id: 'rr_p10_e', label: '8-22h: 50/50 portfolio required return', unit: '%', expected: 7.19, tolerance: 0.1, decimals: 2 },
        { id: 'rr_p10_f', label: '8-22i: 4-stock portfolio required return', unit: '%', expected: 10.98, tolerance: 0.1, decimals: 2 },
      ],
      hints: [
        'Reynolds holding returns 2013–2017: (60−55.75+2.25)/55.75 = +11.66%, −0.42%, −10.04%, +13.23%, −1.05% → avg = 2.68%, Est. σ = 9.71%.',
        'Beta = Cov(r_Rey, r_Win) / Var(r_Win) = −0.01071 / 0.01911 = −0.560!',
      ],
      manualFormula: 'b_i = Cov(r_i, r_M) / Var(r_M); r_p = 4.5% + b_p(10.0% − 4.5%)',
      solutionSteps: [
        {
          label: 'a–c. Reynolds Holding Returns, Est. σ & Negative Regression Beta',
          detail: 'Annual returns = [11.66%, −0.42%, −10.04%, 13.23%, −1.05%] → Mean = 2.68%, Est. σ (N−1=4) = 9.71%. Covariance with Winslow = −0.01071 / 0.01911 → Beta = −0.560.',
          formulaLatex: '\\bar{r}_{\\text{Rey}} = 2.68\\%, \\quad \\text{Est. }\\sigma = 9.71\\%, \\quad b_{\\text{Rey}} = -0.560',
        },
        {
          label: 'd–f. Portfolio Betas & Forward CAPM Required Returns',
          detail: '50/50 Beta = 0.5(1.539) + 0.5(−0.560) = 0.489 → r = 4.5% + 0.489(5.5%) = 7.19%. 4-Stock Beta = 0.25(1.539)+0.15(0.769)+0.40(0.985)+0.20(1.423) = 1.1787 → r = 4.5% + 1.1787(5.5%) = 10.98%.',
          formulaLatex: 'r_{50/50} = 7.19\\%, \\qquad r_{4\\text{-stk}} = 10.98\\%',
        },
      ],
    },
    {
      id: 'rr_p11',
      title: 'Full Historical Portfolio Comparison & SML Inflation vs. Risk Aversion Shifts',
      sourceRef: 'Brigham & Houston 15e, Ch. 8 · Problem 8-20 Full & Case 8-23(j4, k)',
      difficulty: 'Exam Level',
      marks: 16,
      prompt:
        'Part A (8-20 Full): Historical returns 2013–2017: Stock A = [-18.0%, 33.0%, 15.0%, -0.5%, 27.0%]; Stock B = [-14.5%, 21.8%, 30.5%, -7.6%, 26.3%]. Using Eq. 8.2a (N−1=4), compute for a 50% A / 50% B portfolio: (1) average return (%), (2) Stock A Est. σ (%), (3) Portfolio Est. σ_p (%), and (4) Portfolio CV_p.\nPart B (8-23j4 & k): In Merrill Finch (r_RF = 3.0%, r_M = 8.0%, High Tech b = 1.31, U.S. Rubber b = 0.88), compute (1) required return (%) of a 50/50 High Tech + U.S. Rubber portfolio, and (2) High Tech’s new required return (%) if expected inflation rises by 3 percentage points (holding RP_M constant).',
      parts: [
        { id: 'rr_p11_a', label: '8-20b: 50/50 Portfolio average return', unit: '%', expected: 11.30, tolerance: 0.05, decimals: 2 },
        { id: 'rr_p11_b', label: '8-20c: Stock A sample Est. σ_A', unit: '%', expected: 20.80, tolerance: 0.15, decimals: 2 },
        { id: 'rr_p11_c', label: '8-20c: 50/50 Portfolio Est. σ_p', unit: '%', expected: 20.10, tolerance: 0.15, decimals: 2 },
        { id: 'rr_p11_d', label: '8-20d: 50/50 Portfolio CV_p', unit: 'ratio', expected: 1.78, tolerance: 0.03, decimals: 2 },
        { id: 'rr_p11_e', label: '8-23j4: 50/50 HT + USR required return', unit: '%', expected: 8.48, tolerance: 0.05, decimals: 2 },
        { id: 'rr_p11_f', label: '8-23k1: HT required return after +3% inflation', unit: '%', expected: 12.55, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        '8-20: 50/50 yearly returns = [-16.25%, 27.40%, 22.75%, -4.05%, 26.65%]. Both σ_A and σ_B are 20.8%, while σ_p drops to 20.1% (CV_p = 20.1/11.3 = 1.78, App. B exact!).',
        '8-23k1: +3% inflation raises r_RF from 3% to 6% while RP_M stays 5%: r_HT = 6% + 1.31(5%) = 12.55%!',
      ],
      manualFormula: 'CV_p = σ_p / r̄_p; Inflation adds ΔIP equally to all assets on SML',
      solutionSteps: [
        {
          label: 'Part A (8-20): Sample Risk Reduction & Coefficient of Variation',
          detail: 'Portfolio returns = [-16.25, 27.40, 22.75, -4.05, 26.65]% → Avg = 11.30%. σ_A = σ_B = 20.8%, σ_p = 20.1%, CV_p = 20.1 / 11.30 = 1.78 (App. B exact match).',
          formulaLatex: '\\bar{r}_p = 11.30\\%, \\quad \\sigma_p = 20.1\\%, \\quad CV_p = 1.78',
        },
        {
          label: 'Part B (8-23j4 & k1): Portfolio SML & Parallel Inflation Shift',
          detail: '50/50 Beta = 0.5(1.31+0.88) = 1.095 → r = 3% + 1.095(5%) = 8.475% ≈ 8.48%. With +3% inflation: r_RF = 6% → r_HT = 6% + 1.31(5%) = 12.55%.',
          formulaLatex: 'r_{\\text{HU}} = 8.48\\%, \\qquad r_{\\text{HT,new}} = 12.55\\%',
        },
      ],
    },
    {
      id: 'rr_p12',
      title: 'Real Risk-Free Rate Fisher CAPM, Beta Return Spreads & Risk Indifference',
      sourceRef: 'Brigham & Houston 15e, Ch. 8 · Problems 8-9, 8-10, 8-11 & 8-18(d4)',
      difficulty: 'Exam Level',
      marks: 14,
      prompt:
        'Part A (8-11): Mudd Enterprises investors expect future inflation IP = 3.6% and real risk-free rate r* = 1.0%. Market risk premium RP_M = 6.0%, Mudd beta = 1.5, and its past 5-year realized return averaged 8.5%. Compute Mudd’s forward CAPM required return (%).\nPart B (8-9 & 8-10): (1) Stock R (b=2.0) vs Stock S (b=0.45) when r_M = 10%, r_RF = 5% — compute spread r_R − r_S (%). (2) Beale (b=1.1) vs Foley (b=0.30) when r_M = 11%, r_RF = 4.5% — compute spread (%).\nPart C (8-18d4): Suppose a T-bond offers a certain 7.5% ($37,500 profit on $500,000). A risk-averse investor faces a 50/50 risky stock costing $500,000. Above what expected dollar profit ($) must the risky stock promise before a risk-averter switches from the T-bond?',
      parts: [
        { id: 'rr_p12_a', label: '8-11: Mudd CAPM required return', unit: '%', expected: 13.60, tolerance: 0.05, decimals: 2 },
        { id: 'rr_p12_b', label: '8-9: Return spread (r_R − r_S)', unit: '%', expected: 7.75, tolerance: 0.05, decimals: 2 },
        { id: 'rr_p12_c', label: '8-10: Return spread (r_Beale − r_Foley)', unit: '%', expected: 5.20, tolerance: 0.05, decimals: 2 },
        { id: 'rr_p12_d', label: '8-18d4: Minimum risky profit > T-bond ($)', unit: '$', expected: 37500, tolerance: 50, decimals: 0 },
      ],
      hints: [
        '8-11: First build nominal r_RF = r* + IP = 1.0% + 3.6% = 4.6% (ignore past 8.5% realized return!). Then r_Mudd = 4.6% + 1.5(6.0%).',
        '8-18d4: A risk-averter demands MORE than $37,500 (> 7.5%) to bear volatility; at exactly $37,500 they still pick the riskless T-bond!',
      ],
      manualFormula: 'r_RF = r* + IP; Δr = (b_A − b_B)(r_M − r_RF)',
      solutionSteps: [
        {
          label: 'Parts A & B (8-11, 8-9, 8-10): Fisher Risk-Free Rate & SML Spreads',
          detail: '8-11: r_RF = 1.0 + 3.6 = 4.6% → r = 4.6% + 1.5(6.0%) = 13.60%. 8-9: (2.0 − 0.45)(10 − 5) = 7.75%. 8-10: (1.1 − 0.30)(11 − 4.5) = 5.20% (App. B exact match).',
          formulaLatex: 'r_{\\text{Mudd}} = 13.60\\%, \\quad \\Delta r_{8\\text{-}9} = 7.75\\%, \\quad \\Delta r_{8\\text{-}10} = 5.20\\%',
        },
        {
          label: 'Part C (8-18d4): Risk Aversion Hurdle',
          detail: 'A risk-averse investor requires an expected return strictly above 7.5% (expected profit > $37,500 on $500,000) to compensate for stand-alone risk.',
          formulaLatex: '\\text{Profit Threshold} > \\$37,500 \\;\\;(>7.5\\%)',
        },
      ],
    },
  ],
};
