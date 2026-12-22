import type { ModuleSectionContent } from '../../types';

export const riskReturnData: ModuleSectionContent = {
  id: 'risk-return',
  overview:
    'Risk and Rates of Return (Brigham & Houston 15e · Chapter 8, Sec. 8-1 to 8-6) teaches how to measure stand-alone risk (discrete probability σ, historical Est. σ with N − 1, CV, and Sharpe Ratio), quantify diversification and correlation ρ, calculate portfolio Beta, price securities via the CAPM Security Market Line (SML), and review empirical concerns about Beta and CAPM (Sec. 8-5).',
  learningGoals: [
    'Calculate expected return (r̂), standard deviation (σ), Coefficient of Variation (CV), and Sharpe Ratio from discrete state probabilities.',
    'Compute historical average returns and Estimated Sample Standard Deviation (Est. σ) dividing by (N − 1) per Equation 8.2a.',
    'Explain how combining assets with ρ < +1.0 reduces unsystematic (diversifiable) risk down to systematic market risk.',
    'Calculate Beta from historical slope or correlation (σ_i / σ_M)ρ, compute portfolio Beta, model SML shifts (inflation vs. risk aversion), and explain Fama & French’s empirical concerns about Beta and CAPM (Sec. 8-5).',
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
      title: 'Empirical CAPM Critique (Fama & French, Sec. 8-5)',
      detail:
        'Section 8-5 notes Fama & French’s finding that stock returns are related to firm size and market/book ratios (small firms and firms with low market/book ratios earned higher returns), with no historical relationship between returns and beta. Even so, single-factor CAPM remains the most widely used method for estimating required returns.',
    },
  ],
  conceptSections: [
    {
      id: 'rr-c1',
      number: '01',
      title: 'Expected Return, Standard Deviation (SD / σ), Coefficient of Variation (CV) & Sharpe Ratio (Sec. 8-2A to 8-2D)',
      subtitle: 'Evaluating stand-alone probability distributions (Martin Products & U.S. Water) using Standard Deviation (σ), Coefficient of Variation (CV), and Sharpe Ratio.',
      intuition: [
        'In 15e Table 8.1, Martin Products and U.S. Water both have a 10% expected return r̂ = Sum(P_i × r_i). Yet in a weak economy Martin loses -60% while U.S. Water still earns +5%! Expected return alone cannot separate safe from reckless investments.',
        'Standard deviation σ measures how tightly outcomes cluster around r̂: Martin has σ = 54.22%, while U.S. Water has σ = 3.87%. When two stocks also have different expected returns, use two standardized tie-breakers: Coefficient of Variation (CV = σ / r̂, where LOWER is better) and Sharpe Ratio ((Return - r_RF) / σ, where HIGHER is better!).',
      ],
      formulaLatex: '\\hat{r} = \\sum_{i=1}^N P_i r_i \\qquad \\sigma = \\sqrt{\\sum_{i=1}^N (r_i - \\hat{r})^2 P_i} \\qquad CV = \\frac{\\sigma}{\\hat{r}} \\qquad \\text{Sharpe} = \\frac{\\hat{r} - r_{RF}}{\\sigma}',
      formulaNote: 'Brigham & Houston 15e Equations 8.1, 8.2, 8.3 & Sec. 8-2D Appendix C',
      symbolLegend: [
        {
          symbol: 'r̂',
          fullForm: 'Expected Rate of Return',
          meaning: 'Probability-weighted average return expected for a single asset across all future economic states (called "r-hat").',
          formula: 'r̂ = Σ P_i · r_i',
        },
        {
          symbol: 'r_i',
          fullForm: 'Return in Economic State i',
          meaning: 'Specific percentage return the stock earns if economic scenario i (e.g., Strong, Normal, Weak) occurs.',
        },
        {
          symbol: 'P_i',
          fullForm: 'Probability of Economic State i',
          meaning: 'Likelihood of state i occurring (decimal weights across all N states must sum to 1.00).',
        },
        {
          symbol: 'N',
          fullForm: 'Number of Possible States',
          meaning: 'Total count of economic scenarios in the probability distribution (do NOT subtract 1 when probabilities P_i are given).',
        },
        {
          symbol: 'σ (SD)',
          fullForm: 'Standard Deviation',
          meaning: 'Greek letter sigma — measures standalone volatility (how widely state returns r_i scatter around r̂).',
          formula: 'σ = √[Σ P_i(r_i − r̂)²]',
        },
        {
          symbol: 'σ²',
          fullForm: 'Variance',
          meaning: 'Probability-weighted average of squared deviations from r̂ (in %² units); take √σ² to get standard deviation σ in %.',
        },
        {
          symbol: 'CV',
          fullForm: 'Coefficient of Variation',
          meaning: 'Standalone risk per unit of expected return — lets you compare stocks with different r̂ (lower CV is better).',
          formula: 'CV = σ / r̂',
        },
        {
          symbol: 'r_RF',
          fullForm: 'Risk-Free Rate',
          meaning: 'Baseline yield on a default-free government Treasury security used as the hurdle inside the Sharpe Ratio.',
        },
        {
          symbol: 'Sharpe',
          fullForm: 'Sharpe Ratio',
          meaning: 'Excess expected return earned above r_RF per unit of total risk σ (higher Sharpe Ratio is better).',
          formula: 'Sharpe = (r̂ − r_RF) / σ',
        },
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
            detail:
              'Multiply each state return by its probability and sum: r̂ = 0.30(80%) + 0.40(10%) + 0.30(-60%) = 24.0% + 4.0% - 18.0% = 10.0%.',
            formulaLatex:
              '\\hat{r} = \\sum P_i r_i = 0.30(80\\%) + 0.40(10\\%) + 0.30(-60\\%) = 10.0\\%',
            result: '10.0%',
          },
          {
            label: 'Step 2: Compute Variance σ² & Standard Deviation σ',
            detail:
              'Deviations from r̂ = 10%: Strong = 80 - 10 = +70%, Normal = 10 - 10 = 0%, Weak = -60 - 10 = -70%. Variance σ² = 0.30(70%)² + 0.40(0%)² + 0.30(-70%)² = 0.30(4,900) + 0 + 0.30(4,900) = 1,470 + 1,470 = 2,940 (%²) = 0.2940 → σ = √2,940 = 54.22%.',
            formulaLatex:
              '\\sigma = \\sqrt{0.30(70)^2 + 0.40(0)^2 + 0.30(-70)^2} = \\sqrt{2,940} = 54.22\\%',
            result: '54.22%',
          },
          {
            label: 'Step 3: Compute Coefficient of Variation (CV)',
            detail:
              'Divide standard deviation by expected return: CV = σ / r̂ = 54.22% / 10.0% = 5.42 (risk per unit of expected return).',
            formulaLatex: 'CV = \\frac{\\sigma}{\\hat{r}} = \\frac{54.22\\%}{10.0\\%} = 5.42',
            result: '5.42',
          },
          {
            label: 'Step 4: Compute Sharpe Ratio (r_RF = 4%)',
            detail:
              'Divide excess expected return above r_RF by σ: Sharpe = (10.0% - 4.0%) / 54.22% = 6.0% / 54.22% = 0.11.',
            formulaLatex: '\\text{Sharpe} = \\frac{\\hat{r} - r_{RF}}{\\sigma} = \\frac{10.0\\% - 4.0\\%}{54.22\\%} = 0.11',
            result: '0.11',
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
            'Neither can be compared without knowing the dollar price per share',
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
            '8-6 EXPECTED RETURNS: Stocks A and B have the following probability distributions of expected future returns:\n\n• Prob 0.1: Stock A = -10%, Stock B = -35%\n• Prob 0.2: Stock A = 2%, Stock B = 0%\n• Prob 0.4: Stock A = 12%, Stock B = 20%\n• Prob 0.2: Stock A = 20%, Stock B = 25%\n• Prob 0.1: Stock A = 38%, Stock B = 45%\n\na. Calculate the expected rate of return, r̂_B, for Stock B (r̂_A = 12%).\nb. Calculate the standard deviation of expected returns, σ_A, for Stock A (σ_B = 20.35%). Now calculate the coefficient of variation for Stock B. Is it possible that most investors will regard Stock B as being less risky than Stock A? Explain.\nc. Assume the risk-free rate is 2.5%. What are the Sharpe ratios for Stocks A and B? Are these calculations consistent with the information obtained from the coefficient of variation calculations in part b? Explain.',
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
              label: 'a. Stock B Expected Return r̂_B',
              detail:
                'Multiply each state probability by Stock B return and sum: r̂_B = 0.1(-35%) + 0.2(0%) + 0.4(20%) + 0.2(25%) + 0.1(45%) = -3.5% + 0% + 8.0% + 5.0% + 4.5% = 14.00%.',
              formulaLatex:
                '\\hat{r}_B = \\sum P_i r_{B,i} = 0.1(-35\\%) + 0.2(0\\%) + 0.4(20\\%) + 0.2(25\\%) + 0.1(45\\%) = 14.00\\%',
              result: '14.00%',
            },
            {
              label: 'b. Stock A Standard Deviation σ_A',
              detail:
                'Given r̂_A = 12.0%, deviations (r_A - 12%) are [-22%, -10%, 0%, +8%, +26%]. Variance σ_A² = 0.1(-22)² + 0.2(-10)² + 0.4(0)² + 0.2(8)² + 0.1(26)² = 48.4 + 20.0 + 0 + 12.8 + 67.6 = 148.8 (%²) → σ_A = √148.8 = 12.20%.',
              formulaLatex:
                '\\sigma_A = \\sqrt{\\sum P_i(r_{A,i} - \\hat{r}_A)^2} = \\sqrt{148.8} = 12.20\\%',
              result: '12.20%',
            },
            {
              label: 'c. Stock B Coefficient of Variation CV_B',
              detail:
                'Divide Stock B standard deviation (20.35%) by expected return (14.00%): CV_B = 20.35% / 14.00% = 1.45 (vs. CV_A = 12.20 / 12.00 = 1.02; Stock A has lower risk per unit of return).',
              formulaLatex: 'CV_B = \\frac{\\sigma_B}{\\hat{r}_B} = \\frac{20.35\\%}{14.00\\%} = 1.45',
              result: '1.45',
            },
            {
              label: 'd. Stock A Sharpe Ratio (r_RF = 2.5%)',
              detail:
                'Subtract r_RF = 2.5% from r̂_A = 12.0% and divide by σ_A = 12.20%: Sharpe_A = (12.0% - 2.5%) / 12.20% = 9.5% / 12.20% = 0.7787.',
              formulaLatex:
                '\\text{Sharpe}_A = \\frac{\\hat{r}_A - r_{RF}}{\\sigma_A} = \\frac{12.0\\% - 2.5\\%}{12.20\\%} = 0.7787',
              result: '0.7787',
            },
            {
              label: 'e. Stock B Sharpe Ratio (r_RF = 2.5%)',
              detail:
                'Subtract r_RF = 2.5% from r̂_B = 14.0% and divide by σ_B = 20.35%: Sharpe_B = (14.0% - 2.5%) / 20.35% = 11.5% / 20.35% = 0.5651 (Stock A is superior on both CV and Sharpe!).',
              formulaLatex:
                '\\text{Sharpe}_B = \\frac{\\hat{r}_B - r_{RF}}{\\sigma_B} = \\frac{14.0\\% - 2.5\\%}{20.35\\%} = 0.5651',
              result: '0.5651',
            },
          ],
        },
      },
    },
    {
      id: 'rr-c2',
      number: '02',
      title: 'Historical Realized Returns & Sample Standard Deviation (N − 1 Rule, Eq. 8.2a)',
      subtitle: 'Estimating return, sample volatility (Est. σ), CV, and Sharpe Ratio from past annual data.',
      intuition: [
        'Instead of subjective probabilities, corporate analysts frequently pull 4–5 years of historical realized returns r_t (from prices + dividends: (P_t - P_{t-1} + D_t)/P_{t-1}). How do we estimate volatility σ from a historical sample of N years?',
        'Brigham & Houston 15e Equation 8.2a divides the sum of squared deviations from the sample mean by (N - 1), NOT N! Subtracting 1 degrees of freedom compensates for estimating the mean r_Avg from the same small sample—matching Excel’s STDEV function.',
        'Notice also the Quick Question pattern in 15e Sec. 8-2D: computing average returns, sample SD, CV, and Sharpe Ratios cleanly lets you rank past risk-adjusted performance even when one stock had much higher average returns and higher volatility!',
      ],
      formulaLatex: '\\bar{r}_{\\text{Avg}} = \\frac{1}{N}\\sum_{t=1}^N r_t \\qquad \\text{Est. } \\sigma = \\sqrt{\\frac{\\sum_{t=1}^N (r_t - \\bar{r}_{\\text{Avg}})^2}{N - 1}} \\qquad r_t = \\frac{P_t - P_{t-1} + D_t}{P_{t-1}}',
      formulaNote: 'Brigham & Houston 15e Eq. 8.2a & Table 8.3 Historical Sample Standard Deviation',
      symbolLegend: [
        {
          symbol: 'r_t',
          fullForm: 'Realized Return in Period t',
          meaning: 'Actual historical return earned in year t from price appreciation plus cash dividend: (P_t − P_{t−1} + D_t) / P_{t−1}.',
        },
        {
          symbol: 'P_t, P_{t-1}',
          fullForm: 'Ending & Beginning Stock Prices',
          meaning: 'Stock price at the end of year t (P_t) and at the end of the prior year (P_{t−1}).',
        },
        {
          symbol: 'D_t',
          fullForm: 'Annual Dividend Paid in Year t',
          meaning: 'Cash dividend per share received during year t, added to price gain when computing total realized return r_t.',
        },
        {
          symbol: 'N & (N − 1)',
          fullForm: 'Historical Sample Size & Degrees of Freedom',
          meaning: 'N is the number of observed past years. Sample variance divides by (N − 1) — NOT N — to match Excel STDEV.',
        },
        {
          symbol: 'r_Avg (r̄)',
          fullForm: 'Historical Arithmetic Average Return',
          meaning: 'Simple average of N past realized returns (called "r-bar"): the historical counterpart to Topic 01’s forward-looking r̂.',
          formula: 'r̄ = (1 / N) Σ r_t',
        },
        {
          symbol: 'Est. σ',
          fullForm: 'Estimated Sample Standard Deviation',
          meaning: 'Volatility estimated from past calendar returns using (N − 1) in the denominator (Eq. 8.2a).',
          formula: 'Est. σ = √[Σ(r_t − r̄)² / (N − 1)]',
        },
        {
          symbol: 'r̄_p, Est. σ_p, CV_p',
          fullForm: 'Historical Portfolio Average, Sample SD & CV',
          meaning: 'Same historical formulas applied to a portfolio’s annual realized returns r_{p,t} (e.g., 50% Stock A + 50% Stock B each year).',
          formula: 'CV_p = Est. σ_p / r̄_p',
        },
        {
          symbol: 'r_RF & Sharpe',
          fullForm: 'Risk-Free Rate & Historical Sharpe Ratio',
          meaning: 'Excess historical average return above r_RF divided by sample Est. σ: (r̄ − r_RF) / Est. σ.',
        },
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
            label: 'Step 1: Compute 5-Year Arithmetic Means (N = 5)',
            detail:
              'Stock A: (20 + 30 - 2 + 6 + 18) / 5 = 72.0 / 5 = 14.40%. Stock B: (25 + 18 + 50 + 10 + 21.5) / 5 = 124.5 / 5 = 24.90%.',
            formulaLatex:
              '\\bar{r}_A = \\frac{72.0\\%}{5} = 14.40\\%, \\qquad \\bar{r}_B = \\frac{124.5\\%}{5} = 24.90\\%',
            result: 'r̄_A = 14.40%, r̄_B = 24.90%',
          },
          {
            label: 'Step 2: Compute Sample Standard Deviations (Divide by N − 1 = 4)',
            detail:
              'Stock A squared deviations from 14.4%: (5.6)² + (15.6)² + (-16.4)² + (-8.4)² + (3.6)² = 627.20 → Est. σ_A = √(627.20 / 4) = √156.80 = 12.52%. Stock B squared deviations from 24.9%: (0.1)² + (-6.9)² + (25.1)² + (-14.9)² + (-3.4)² = 911.20 → Est. σ_B = √(911.20 / 4) = √227.80 = 15.09%.',
            formulaLatex:
              '\\text{Est. }\\sigma_A = \\sqrt{\\frac{627.20}{4}} = 12.52\\%, \\qquad \\text{Est. }\\sigma_B = \\sqrt{\\frac{911.20}{4}} = 15.09\\%',
            result: 'Est. σ_A = 12.52%, Est. σ_B = 15.09%',
          },
          {
            label: 'Step 3: Compute Coefficients of Variation (CV)',
            detail:
              'CV_A = 12.52% / 14.40% = 0.87; CV_B = 15.09% / 24.90% = 0.61 (Stock B has lower risk per unit of return).',
            formulaLatex: 'CV_A = \\frac{12.52}{14.40} = 0.87, \\qquad CV_B = \\frac{15.09}{24.90} = 0.61',
            result: 'CV_A = 0.87, CV_B = 0.61',
          },
          {
            label: 'Step 4: Compute Sharpe Ratios (r_RF = 3%)',
            detail:
              'Sharpe_A = (14.40% - 3.0%) / 12.52% = 11.40 / 12.52 = 0.91; Sharpe_B = (24.90% - 3.0%) / 15.09% = 21.90 / 15.09 = 1.45.',
            formulaLatex:
              '\\text{Sharpe}_A = \\frac{14.40\\% - 3.0\\%}{12.52\\%} = 0.91, \\qquad \\text{Sharpe}_B = \\frac{24.90\\% - 3.0\\%}{15.09\\%} = 1.45',
            result: 'Sharpe_A = 0.91, Sharpe_B = 1.45',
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
            '8-20 REALIZED RATES OF RETURN: Stocks A and B have the following historical returns:\n\n• 2013: Stock A = -18.00%, Stock B = -14.50%\n• 2014: Stock A = 33.00%, Stock B = 21.80%\n• 2015: Stock A = 15.00%, Stock B = 30.50%\n• 2016: Stock A = -0.50%, Stock B = -7.60%\n• 2017: Stock A = 27.00%, Stock B = 26.30%\n\na. Calculate the average rate of return for each stock during the period 2013 through 2017.\nb. Assume that someone held a portfolio consisting of 50% of Stock A and 50% of Stock B. What would the realized rate of return on the portfolio have been each year? What would the average return on the portfolio have been during this period?\nc. Calculate the standard deviation of returns for each stock and for the portfolio.\nd. Calculate the coefficient of variation for each stock and for the portfolio.\ne. Assuming you are a risk-averse investor, would you prefer to hold Stock A, Stock B, or the portfolio? Why?',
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
              label: 'a. Portfolio 5-Year Average Return r̄_p',
              detail:
                'Compute each year’s 50/50 portfolio return r_p,t = 0.5 r_A,t + 0.5 r_B,t: 2013 = -16.25%, 2014 = 27.40%, 2015 = 22.75%, 2016 = -4.05%, 2017 = 26.65%. Sum = 56.50% → average r̄_p = 56.50% / 5 = 11.30%.',
              formulaLatex:
                '\\bar{r}_p = \\frac{-16.25 + 27.40 + 22.75 - 4.05 + 26.65}{5} = \\frac{56.50\\%}{5} = 11.30\\%',
              result: '11.30%',
            },
            {
              label: 'b. Stock A Historical Est. σ_A (N − 1 = 4)',
              detail:
                'Stock A mean r̄_A = 56.50% / 5 = 11.30%. Deviations from 11.30% are [-29.30, +21.70, +3.70, -11.80, +15.70]. Sum of squares = 858.49 + 470.89 + 13.69 + 139.24 + 246.49 = 1,728.80. Divide by (N - 1) = 4 → 432.20 → Est. σ_A = √432.20 = 20.79% ≈ 20.8%.',
              formulaLatex:
                '\\text{Est. }\\sigma_A = \\sqrt{\\frac{\\sum (r_{A,t} - 11.30)^2}{5 - 1}} = \\sqrt{\\frac{1,728.80}{4}} = 20.79\\% \\approx 20.8\\%',
              result: '20.8%',
            },
            {
              label: 'c. Portfolio AB Historical Est. σ_p (N − 1 = 4)',
              detail:
                'Portfolio deviations from 11.30% are [-27.55, +16.10, +11.45, -15.35, +15.35]. Sum of squares = 759.0025 + 259.2100 + 131.1025 + 235.6225 + 235.6225 = 1,620.56. Divide by (N - 1) = 4 → 405.14 → Est. σ_p = √405.14 = 20.13% ≈ 20.1%.',
              formulaLatex:
                '\\text{Est. }\\sigma_p = \\sqrt{\\frac{\\sum (r_{p,t} - 11.30)^2}{5 - 1}} = \\sqrt{\\frac{1,620.56}{4}} = 20.13\\% \\approx 20.1\\%',
              result: '20.1%',
            },
            {
              label: 'd. Portfolio Coefficient of Variation CV_p',
              detail:
                'Divide portfolio standard deviation by portfolio average return: CV_p = 20.13% / 11.30% = 1.78 (down from 1.84 for standalone Stock A or B, confirming diversification benefit).',
              formulaLatex: 'CV_p = \\frac{\\text{Est. }\\sigma_p}{\\bar{r}_p} = \\frac{20.13\\%}{11.30\\%} = 1.78',
              result: '1.78',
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
        {
          symbol: 'r̂_p',
          fullForm: 'Portfolio Expected Return',
          meaning: 'Weighted average of the expected returns of all assets held in the portfolio (extends Topic 01’s single-stock r̂ to N assets).',
          formula: 'r̂_p = Σ w_i · r̂_i',
        },
        {
          symbol: 'r̂_i',
          fullForm: 'Expected Return of Asset i',
          meaning: 'Standalone expected return of individual stock i inside the portfolio.',
        },
        {
          symbol: 'w_i (w_1, w_2)',
          fullForm: 'Portfolio Weight of Asset i',
          meaning: 'Fraction of total portfolio dollars invested in stock i (weights across all assets sum to 1.00, e.g., 0.50 and 0.50).',
        },
        {
          symbol: 'N',
          fullForm: 'Number of Assets in Portfolio',
          meaning: 'Total number of different stocks combined in the portfolio (around N = 40–50 stocks removes diversifiable risk).',
        },
        {
          symbol: 'σ_p',
          fullForm: 'Portfolio Standard Deviation',
          meaning: 'Total volatility of the combined portfolio. Unlike r̂_p, σ_p is NOT a simple weighted average — it drops below w_1σ_1 + w_2σ_2 whenever ρ_12 < +1.0.',
          formula: 'σ_p = √[w_1²σ_1² + w_2²σ_2² + 2w_1w_2ρ_12σ_1σ_2]',
        },
        {
          symbol: 'σ_1, σ_2',
          fullForm: 'Standalone Standard Deviations of Stocks 1 & 2',
          meaning: 'Individual standalone volatilities (from Topics 01–02) of the two stocks before combining them.',
        },
        {
          symbol: 'ρ_12 (rho)',
          fullForm: 'Correlation Coefficient Between Assets 1 & 2',
          meaning: 'Greek letter rho (ρ), ranging from −1.0 to +1.0, measuring how tightly two stocks move together (+1.0 = no diversification; −1.0 = maximum risk cancellation).',
        },
        {
          symbol: 'σ_M',
          fullForm: 'Market Risk Floor (Non-Diversifiable SD)',
          meaning: 'Residual macroeconomic volatility (~20%) that cannot be diversified away even by holding 40–50 random stocks.',
        },
      ],
      deepExplanation: [
        'Trace 15e Chapter 8 ST-2 carefully: Stock A and Stock B over 2013–2017 have Est. σ_A = 25.84% and Est. σ_B = 23.15%. Combining them 50/50 cuts portfolio SD to 22.96%—only a small drop because their correlation ρ = +0.76 is strongly positive.',
        'If instead you added ~40+ randomly selected stocks to that portfolio, σ_p would drop smoothly toward ~20% (not 0%, and not staying flat!). Only ρ = -1.0 (perfect negative correlation) or zero correlation across infinite assets can drive σ_p to 0%.',
      ],
      walkthrough: {
        title: 'Realized Rates of Return (Ch 8 ST-2)',
        sourceRef: 'Brigham & Houston 15e · Chapter 8 ST-2 (App. A Verified)',
        scenario:
          'ST-2 REALIZED RATES OF RETURN: Stocks A and B have the following historical returns: 2013 (-24.25%, 5.50%), 2014 (18.50%, 26.73%), 2015 (38.67%, 48.25%), 2016 (14.33%, -4.50%), 2017 (39.13%, 43.86%).\na. Calculate the average rate of return for each stock during the period 2013 through 2017. Assume that someone held a portfolio consisting of 50% of Stock A and 50% of Stock B. What would the realized rate of return on the portfolio have been in each year from 2013 through 2017? What would the average return on the portfolio have been during that period?\nb. Calculate the standard deviation of returns for each stock and for the portfolio. Use Equation 8.2a.\nc. Assume the risk-free rate during this time was 3.5%. What are the Sharpe ratios for Stocks A and B and the portfolio over this time period using their average returns?\nd. Looking at the annual returns on the two stocks, would you guess that the correlation coefficient between the two stocks is closer to +0.8 or to -0.8?\ne. If more randomly selected stocks had been included in the portfolio, what would have happened to σ_p?',
        steps: [
          {
            label: 'Step 1 (Part a): Stock A, Stock B & Annual 50/50 Portfolio Means',
            detail:
              'Stock A sum = 86.38% → r̄_A = 17.28%. Stock B sum = 119.84% → r̄_B = 23.97%. Annual 50/50 portfolio returns = [-9.38%, 22.62%, 43.46%, 4.92%, 41.50%] (sum = 103.11%) → r̄_AB = 103.11% / 5 = 20.62%.',
            formulaLatex:
              '\\bar{r}_A = 17.28\\%, \\quad \\bar{r}_B = 23.97\\%, \\quad \\bar{r}_{AB} = \\frac{103.11\\%}{5} = 20.62\\%',
            result: '20.62%',
          },
          {
            label: 'Step 2 (Part b): Historical Sample Standard Deviations (N − 1 = 4)',
            detail:
              'Using Eq. 8.2a (denominator 5 - 1 = 4): Est. σ_A = √(2,669.89 / 4) = 25.84%; Est. σ_B = √(2,144.43 / 4) = 23.15%; Est. σ_AB = √(2,107.76 / 4) = 22.96%.',
            formulaLatex:
              '\\text{Est. }\\sigma_A = 25.84\\%, \\quad \\text{Est. }\\sigma_B = 23.15\\%, \\quad \\text{Est. }\\sigma_{AB} = 22.96\\%',
            result: '22.96%',
          },
          {
            label: 'Step 3 (Part c): Sharpe Ratios (r_RF = 3.5%)',
            detail:
              'Sharpe_A = (17.28 - 3.5)/25.84 = 0.533; Sharpe_B = (23.97 - 3.5)/23.15 = 0.884; Sharpe_AB = (20.62 - 3.5)/22.96 = 17.12 / 22.96 = 0.7456.',
            formulaLatex:
              '\\text{Sharpe}_A = 0.533, \\quad \\text{Sharpe}_B = 0.884, \\quad \\text{Sharpe}_{AB} = \\frac{20.62\\% - 3.5\\%}{22.96\\%} = 0.7456',
            result: '0.7456',
          },
          {
            label: 'Step 4 (Part d): Implied Correlation Estimate',
            detail:
              'Because σ_AB = 22.96% drops only slightly below the individual SDs (average 24.50%), the two stocks move strongly together—indicating positive correlation closer to +0.8 (exact sample ρ = +0.76).',
            formulaLatex: '\\sigma_{AB} = 22.96\\% \\lesssim 24.50\\% \\implies \\rho_{AB} \\approx +0.8 \\;(+0.76\\text{ exact})',
            result: 'ρ ≈ +0.8 (+0.76 exact)',
          },
          {
            label: 'Step 5 (Part e): Effect of Adding More Randomly Selected Stocks',
            detail:
              'Adding more randomly selected stocks diversifies away company-specific risk, pushing σ_p downward toward the non-diversifiable market risk floor (~20%).',
            formulaLatex: 'N \\uparrow \\;\\implies\\; \\sigma_p \\downarrow \\text{ toward market risk floor } (\\approx 20\\%)',
            result: 'σ_p declines toward ~20%',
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
            'Portfolio P invests 50% in Stock A (σ_A = 25%, r̂_A = 10%) and 50% in Stock B (σ_B = 35%, r̂_B = 14%), with correlation ρ_12 = +0.40 (15e Sec. 8-3 Quick Question). Which statement about Portfolio P is strictly true?',
          options: [
            'r̂_p equals exactly 12.0%, while σ_p is strictly LESS than 30.0% because ρ_12 < +1.0 diversifies risk',
            'Both r̂_p = 12.0% and σ_p = 30.0% equal simple 50/50 weighted averages',
            'σ_p is greater than 30.0% whenever correlation is positive (+0.40)',
            'Diversification eliminates all portfolio risk down to 0% whenever ρ_12 < +1.0',
          ],
          correctIndex: 0,
          explanation:
            'Portfolio expected return is linear: r̂_p = 0.5(10%) + 0.5(14%) = 12.0%. Because ρ_12 = +0.40 < +1.0, imperfect co-movement cuts portfolio standard deviation σ_p strictly below the 30.0% weighted average (exact σ_p = 25.25%).',
        },
        numerical: {
          id: 'rr_c3_num',
          title: 'Sec. 8-3 Quick Q · Two-Asset Portfolio Return (r̂_p), σ_p & Correlation Extremes',
          sourceRef: '15e Sec. 8-3A & 8-3B (Two-Asset Diversification)',
          difficulty: 'Exam Level',
          marks: 7,
          prompt:
            'Portfolio P invests 50% (w_1 = 0.50) in Stock A (r̂_1 = 10%, σ_1 = 25%) and 50% (w_2 = 0.50) in Stock B (r̂_2 = 14%, σ_2 = 35%).\n\na. Calculate the portfolio expected return r̂_p (%).\nb. If the correlation coefficient between Stock A and Stock B is ρ_12 = +0.40, calculate the exact portfolio standard deviation σ_p (%).\nc. What would σ_p (%) be if the two stocks had perfect positive correlation (ρ_12 = +1.0)?\nd. What would σ_p (%) be if the two stocks had perfect negative correlation (ρ_12 = −1.0)?',
          parts: [
            { id: 'rp', label: 'a. Portfolio expected return r̂_p (%)', unit: '%', expected: 12.0, tolerance: 0.05, decimals: 2 },
            { id: 'sigp', label: 'b. Portfolio σ_p at ρ = +0.40 (%)', unit: '%', expected: 25.25, tolerance: 0.1, decimals: 2 },
            { id: 'sigpos', label: 'c. Portfolio σ_p at ρ = +1.0 (%)', unit: '%', expected: 30.0, tolerance: 0.05, decimals: 2 },
            { id: 'signeg', label: 'd. Portfolio σ_p at ρ = −1.0 (%)', unit: '%', expected: 5.0, tolerance: 0.05, decimals: 2 },
          ],
          hints: [
            'Part a: r̂_p = 0.50(10%) + 0.50(14%). Part b: Var_p = 0.25(625) + 0.25(1,225) + 2(0.5)(0.5)(0.40)(25)(35) = 637.50 → √637.50.',
            'At ρ = +1.0, σ_p = w_1σ_1 + w_2σ_2 (no diversification); at ρ = −1.0, σ_p = |w_1σ_1 − w_2σ_2|.',
          ],
          solutionSteps: [
            {
              label: 'a. Portfolio Expected Return r̂_p',
              detail:
                'Take the weighted average of the two stocks’ expected returns: r̂_p = 0.50(10.0%) + 0.50(14.0%) = 5.0% + 7.0% = 12.00%.',
              formulaLatex:
                '\\hat{r}_p = w_1\\hat{r}_1 + w_2\\hat{r}_2 = 0.50(10\\%) + 0.50(14\\%) = 12.00\\%',
              result: '12.00%',
            },
            {
              label: 'b. Portfolio Standard Deviation σ_p at ρ_12 = +0.40',
              detail:
                'Plug w_1 = 0.50, w_2 = 0.50, σ_1 = 25%, σ_2 = 35%, ρ_12 = +0.40 into the two-asset variance equation: Var_p = (0.5)²(25)² + (0.5)²(35)² + 2(0.5)(0.5)(0.40)(25)(35) = 156.25 + 306.25 + 175.00 = 637.50 (%²) → σ_p = √637.50 = 25.25% (below 30%!).',
              formulaLatex:
                '\\sigma_p = \\sqrt{(0.5)^2(25)^2 + (0.5)^2(35)^2 + 2(0.5)(0.5)(0.4)(25)(35)} = \\sqrt{637.50} = 25.25\\%',
              result: '25.25%',
            },
            {
              label: 'c. Portfolio Standard Deviation σ_p at ρ_12 = +1.0 (No Diversification)',
              detail:
                'At ρ_12 = +1.0, Var_p = 156.25 + 306.25 + 2(0.5)(0.5)(1.0)(25)(35) = 900.00 (%²) → σ_p = √900 = 30.00% = 0.50(25%) + 0.50(35%), giving zero diversification benefit.',
              formulaLatex:
                '\\sigma_p(\\rho=+1) = w_1\\sigma_1 + w_2\\sigma_2 = 0.50(25\\%) + 0.50(35\\%) = 30.00\\%',
              result: '30.00%',
            },
            {
              label: 'd. Portfolio Standard Deviation σ_p at ρ_12 = −1.0 (Maximum Diversification)',
              detail:
                'At ρ_12 = −1.0, the cross-term subtracts: Var_p = 156.25 + 306.25 − 437.50 = 25.00 (%²) → σ_p = √25 = 5.00% = |0.50(25%) − 0.50(35%)|.',
              formulaLatex:
                '\\sigma_p(\\rho=-1) = |w_1\\sigma_1 - w_2\\sigma_2| = |12.5\\% - 17.5\\%| = 5.00\\%',
              result: '5.00%',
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
        {
          symbol: 'b_i',
          fullForm: 'Beta Coefficient of Stock i',
          meaning: 'Measures systematic market risk — how strongly Stock i moves when the overall market moves (b = 1.0 = average stock; b > 1 = aggressive; b < 1 = defensive; b < 0 = countercyclical hedge).',
          formula: 'b_i = (σ_i / σ_M) · ρ_{i,M}',
        },
        {
          symbol: 'σ_i, σ_M',
          fullForm: 'Stock i & Market Standard Deviations',
          meaning: 'Standalone volatility of Stock i (σ_i) and volatility of the broad market portfolio (σ_M).',
        },
        {
          symbol: 'ρ_{i,M} (rho)',
          fullForm: 'Correlation of Stock i With the Market',
          meaning: 'Greek letter rho: measures how closely Stock i moves in tandem with the overall market index M.',
        },
        {
          symbol: 'r_{i,t}, r̄_i, r_{M,t}, r̄_M',
          fullForm: 'Stock & Market Period Returns and Means',
          meaning: 'Year-t realized returns and N-year arithmetic average returns for Stock i and Market M used to compute regression slope b_i.',
        },
        {
          symbol: 'b_p',
          fullForm: 'Portfolio Beta',
          meaning: 'Systematic market risk of an entire portfolio. Unlike σ_p, portfolio beta IS an exact dollar-weighted average of individual stock betas.',
          formula: 'b_p = Σ w_i · b_i',
        },
        {
          symbol: 'w_i',
          fullForm: 'Portfolio Dollar Weight',
          meaning: 'Dollars invested in stock i divided by total portfolio dollars (when adding new cash, divide by $old + $new).',
        },
        {
          symbol: 'N',
          fullForm: 'Number of Stocks or Return Periods',
          meaning: 'Count of equal-weighted stocks in a swap shortcut (1/N weight each) or count of historical years in regression.',
        },
      ],
      deepExplanation: [
        'For equal-weighted portfolio rebalancing (like 15e Problem 8-14: 20 stocks × $7,500 each, b_p = 1.25; sell one b = 1.00 stock and buy b = 0.80 stock), each stock has weight 1/20 = 5%. Change in beta = (0.80 - 1.00)/20 = -0.01 → new b_p = 1.24!',
        'When adding NEW money to an existing portfolio (like 15e Problem 8-16 or 8-17): suppose a $20M portfolio (b = 1.7) receives $5M more cash (new total = $25M, so old money is 80% weight and new money is 20% weight). Simply solve b_new_total = 0.80(1.7) + 0.20(b_added) to hit your target required return!',
      ],
      walkthrough: {
        title: 'Beta and the Required Rate of Return (Ch 8 ST-3)',
        sourceRef: 'Brigham & Houston 15e · Chapter 8 ST-3 (App. A Verified)',
        scenario:
          'ST-3 BETA AND THE REQUIRED RATE OF RETURN: ECRI Corporation is a holding company with four main subsidiaries. The percentage of its capital invested in each of the subsidiaries (and their respective betas) are: Electric utility 60% (0.70), Cable company 25% (0.90), Real estate development 10% (1.30), International/special projects 5% (1.50).\na. What is the holding company’s beta?\nb. If the risk-free rate is 4% and the market risk premium is 5%, what is the holding company’s required rate of return?\nc. ECRI is considering a change in its strategic focus; it will reduce its reliance on the electric utility subsidiary, so the percentage of its capital in this subsidiary will be reduced to 50%. At the same time, it will increase its reliance on the international/special projects division, so the percentage of its capital in that subsidiary will rise to 15%. What will the company’s required rate of return be after these changes?',
        steps: [
          {
            label: 'Step 1 (Part a): Initial Holding Company Beta b_old',
            detail:
              'Multiply each subsidiary’s capital weight by its beta and sum: b_old = 0.60(0.70) + 0.25(0.90) + 0.10(1.30) + 0.05(1.50) = 0.420 + 0.225 + 0.130 + 0.075 = 0.85.',
            formulaLatex:
              'b_{\\text{old}} = 0.60(0.70) + 0.25(0.90) + 0.10(1.30) + 0.05(1.50) = 0.85',
            result: '0.85',
          },
          {
            label: 'Step 2 (Part b): Initial CAPM Required Return',
            detail:
              'Apply CAPM using r_RF = 4% and RP_M = 5%: r_old = 4.0% + (5.0%)(0.85) = 4.0% + 4.25% = 8.25%.',
            formulaLatex: 'r_{\\text{old}} = r_{RF} + (RP_M)b_{\\text{old}} = 4.0\\% + 5.0\\%(0.85) = 8.25\\%',
            result: '8.25%',
          },
          {
            label: 'Step 3 (Part c): Revised Beta & Required Return After Reallocation',
            detail:
              'Recompute with 50% utility (0.70) and 15% international (1.50): b_new = 0.50(0.70) + 0.25(0.90) + 0.10(1.30) + 0.15(1.50) = 0.350 + 0.225 + 0.130 + 0.225 = 0.93 (shortcut: 0.85 + 0.10(1.50 - 0.70) = 0.93). Then r_new = 4.0% + 5.0%(0.93) = 4.0% + 4.65% = 8.65%.',
            formulaLatex:
              'b_{\\text{new}} = 0.93 \\implies r_{\\text{new}} = 4.0\\% + 5.0\\%(0.93) = 8.65\\%',
            result: '8.65%',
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
            '8-8 BETA COEFFICIENT: Given the following information, determine the beta coefficient for Stock L that is consistent with equilibrium: r̂_L = 10.5%; r_RF = 3.5%; r_M = 9.5%.\n\n8-14 PORTFOLIO BETA: Suppose you held a diversified portfolio consisting of a $7,500 investment in each of 20 different common stocks. The portfolio’s beta is 1.25. Now suppose you decided to sell one of the stocks in your portfolio with a beta of 1.0 for $7,500 and use the proceeds to buy another stock with a beta of 0.80. What would your portfolio’s new beta be?\n\n8-17 PORTFOLIO BETA: A mutual fund manager has a $20 million portfolio with a beta of 1.7. The risk-free rate is 4.5%, and the market risk premium is 7%. The manager expects to receive an additional $5 million, which she plans to invest in a number of stocks. After investing the additional funds, she wants the fund’s required return to be 15%. What should be the average beta of the new stocks added to the portfolio?',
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
              label: 'A. Stock L Equilibrium Beta (Prob 8-8)',
              detail:
                'Solve SML for beta using r̂_L = 10.5%, r_RF = 3.5%, r_M = 9.5% (so RP_M = 9.5% - 3.5% = 6.0%): b_L = (10.5% - 3.5%) / (9.5% - 3.5%) = 7.0% / 6.0% = 1.1667.',
              formulaLatex:
                'b_L = \\frac{\\hat{r}_L - r_{RF}}{r_M - r_{RF}} = \\frac{10.5\\% - 3.5\\%}{9.5\\% - 3.5\\%} = \\frac{7.0\\%}{6.0\\%} = 1.1667',
              result: '1.1667',
            },
            {
              label: 'B. New 20-Stock Equal-Weight Portfolio Beta (Prob 8-14)',
              detail:
                'Each of the 20 stocks holds weight 1/20 = 0.05 ($7,500 / $150,000). Replacing b_sold = 1.00 with b_bought = 0.80 changes portfolio beta by (0.80 - 1.00)/20 = -0.20 / 20 = -0.01: b_new = 1.25 - 0.01 = 1.24.',
              formulaLatex:
                'b_{\\text{new}} = b_{\\text{old}} + \\frac{b_{\\text{bought}} - b_{\\text{sold}}}{N} = 1.25 + \\frac{0.80 - 1.00}{20} = 1.24',
              result: '1.24',
            },
            {
              label: 'C. Required Beta of New $5M Stocks (Prob 8-17)',
              detail:
                'First find target portfolio beta for r_target = 15% (r_RF = 4.5%, RP_M = 7%): b_target = (15.0% - 4.5%) / 7.0% = 1.50. With $20M old + $5M new = $25M total (weights 20/25 = 0.80 and 5/25 = 0.20): 1.50 = 0.80(1.70) + 0.20(b_new) = 1.36 + 0.20 b_new → b_new = (1.50 - 1.36) / 0.20 = 0.14 / 0.20 = 0.70.',
              formulaLatex:
                'b_{\\text{target}} = \\frac{15.0 - 4.5}{7.0} = 1.50 \\implies b_{\\text{new}} = \\frac{1.50 - 0.80(1.70)}{0.20} = 0.70',
              result: '0.70',
            },
          ],
        },
      },
    },
    {
      id: 'rr-c5',
      number: '05',
      title: 'Capital Asset Pricing Model (CAPM), SML Shifts, Alpha & Sec. 8-5 Concerns (Sec. 8-4 & 8-5)',
      subtitle: 'Separating r_M from RP_M, inflation vs. risk-aversion shifts, positive alpha, and empirical tests.',
      intuition: [
        'The Security Market Line (SML, Eq. 8.7) maps systematic risk (b_i) onto minimum required return (r_i = r_RF + (r_M - r_RF)b_i). Any stock whose expected/realized return sits ABOVE the SML earns Positive Alpha (undervalued / outperforming); any stock below the SML earns Negative Alpha.',
        'Watch the two SML movements cleanly: (1) If expected inflation rises by +2%, BOTH r_RF and r_M rise by +2%, leaving RP_M unchanged — the entire SML shifts upward in PARALLEL! (2) If investors become more risk-averse (inflation unchanged), RP_M widens from 5% to 7.5% — the SML ROTATES counterclockwise, hurting high-beta stocks far more than low-beta stocks.',
        'Know the empirical reality too (15e Sec. 8-5): Fama & French found no historical relationship between stocks’ returns and their market betas—instead, firm size (small firms) and market/book ratios (low market/book firms) earned higher returns. Researchers developed multivariable models as an alternative, yet the basic single-factor CAPM remains the most widely used method in practice.',
      ],
      formulaLatex: 'r_i = r_{RF} + (r_M - r_{RF})b_i = r_{RF} + (RP_M)b_i \\qquad \\Delta r_i = \\Delta IP + b_i(\\Delta RP_M) \\qquad \\alpha_i = \\hat{r}_i - r_i',
      formulaNote: 'Brigham & Houston 15e Eq. 8.6, 8.7 & Section 8-4 / 8-5',
      symbolLegend: [
        {
          symbol: 'CAPM',
          fullForm: 'Capital Asset Pricing Model',
          meaning: 'Equilibrium pricing equation linking systematic risk (b_i) to minimum required return r_i — diversifiable risk earns zero premium.',
          formula: 'r_i = r_RF + (RP_M) · b_i',
        },
        {
          symbol: 'SML',
          fullForm: 'Security Market Line',
          meaning: 'Straight-line graph of CAPM plotting Required Return (y-axis) vs. Beta (x-axis), with y-intercept r_RF and slope RP_M.',
        },
        {
          symbol: 'r_i',
          fullForm: 'CAPM Required Rate of Return',
          meaning: 'Minimum return investors require to hold Stock i given its beta b_i (compare against expected return r̂_i to judge under/overvaluation).',
        },
        {
          symbol: 'r_RF',
          fullForm: 'Nominal Risk-Free Rate',
          meaning: 'Treasury yield forming the SML y-intercept, equal to the real risk-free rate r* plus the expected inflation premium IP.',
          formula: 'r_RF = r* + IP',
        },
        {
          symbol: 'r_M',
          fullForm: 'Expected Return on the Market',
          meaning: 'Total required return on the broad market portfolio (b = 1.0). Subtract r_RF to get RP_M.',
        },
        {
          symbol: 'RP_M',
          fullForm: 'Market Risk Premium',
          meaning: 'Extra return above r_RF demanded for holding an average-risk stock (b = 1.0). If RP_M is already given, do NOT subtract r_RF again!',
          formula: 'RP_M = r_M − r_RF',
        },
        {
          symbol: 'ΔIP & ΔRP_M',
          fullForm: 'Inflation Change vs. Risk-Aversion Change',
          meaning: 'Greek delta (Δ = change in): ΔIP shifts the entire SML up/down in parallel; ΔRP_M rotates the SML slope around r_RF (hitting high-beta stocks harder).',
          formula: 'Δr_i = ΔIP + b_i(ΔRP_M)',
        },
        {
          symbol: 'α_i (Alpha)',
          fullForm: 'Abnormal Return (Alpha)',
          meaning: 'Greek letter alpha: expected/realized return minus CAPM required return (r̂_i − r_i). Positive α plots above the SML (undervalued).',
          formula: 'α_i = r̂_i − r_i',
        },
        {
          symbol: 'M/B (Sec. 8-5)',
          fullForm: 'Market-to-Book Ratio (Fama & French Finding)',
          meaning: 'Fama & French (Sec. 8-5) found small firms and firms with low market/book ratios earned higher historical returns, with no historical relationship to market beta.',
        },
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
            label: 'Step 1: Base SML1 Required Return (Keller b = 1.20)',
            detail:
              'With r_RF = 3.0% and r_M = 8.0%, RP_M = 8.0% - 3.0% = 5.0%. Base r_Keller = 3.0% + (5.0%)(1.20) = 3.0% + 6.0% = 9.0%.',
            formulaLatex: 'r_{\\text{base}} = 3.0\\% + (8.0\\% - 3.0\\%)(1.20) = 9.0\\%',
            result: '9.0%',
          },
          {
            label: 'Step 2: Parallel Upward Shift From +2% Expected Inflation',
            detail:
              'A +2% jump in expected inflation adds +2% to both r_RF (3% → 5%) and r_M (8% → 10%), leaving RP_M = 5.0% unchanged: r_new = 5.0% + (5.0%)(1.20) = 11.0% (+2.0% everywhere).',
            formulaLatex: 'r_{\\text{new}} = 5.0\\% + (5.0\\%)(1.20) = 11.0\\% \\quad (\\Delta r = +2.0\\%)',
            result: '11.0%',
          },
          {
            label: 'Step 3: SML Slope Rotation From Risk Aversion (RP_M: 5.0% → 7.5%)',
            detail:
              'Higher risk aversion steepens SML around r_RF = 3.0%: Stock L (b = 0.5) rises from 3% + 5%(0.5) = 5.50% to 3% + 7.5%(0.5) = 6.75% (+1.25%), whereas a high-beta stock (b = 1.5) jumps from 10.50% to 3% + 7.5%(1.5) = 14.25% (+3.75%).',
            formulaLatex:
              '\\Delta r_{b=0.5} = 0.5(2.5\\%) = +1.25\\%, \\qquad \\Delta r_{b=1.5} = 1.5(2.5\\%) = +3.75\\%',
            result: 'b=0.5: 6.75% | b=1.5: 14.25%',
          },
          {
            label: 'Step 4: Company-Specific Beta Jump (Keller b: 1.20 → 2.00)',
            detail:
              'Holding SML1 fixed (r_RF = 3.0%, RP_M = 5.0%), raising Keller’s beta from 1.20 to 2.00 increases required return to 3.0% + (5.0%)(2.00) = 13.0%.',
            formulaLatex: 'r_{\\text{Keller}}(b=2.0) = 3.0\\% + (5.0\\%)(2.00) = 13.0\\%',
            result: '13.0%',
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
            '8-12 REQUIRED RATE OF RETURN: Suppose r_RF = 4%, r_M = 10%, and b_i = 1.4.\na. What is r_i, the required rate of return on Stock i?\nb. Now suppose that r_RF (1) increases to 5% or (2) decreases to 3%. The slope of the SML remains constant. How would this affect r_M and r_i?\nc. Now assume that r_RF remains at 4%, but r_M (1) increases to 12% or (2) falls to 9%. The slope of the SML does not remain constant. How would these changes affect r_i?',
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
              label: 'a. Initial Required Return r_i (Prob 8-12a)',
              detail:
                'Compute RP_M = r_M - r_RF = 10.0% - 4.0% = 6.0%. Apply CAPM with b_i = 1.4: r_i = 4.0% + 1.4(6.0%) = 4.0% + 8.40% = 12.40%.',
              formulaLatex:
                'r_i = r_{RF} + (r_M - r_{RF})b_i = 4.0\\% + (10.0\\% - 4.0\\%)(1.4) = 12.40\\%',
              result: '12.40%',
            },
            {
              label: 'b. Parallel SML Shift After r_RF → 5.0% (Prob 8-12b)',
              detail:
                'Constant SML slope means RP_M stays 6.0% (so r_M rises by +1.0% to 11.0%). Thus r_i shifts up by the same +1.0%: r_i,new = 5.0% + 1.4(6.0%) = 5.0% + 8.40% = 13.40%. (If r_RF fell to 3.0%, r_M = 9.0% and r_i = 11.40%.)',
              formulaLatex:
                'r_{i,\\text{new}} = 5.0\\% + (6.0\\%)(1.4) = 13.40\\%',
              result: '13.40%',
            },
            {
              label: 'c. Slope Rotation After r_M → 12.0% at Fixed r_RF = 4.0% (Prob 8-12c)',
              detail:
                'With r_RF fixed at 4.0% and r_M rising to 12.0%, the market risk premium widens to RP_M = 12.0% - 4.0% = 8.0%. Thus r_i,new = 4.0% + 1.4(8.0%) = 4.0% + 11.20% = 15.20%. (If r_M fell to 9.0%, RP_M = 5.0% and r_i = 11.00%.)',
              formulaLatex:
                'r_{i,\\text{new}} = 4.0\\% + (12.0\\% - 4.0\\%)(1.4) = 4.0\\% + 8.0\\%(1.4) = 15.20\\%',
              result: '15.20%',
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
          label: 'Step 1: Verify Collections’ Expected Return (1.15% ≈ 1.2%) vs. T-Bills (3.0%)',
          detail:
            'From the 5-state distribution in Case 8-23: E[r_Coll] = 0.1(24.5%) + 0.2(10.5%) + 0.4(-1.0%) + 0.2(-5.0%) + 0.1(-20.0%) = 2.45 + 2.10 - 0.40 - 1.00 - 2.00 = 1.15% (rounded 1.2% in summary), while T-bills pay 3.0%.',
          formulaLatex: 'E[r_{\\text{Coll}}] = 1.15\\% \\approx 1.2\\% < r_{RF} = 3.0\\%',
          result: '1.15% (≈ 1.2%)',
        },
        {
          label: 'Step 2: Compute Collections’ CAPM Required Return (b = -0.50)',
          detail:
            'With r_RF = 3.0% and Market E[r_M] = 8.0% (RP_M = 8.0% - 3.0% = 5.0%), plug b_Coll = -0.50 into the SML: r_Coll = 3.0% + (-0.50)(5.0%) = 3.0% - 2.50% = +0.50%.',
          formulaLatex: 'r_{\\text{Coll}} = 3.0\\% + (5.0\\%)(-0.50) = 0.50\\%',
          result: '0.50%',
        },
        {
          label: 'Step 3: Check Alpha & Recession-Insurance Value',
          detail:
            'Because expected return (1.15% ≈ 1.2%) exceeds required return (0.50%), Collections earns positive alpha and plots ABOVE the SML. Its negative beta means it surges (+24.5%) in recessions when High Tech crashes (-29.5%), cutting total portfolio volatility!',
          formulaLatex: '\\alpha_{\\text{Coll}} = 1.15\\% - 0.50\\% = +0.65\\% > 0',
          result: 'Hold Collections (positive alpha & hedge)',
        },
      ],
      finalAnswer: 'Collections adds valuable recession insurance (lowering total portfolio risk)!',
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
        '8-7 PORTFOLIO REQUIRED RETURN: Suppose you are the money manager of a $4.82 million investment fund. The fund consists of four stocks with the following investments and betas:\n\n• Stock A: $460,000, Beta 1.50\n• Stock B: $500,000, Beta (0.50)\n• Stock C: $1,260,000, Beta 1.25\n• Stock D: $2,600,000, Beta 0.75\n\nIf the market’s required rate of return is 8% and the risk-free rate is 4%, what is the fund’s required rate of return?',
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
          label: 'a. Fund Portfolio Beta b_p',
          detail:
            'Compute total capital = $460k + $500k + $1,260k + $2,600k = $4,820k. Weight each beta (note Stock B is -0.50): b_p = (460×1.50 + 500×(-0.50) + 1,260×1.25 + 2,600×0.75) / 4,820 = (690 - 250 + 1,575 + 1,950) / 4,820 = 3,965 / 4,820 = 0.8226.',
          formulaLatex:
            'b_p = \\sum w_i b_i = \\frac{460(1.50) + 500(-0.50) + 1,260(1.25) + 2,600(0.75)}{4,820} = \\frac{3,965}{4,820} = 0.8226',
          result: '0.8226',
        },
        {
          label: 'b. Fund CAPM Required Return r_p',
          detail:
            'First find RP_M = r_M - r_RF = 8.0% - 4.0% = 4.0%. Plug b_p = 0.8226 into CAPM: r_p = 4.0% + 0.8226(4.0%) = 4.0% + 3.2905% = 7.29%.',
          formulaLatex:
            'r_p = r_{RF} + (r_M - r_{RF})b_p = 4.0\\% + (8.0\\% - 4.0\\%)(0.8226) = 7.29\\%',
          result: '7.29%',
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
        '8-22 EVALUATING RISK AND RETURN (Bartman Industries & Selected Numericals): Bartman Industries’s and Reynolds Inc.’s stock prices and dividends, along with the Winslow 5000 Index, are shown here for the period 2012–2017. The Winslow 5000 data are adjusted to include dividends.\n\na. Use the data to calculate annual rates of return for Bartman, Reynolds, and the Winslow 5000 Index. Then calculate each entity’s average return over the 5-year period.\nb. Calculate the standard deviations of the returns for Bartman, Reynolds, and the Winslow 5000. (Hint: Use the sample standard deviation formula, Equation 8.2a in this chapter, which corresponds to the STDEV function in Excel.)\nd. Assume the risk-free rate during this time was 3%. Calculate the Sharpe ratios for Bartman, Reynolds, and the Index over this period using their average returns.\nf. Estimate Bartman’s and Reynolds’s betas by running regressions of their returns against the index’s returns.\ng. Assume that the risk-free rate on long-term Treasury bonds is 4.5%. Assume also that the average annual return on the Winslow 5000 is not a good estimate of the market’s required return—it is too high. So use 10% as the expected return on the market. Use the SML equation to calculate the two companies’ required returns. (Report Bartman’s values below.)',
      givenTable: {
        headers: ['Year', 'Bartman Price', 'Bartman Div', 'Reynolds Price', 'Reynolds Div', 'Winslow 5000 (Incl. Div)'],
        rows: [
          ['2017', '$17.25', '$1.15', '$48.75', '$3.00', '$11,663.98'],
          ['2016', '$14.75', '$1.06', '$52.30', '$2.90', '$8,785.70'],
          ['2015', '$16.50', '$1.00', '$48.75', '$2.75', '$8,679.98'],
          ['2014', '$10.75', '$0.95', '$57.25', '$2.50', '$6,434.03'],
          ['2013', '$11.37', '$0.90', '$60.00', '$2.25', '$5,602.28'],
          ['2012', '$7.62', '$0.85', '$55.75', '$2.00', '$4,705.97'],
        ],
      },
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
          label: 'a. Bartman 5-Year Average Annual Return',
          detail:
            'Using r_t = (P_t - P_{t-1} + D_t)/P_{t-1}: 2013 = (11.37 - 7.62 + 0.90)/7.62 = 61.02%; 2014 = (10.75 - 11.37 + 0.95)/11.37 = 2.90%; 2015 = (16.50 - 10.75 + 1.00)/10.75 = 62.79%; 2016 = (14.75 - 16.50 + 1.06)/16.50 = -4.18%; 2017 = (17.25 - 14.75 + 1.15)/14.75 = 24.75%. Sum = 147.28% → average r̄ = 147.28% / 5 = 29.46%.',
          formulaLatex:
            '\\bar{r}_{\\text{Bartman}} = \\frac{61.02 + 2.90 + 62.79 - 4.18 + 24.75}{5} = 29.46\\%',
          result: '29.46%',
        },
        {
          label: 'b. Bartman Sample Standard Deviation Est. σ (N − 1 = 4)',
          detail:
            'Sum of squared deviations from 29.456% is 3,966.50 (%²). Divide by (N - 1) = 4 to get sample variance = 991.63 (%²) → Est. σ = √991.63 = 31.49%.',
          formulaLatex:
            '\\text{Est. }\\sigma = \\sqrt{\\frac{\\sum (r_t - 29.46)^2}{5 - 1}} = \\sqrt{\\frac{3,966.50}{4}} = 31.49\\%',
          result: '31.49%',
        },
        {
          label: 'c. Bartman Sharpe Ratio (r_RF = 3%)',
          detail:
            'Divide Bartman’s excess average return above r_RF = 3.0% by Est. σ = 31.49%: Sharpe = (29.46% - 3.00%) / 31.49% = 26.46% / 31.49% = 0.840.',
          formulaLatex:
            '\\text{Sharpe} = \\frac{\\bar{r} - r_{RF}}{\\text{Est. }\\sigma} = \\frac{29.46\\% - 3.00\\%}{31.49\\%} = 0.840',
          result: '0.840',
        },
        {
          label: 'd. Bartman Regression Beta vs. Winslow 5000',
          detail:
            'Winslow 5000 returns = [19.05%, 14.85%, 34.91%, 1.22%, 32.76%] (mean = 20.56%, sample variance Var_W = 190.94 (%²) = 0.01909). Sample covariance Cov(r_B, r_W) = 293.84 (%²) = 0.02938. Beta slope = 0.02938 / 0.01909 = 1.539.',
          formulaLatex:
            'b_{\\text{Bartman}} = \\frac{\\text{Cov}(r_B, r_W)}{\\text{Var}(r_W)} = \\frac{0.02938}{0.01909} = 1.539',
          result: '1.539',
        },
        {
          label: 'e. Bartman CAPM SML Required Return',
          detail:
            'Use long-term r_RF = 4.5% and r_M = 10.0% (so RP_M = 10.0% - 4.5% = 5.5%): r_Bartman = 4.5% + 1.539(5.5%) = 4.5% + 8.46% = 12.96%.',
          formulaLatex:
            'r_{\\text{Bartman}} = r_{RF} + (r_M - r_{RF})b_B = 4.5\\% + 1.539(10.0\\% - 4.5\\%) = 12.96\\%',
          result: '12.96%',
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
        '8-21 SECURITY MARKET LINE: You plan to invest in the Kish Hedge Fund, which has total capital of $500 million invested in five stocks:\n• Stock A: $160 million, Beta = 0.5\n• Stock B: $120 million, Beta = 1.2\n• Stock C: $80 million, Beta = 1.8\n• Stock D: $80 million, Beta = 1.0\n• Stock E: $60 million, Beta = 1.6\n\nKish’s beta coefficient can be found as a weighted average of its stocks’ betas. The risk-free rate is 6%, and you believe the following probability distribution for future market returns is realistic:\n• Prob 0.1: -28% | Prob 0.2: 0% | Prob 0.4: 12% | Prob 0.2: 30% | Prob 0.1: 50%\n\na. What is the equation for the security market line (SML)? (Hint: First, determine the expected market return.)\nb. Calculate Kish’s required rate of return.\nc. Suppose Rick Kish, the president, receives a proposal from a company seeking new capital. The amount needed to take a position in the stock is $50 million, it has an expected return of 15%, and its estimated beta is 1.5. Should Kish invest in the new company? At what expected rate of return should Kish be indifferent to purchasing the stock?',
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
          label: 'a. Expected Market Return r_M (and SML Equation)',
          detail:
            'Compute expected market return from the 5-state distribution: r_M = 0.1(-28%) + 0.2(0%) + 0.4(12%) + 0.2(30%) + 0.1(50%) = -2.8% + 0% + 4.8% + 6.0% + 5.0% = 13.00%. With r_RF = 6.0%, RP_M = 13.0% - 6.0% = 7.0% (SML: r_i = 6.0% + 7.0% b_i).',
          formulaLatex:
            'r_M = 0.1(-28\\%) + 0.2(0\\%) + 0.4(12\\%) + 0.2(30\\%) + 0.1(50\\%) = 13.00\\%',
          result: '13.00%',
        },
        {
          label: 'b. Kish Hedge Fund Portfolio Beta b_p',
          detail:
            'Weight each stock beta by its share of the $500M total: b_Kish = [160(0.5) + 120(1.2) + 80(1.8) + 80(1.0) + 60(1.6)] / 500 = (80 + 144 + 144 + 80 + 96) / 500 = 544 / 500 = 1.088.',
          formulaLatex:
            'b_{\\text{Kish}} = \\frac{160(0.5) + 120(1.2) + 80(1.8) + 80(1.0) + 60(1.6)}{500} = \\frac{544}{500} = 1.088',
          result: '1.088',
        },
        {
          label: 'c. Kish Hedge Fund Required Return',
          detail:
            'Plug b_Kish = 1.088, r_RF = 6.0%, and RP_M = 7.0% into the SML: r_Kish = 6.0% + 1.088(7.0%) = 6.0% + 7.616% = 13.616% ≈ 13.62%.',
          formulaLatex:
            'r_{\\text{Kish}} = 6.0\\% + (13.0\\% - 6.0\\%)(1.088) = 13.62\\%',
          result: '13.62%',
        },
        {
          label: 'd. New Stock Indifference Hurdle Return (b = 1.5)',
          detail:
            'For a proposed stock with beta = 1.5, CAPM requires r_hurdle = 6.0% + 1.5(7.0%) = 6.0% + 10.50% = 16.50%. Because the offered expected return (15.0%) is below 16.50%, Kish should REJECT the investment.',
          formulaLatex:
            'r_{\\text{indiff}} = 6.0\\% + 1.5(7.0\\%) = 16.50\\% \\quad (> 15.0\\% \\implies \\text{Reject})',
          result: '16.50%',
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
        '8-1 EXPECTED RETURN: A stock’s returns have the following distribution:\n• Weak demand (Prob 0.1): -30%\n• Below average demand (Prob 0.1): -14%\n• Average demand (Prob 0.3): 11%\n• Above average demand (Prob 0.3): 20%\n• Strong demand (Prob 0.2): 45%\n\nAssume the risk-free rate is 2%. Calculate the stock’s expected return, standard deviation, coefficient of variation, and Sharpe ratio.',
      parts: [
        { id: 'rr_p4_a', label: 'Expected return E[r]', unit: '%', expected: 13.90, tolerance: 0.05, decimals: 2 },
        { id: 'rr_p4_b', label: 'Standard deviation σ', unit: '%', expected: 21.86, tolerance: 0.05, decimals: 2 },
        { id: 'rr_p4_c', label: 'Coefficient of variation (CV)', unit: 'ratio', expected: 1.57, tolerance: 0.03, decimals: 2 },
        { id: 'rr_p4_d', label: 'Sharpe ratio', unit: 'ratio', expected: 0.5445, tolerance: 0.01, decimals: 4 },
      ],
      hints: [
        'Check probabilities sum to 1.0: 0.1 + 0.1 + 0.3 + 0.3 + 0.2 = 1.0.',
        'Compute variance = Σ p_i (r_i − 13.90)^2, then take the square root. CV = σ / E[r], Sharpe = (E[r] − 2%) / σ.',
      ],
      manualFormula: 'E[r] = Σ p_i r_i; σ = √[ Σ p_i (r_i − E[r])^2 ]; CV = σ/E[r]; Sharpe = (E[r]−r_RF)/σ',
      solutionSteps: [
        {
          label: 'a. Expected Return E[r]',
          detail:
            'Multiply each state return by its probability and sum: E[r] = 0.1(−30%) + 0.1(−14%) + 0.3(11%) + 0.3(20%) + 0.2(45%) = −3.0% − 1.4% + 3.3% + 6.0% + 9.0% = 13.90%.',
          formulaLatex:
            'E[r] = \\sum p_i r_i = 0.1(-30) + 0.1(-14) + 0.3(11) + 0.3(20) + 0.2(45) = 13.90\\%',
          result: '13.90%',
        },
        {
          label: 'b. Standard Deviation σ',
          detail:
            'Deviations from 13.90% are [−43.9, −27.9, −2.9, +6.1, +31.1]. Variance σ² = 0.1(−43.9)² + 0.1(−27.9)² + 0.3(−2.9)² + 0.3(6.1)² + 0.2(31.1)² = 192.721 + 77.841 + 2.523 + 11.163 + 193.442 = 477.69 (%²) → σ = √477.69 = 21.86%.',
          formulaLatex:
            '\\sigma = \\sqrt{\\sum p_i(r_i - 13.90)^2} = \\sqrt{477.69} = 21.86\\%',
          result: '21.86%',
        },
        {
          label: 'c. Coefficient of Variation (CV)',
          detail:
            'Divide standard deviation by expected return: CV = 21.86% / 13.90% = 1.57.',
          formulaLatex: 'CV = \\frac{\\sigma}{E[r]} = \\frac{21.86\\%}{13.90\\%} = 1.57',
          result: '1.57',
        },
        {
          label: 'd. Sharpe Ratio (r_RF = 2%)',
          detail:
            'Divide excess return above r_RF = 2.0% by standard deviation: Sharpe = (13.90% − 2.0%) / 21.86% = 11.90% / 21.86% = 0.5445.',
          formulaLatex:
            '\\text{Sharpe} = \\frac{E[r] - r_{RF}}{\\sigma} = \\frac{13.90\\% - 2.0\\%}{21.86\\%} = 0.5445',
          result: '0.5445',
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
        '8-2 PORTFOLIO BETA: An individual has $20,000 invested in a stock with a beta of 0.6 and another $75,000 invested in a stock with a beta of 2.5. If these are the only two investments in her portfolio, what is her portfolio’s beta?\n\n8-3 REQUIRED RATE OF RETURN: Assume that the risk-free rate is 5.5% and the required return on the market is 12%. What is the required rate of return on a stock with a beta of 2?\n\n8-4 EXPECTED AND REQUIRED RATES OF RETURN: Assume that the risk-free rate is 3.5% and the market risk premium is 4%. What is the required return for the overall stock market? What is the required rate of return on a stock with a beta of 0.8?',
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
          label: '8-2: Two-Stock Portfolio Beta b_p',
          detail:
            'Total portfolio value = $20,000 + $75,000 = $95,000. Compute dollar-weighted beta: b_p = (20,000×0.6 + 75,000×2.5) / 95,000 = (12,000 + 187,500) / 95,000 = 199,500 / 95,000 = 2.10.',
          formulaLatex:
            'b_p = \\frac{20,000(0.6) + 75,000(2.5)}{95,000} = \\frac{199,500}{95,000} = 2.10',
          result: '2.10',
        },
        {
          label: '8-3: Stock Required Return (b = 2.0)',
          detail:
            'Given r_RF = 5.5% and r_M = 12.0%, RP_M = 12.0% − 5.5% = 6.5%. For b = 2.0: r = 5.5% + (6.5%)(2.0) = 5.5% + 13.0% = 18.50%.',
          formulaLatex:
            'r = r_{RF} + (r_M - r_{RF})b = 5.5\\% + (12.0\\% - 5.5\\%)(2.0) = 18.50\\%',
          result: '18.50%',
        },
        {
          label: '8-4a: Market Expected Return r_M',
          detail:
            'Market return equals the risk-free rate plus the market risk premium (b_M = 1.0): r_M = r_RF + RP_M = 3.5% + 4.0% = 7.50%.',
          formulaLatex: 'r_M = r_{RF} + RP_M = 3.5\\% + 4.0\\% = 7.50\\%',
          result: '7.50%',
        },
        {
          label: '8-4b: Stock Required Return (b = 0.8)',
          detail:
            'Plug r_RF = 3.5%, RP_M = 4.0%, and b = 0.8 into CAPM: r = 3.5% + (4.0%)(0.8) = 3.5% + 3.2% = 6.70%.',
          formulaLatex: 'r = r_{RF} + (RP_M)b = 3.5\\% + 4.0\\%(0.8) = 6.70\\%',
          result: '6.70%',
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
        '8-5 BETA AND REQUIRED RATE OF RETURN: A stock has a required return of 9%, the risk-free rate is 4.5%, and the market risk premium is 3%.\na. What is the stock’s beta?\nb. If the market risk premium increased to 5%, what would happen to the stock’s required rate of return? Assume that the risk-free rate and the beta remain unchanged.\n\n8-15 CAPM AND REQUIRED RETURN: HR Industries (HRI) has a beta of 1.6; LR Industries’s (LRI) beta is 0.8. The risk-free rate is 6%, and the required rate of return on an average stock is 13%. The expected rate of inflation built into r_RF falls by 1.5 percentage points, the real risk-free rate remains constant, the required return on the market falls to 10.5%, and all betas remain constant. After all of these changes, what will be the difference in the required returns for HRI and LRI?',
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
          label: '8-5a: Original Stock Beta b',
          detail:
            'Rearrange CAPM r_i = r_RF + (RP_M)b using r_i = 9.0%, r_RF = 4.5%, and RP_M = 3.0%: b = (9.0% − 4.5%) / 3.0% = 4.5% / 3.0% = 1.50.',
          formulaLatex: 'b = \\frac{r_i - r_{RF}}{RP_M} = \\frac{9.0\\% - 4.5\\%}{3.0\\%} = 1.50',
          result: '1.50',
        },
        {
          label: '8-5b: New Required Return at RP_M = 5%',
          detail:
            'Hold r_RF = 4.5% and b = 1.50 constant while raising RP_M to 5.0%: r_new = 4.5% + 1.50(5.0%) = 4.5% + 7.5% = 12.00%.',
          formulaLatex: 'r_{\\text{new}} = 4.5\\% + 1.50(5.0\\%) = 12.00\\%',
          result: '12.00%',
        },
        {
          label: '8-15: Return Spread (r_HRI − r_LRI) After Inflation Drop',
          detail:
            'Expected inflation drops 1.5%, so r_RF falls from 6.0% to 4.5%, while r_M falls to 10.5%. New RP_M = 10.5% − 4.5% = 6.0%. Compute both returns: r_HRI = 4.5% + 1.6(6.0%) = 14.10% and r_LRI = 4.5% + 0.8(6.0%) = 9.30%. Spread = 14.10% − 9.30% = (1.6 − 0.8)(6.0%) = 4.80%.',
          formulaLatex:
            'r_{\\text{HRI}} - r_{\\text{LRI}} = (1.6 - 0.8)(10.5\\% - 4.5\\%) = 0.8(6.0\\%) = 4.80\\%',
          result: '4.80%',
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
        '8-16 CAPM AND PORTFOLIO RETURN: You have been managing a $5 million portfolio that has a beta of 1.15 and a required rate of return of 11.475%. The current risk-free rate is 4%. Assume that you receive another $500,000. If you invest the money in a stock with a beta of 0.85, what will be the required return on your $5.5 million portfolio?\n\n8-18 EXPECTED RETURNS: Suppose you won the lottery and had two options: (1) receiving $0.5 million or (2) taking a gamble in which, at the flip of a coin, you receive $1 million if a head comes up but receive zero if a tail comes up.\na. What is the expected value of the gamble?\nb. Would you take the sure $0.5 million or the gamble?\nc. If you chose the sure $0.5 million, would that indicate that you are a risk averter or a risk seeker?\nd. Suppose the payoff was actually $0.5 million—that was the only choice. You now face the choice of investing it in a U.S. Treasury bond that will return $537,500 at the end of a year or a common stock that has a 50–50 chance of being worthless or worth $1,150,000 at the end of the year.\n  1. The expected profit on the T-bond investment is $37,500. What is the expected dollar profit on the stock investment?\n  2. The expected rate of return on the T-bond investment is 7.5%. What is the expected rate of return on the stock investment?',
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
          label: '8-16: New $5.5M Portfolio Required Return',
          detail:
            'First back-solve RP_M from the existing portfolio: RP_M = (11.475% − 4.0%) / 1.15 = 7.475% / 1.15 = 6.50%. Next compute the re-weighted beta on $5.0M + $0.5M = $5.5M: b_p,new = (5.0×1.15 + 0.5×0.85) / 5.5 = (5.75 + 0.425) / 5.5 = 6.175 / 5.5 = 1.12273. Finally compute r_p = 4.0% + 1.12273(6.50%) = 4.0% + 7.2977% = 11.30%.',
          formulaLatex:
            'b_{p,\\text{new}} = \\frac{5.0(1.15) + 0.5(0.85)}{5.5} = 1.12273 \\implies r_p = 4.0\\% + 1.12273(6.50\\%) = 11.30\\%',
          result: '11.30%',
        },
        {
          label: '8-18a: Coin-Flip Gamble Expected Value ($M)',
          detail:
            'Weight the $1.0M heads payoff and $0 tails payoff by 0.50 each: E[V] = 0.5($1.0M) + 0.5($0) = $0.50M.',
          formulaLatex: 'E[V] = 0.5(\\$1.0\\text{M}) + 0.5(\\$0) = \\$0.50\\text{M}',
          result: '$0.50M',
        },
        {
          label: '8-18d: Expected Return on the 50/50 Stock',
          detail:
            'Expected ending stock value = 0.5($1,150,000) + 0.5($0) = $575,000. On a $500,000 investment, expected dollar profit = $575,000 − $500,000 = $75,000, so expected rate of return = $75,000 / $500,000 = 15.00%.',
          formulaLatex:
            'E[r] = \\frac{0.5(\\$1,150,000) - \\$500,000}{\\$500,000} = \\frac{\\$75,000}{\\$500,000} = 15.00\\%',
          result: '15.00%',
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
        '8-19 EVALUATING RISK AND RETURN: Stock X has a 10% expected return, a beta coefficient of 0.9, and a 35% standard deviation of expected returns. Stock Y has a 12.5% expected return, a beta coefficient of 1.2, and a 25% standard deviation. The risk-free rate is 6%, and the market risk premium is 5%.\na. Calculate each stock’s coefficient of variation.\nb. Which stock is riskier for a diversified investor?\nc. Calculate each stock’s required rate of return.\nd. On the basis of the two stocks’ expected and required returns, which stock would be more attractive to a diversified investor?\ne. Calculate the required return of a portfolio that has $7,500 invested in Stock X and $2,500 invested in Stock Y.\nf. If the market risk premium increased to 6%, which of the two stocks would have the larger increase in its required return?',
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
          label: 'a1. Coefficient of Variation of Stock X (CV_X)',
          detail:
            'Divide Stock X standard deviation (35%) by its expected return (10%): CV_X = 35% / 10% = 3.50.',
          formulaLatex: 'CV_X = \\frac{\\sigma_X}{E[r_X]} = \\frac{35\\%}{10\\%} = 3.50',
          result: '3.50',
        },
        {
          label: 'a2. Coefficient of Variation of Stock Y (CV_Y)',
          detail:
            'Divide Stock Y standard deviation (25%) by its expected return (12.5%): CV_Y = 25% / 12.5% = 2.00.',
          formulaLatex: 'CV_Y = \\frac{\\sigma_Y}{E[r_Y]} = \\frac{25\\%}{12.5\\%} = 2.00',
          result: '2.00',
        },
        {
          label: 'c1. CAPM Required Return of Stock X',
          detail:
            'With r_RF = 6%, RP_M = 5%, and b_X = 0.9: r_X = 6.0% + 0.9(5.0%) = 6.0% + 4.50% = 10.50% (note E[r_X] = 10.0% < 10.50%, so Stock X is overvalued).',
          formulaLatex: 'r_X = r_{RF} + (RP_M)b_X = 6.0\\% + 5.0\\%(0.9) = 10.50\\%',
          result: '10.50%',
        },
        {
          label: 'c2. CAPM Required Return of Stock Y',
          detail:
            'With r_RF = 6%, RP_M = 5%, and b_Y = 1.2: r_Y = 6.0% + 1.2(5.0%) = 6.0% + 6.00% = 12.00% (Stock Y is riskier for a diversified investor since b_Y > b_X, yet E[r_Y] = 12.5% > 12.00% makes Y undervalued and preferred!).',
          formulaLatex: 'r_Y = r_{RF} + (RP_M)b_Y = 6.0\\% + 5.0\\%(1.2) = 12.00\\%',
          result: '12.00%',
        },
        {
          label: 'e. Required Return of $7,500 X / $2,500 Y Portfolio',
          detail:
            'Total = $10,000, so w_X = 0.75 and w_Y = 0.25. Portfolio beta b_p = 0.75(0.9) + 0.25(1.2) = 0.675 + 0.300 = 0.975. Required return r_p = 6.0% + 0.975(5.0%) = 6.0% + 4.875% = 10.875% ≈ 10.88% (equivalently 0.75(10.50%) + 0.25(12.00%) = 10.875%).',
          formulaLatex:
            'r_p = 0.75(10.50\\%) + 0.25(12.00\\%) = 10.875\\% \\approx 10.88\\%',
          result: '10.88%',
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
        '8-23 RISK AND RETURN (Integrated Case: Merrill Finch Inc. — Parts b, c, e, f & j): Assume that you recently graduated with a major in finance. You just landed a job as a financial planner with Merrill Finch Inc., a large financial services corporation. Your first assignment is to invest $100,000 for a client. Because the funds are to be invested in a business at the end of 1 year, you have been instructed to plan for a 1-year holding period. Further, your boss has restricted you to the investment alternatives in the following table, shown with their probabilities and associated outcomes.\n\nb. Calculate the expected rate of return on each alternative.\nc. 1. Calculate the standard deviation of returns for each alternative.\ne. Calculate the missing Sharpe ratios.\nf. Suppose you created a two-stock portfolio by investing $50,000 in High Tech and $50,000 in Collections. Calculate the expected return (r̂_p), standard deviation (σ_p), coefficient of variation (CV_p), and Sharpe ratio for this portfolio.\nj. The yield curve is currently flat; that is, long-term Treasury bonds also have a 3.0% yield. Consequently, Merrill Finch assumes that the risk-free rate is 3.0%. Using the analyst betas (High Tech b = 1.31, Collections b = -0.50, U.S. Rubber b = 0.88, Market b = 1.00), use the SML equation to calculate the required rate of return on Collections.',
      givenTable: {
        headers: ['State of Economy', 'Prob', 'T-Bills', 'High Tech', 'Collections', 'U.S. Rubber', 'Market'],
        rows: [
          ['Recession', '0.1', '3.0%', '(29.5%)', '24.5%', '3.5%', '(19.5%)'],
          ['Below average', '0.2', '3.0%', '(9.5%)', '10.5%', '(16.5%)', '(5.5%)'],
          ['Average', '0.4', '3.0%', '12.5%', '(1.0%)', '0.5%', '7.5%'],
          ['Above average', '0.2', '3.0%', '27.5%', '(5.0%)', '38.5%', '22.5%'],
          ['Boom', '0.1', '3.0%', '42.5%', '(20.0%)', '23.5%', '35.5%'],
        ],
      },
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
          label: '8-23b: High Tech Expected Return E[r]',
          detail:
            'Multiply each state return for High Tech by its probability: E[r_HT] = 0.1(−29.5%) + 0.2(−9.5%) + 0.4(12.5%) + 0.2(27.5%) + 0.1(42.5%) = −2.95% − 1.90% + 5.00% + 5.50% + 4.25% = 9.90%.',
          formulaLatex:
            'E[r_{\\text{HT}}] = 0.1(-29.5) + 0.2(-9.5) + 0.4(12.5) + 0.2(27.5) + 0.1(42.5) = 9.90\\%',
          result: '9.90%',
        },
        {
          label: '8-23c: High Tech Standard Deviation σ',
          detail:
            'Deviations from 9.90% are [−39.4, −19.4, +2.6, +17.6, +32.6]. Variance σ² = 0.1(−39.4)² + 0.2(−19.4)² + 0.4(2.6)² + 0.2(17.6)² + 0.1(32.6)² = 155.236 + 75.272 + 2.704 + 61.952 + 106.276 = 401.44 (%²) → σ_HT = √401.44 = 20.04%.',
          formulaLatex:
            '\\sigma_{\\text{HT}} = \\sqrt{\\sum P_i(r_i - 9.90)^2} = \\sqrt{401.44} = 20.04\\%',
          result: '20.04%',
        },
        {
          label: '8-23e: High Tech Sharpe Ratio (r_RF = 3.0%)',
          detail:
            'Divide excess return above T-Bills (3.0%) by High Tech σ (20.04%): Sharpe_HT = (9.90% − 3.00%) / 20.04% = 6.90% / 20.04% = 0.344.',
          formulaLatex:
            '\\text{Sharpe}_{\\text{HT}} = \\frac{9.90\\% - 3.00\\%}{20.04\\%} = 0.344',
          result: '0.344',
        },
        {
          label: '8-23f1: 50/50 High Tech + Collections Expected Return E[r_p]',
          detail:
            'Compute the 50/50 portfolio return in each state: Recession = 0.5(−29.5 + 24.5) = −2.50%; Below avg = 0.5(−9.5 + 10.5) = +0.50%; Average = 0.5(12.5 − 1.0) = +5.75%; Above avg = 0.5(27.5 − 5.0) = +11.25%; Boom = 0.5(42.5 − 20.0) = +11.25%. Expected return = 0.1(−2.50) + 0.2(0.50) + 0.4(5.75) + 0.2(11.25) + 0.1(11.25) = −0.25 + 0.10 + 2.30 + 2.25 + 1.125 = 5.525% ≈ 5.53%.',
          formulaLatex:
            'E[r_p] = 0.1(-2.50) + 0.2(0.50) + 0.4(5.75) + 0.2(11.25) + 0.1(11.25) = 5.525\\% \\approx 5.53\\%',
          result: '5.53%',
        },
        {
          label: '8-23f2: 50/50 Portfolio Standard Deviation σ_p',
          detail:
            'Deviations from 5.525% are [−8.025, −5.025, +0.225, +5.725, +5.725]. Variance σ_p² = 0.1(−8.025)² + 0.2(−5.025)² + 0.4(0.225)² + 0.2(5.725)² + 0.1(5.725)² = 6.4401 + 5.0501 + 0.0203 + 6.5551 + 3.2776 = 21.3431 (%²) → σ_p = √21.3431 = 4.62% (counter-cyclical Collections slashes risk!).',
          formulaLatex:
            '\\sigma_p = \\sqrt{\\sum P_i(r_{p,i} - 5.525)^2} = \\sqrt{21.3431} = 4.62\\%',
          result: '4.62%',
        },
        {
          label: '8-23f3: 50/50 Portfolio Sharpe Ratio',
          detail:
            'Using E[r_p] = 5.525%, r_RF = 3.00%, and σ_p = 4.62%: Sharpe_p = (5.525% − 3.00%) / 4.62% = 2.525% / 4.62% = 0.547.',
          formulaLatex:
            '\\text{Sharpe}_p = \\frac{5.525\\% - 3.00\\%}{4.62\\%} = 0.547',
          result: '0.547',
        },
        {
          label: '8-23j: Collections CAPM Required Return (b = −0.50)',
          detail:
            'First verify Market E[r_M] = 0.1(−19.5) + 0.2(−5.5) + 0.4(7.5) + 0.2(22.5) + 0.1(35.5) = 8.00%, so RP_M = 8.00% − 3.00% = 5.00%. Plug b_Coll = −0.50 into CAPM: r_Coll = 3.0% + (−0.50)(5.0%) = 3.0% − 2.5% = 0.50%.',
          formulaLatex:
            'r_{\\text{Coll}} = r_{RF} + (E[r_M] - r_{RF})b_{\\text{Coll}} = 3.0\\% + (8.0\\% - 3.0\\%)(-0.50) = 0.50\\%',
          result: '0.50%',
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
        '8-22 EVALUATING RISK AND RETURN (Reynolds Inc. & Multi-Stock Portfolios — Parts a, b, f, g, h, i): Using the 2012–2017 table from Problem 8-22 (where Bartman beta = 1.539 and Winslow 5000 annual returns = [19.05%, 14.85%, 34.91%, 1.22%, 32.76%]):\na. Use the data to calculate annual rates of return for Reynolds and its average return over the 5-year period.\nb. Calculate the standard deviation of the returns for Reynolds using Equation 8.2a.\nf. Estimate Reynolds’s beta by running a regression of its returns against the Winslow 5000 index’s returns.\ng–h. Assume r_RF = 4.5% and r_M = 10%. If you formed a portfolio that consisted of 50% Bartman and 50% Reynolds, what would the portfolio’s beta and required return be?\ni. Suppose an investor wants to include Bartman Industries’s stock in his portfolio. Stocks A, B, and C are currently in the portfolio, and their betas are 0.769, 0.985, and 1.423, respectively. Calculate the new portfolio’s required return if it consists of 25% of Bartman, 15% of Stock A, 40% of Stock B, and 20% of Stock C.',
      givenTable: {
        headers: ['Year', 'Reynolds Price', 'Reynolds Dividend', 'Winslow 5000 Index (Incl. Div)'],
        rows: [
          ['2017', '$48.75', '$3.00', '$11,663.98'],
          ['2016', '$52.30', '$2.90', '$8,785.70'],
          ['2015', '$48.75', '$2.75', '$8,679.98'],
          ['2014', '$57.25', '$2.50', '$6,434.03'],
          ['2013', '$60.00', '$2.25', '$5,602.28'],
          ['2012', '$55.75', '$2.00', '$4,705.97'],
        ],
      },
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
          label: '8-22a: Reynolds 5-Year Average Return',
          detail:
            'Annual returns r_t = (P_t − P_{t-1} + D_t)/P_{t-1}: 2013 = (60.00 − 55.75 + 2.25)/55.75 = +11.66%; 2014 = (57.25 − 60.00 + 2.50)/60.00 = −0.42%; 2015 = (48.75 − 57.25 + 2.75)/57.25 = −10.04%; 2016 = (52.30 − 48.75 + 2.90)/48.75 = +13.23%; 2017 = (48.75 − 52.30 + 3.00)/52.30 = −1.05%. Sum = 13.38% → average r̄_Rey = 13.38% / 5 = 2.68%.',
          formulaLatex:
            '\\bar{r}_{\\text{Rey}} = \\frac{11.66 - 0.42 - 10.04 + 13.23 - 1.05}{5} = 2.68\\%',
          result: '2.68%',
        },
        {
          label: '8-22b: Reynolds Sample Standard Deviation Est. σ (N − 1 = 4)',
          detail:
            'Sum of squared deviations from 2.676% is 377.35 (%²). Divide by (N − 1) = 4 to get sample variance = 94.34 (%²) → Est. σ_Rey = √94.34 = 9.71%.',
          formulaLatex:
            '\\text{Est. }\\sigma_{\\text{Rey}} = \\sqrt{\\frac{\\sum (r_t - 2.68)^2}{5 - 1}} = \\sqrt{\\frac{377.35}{4}} = 9.71\\%',
          result: '9.71%',
        },
        {
          label: '8-22f: Reynolds Regression Beta vs. Winslow 5000',
          detail:
            'Winslow 5000 returns = [19.05%, 14.85%, 34.91%, 1.22%, 32.76%] (sample variance Var_W = 190.94 (%²) = 0.01909). Sample covariance Cov(r_Rey, r_W) = −107.01 (%²) = −0.01070. Regression beta = −0.01070 / 0.01909 = −0.560.',
          formulaLatex:
            'b_{\\text{Rey}} = \\frac{\\text{Cov}(r_{\\text{Rey}}, r_W)}{\\text{Var}(r_W)} = \\frac{-0.01070}{0.01909} = -0.560',
          result: '-0.560',
        },
        {
          label: '8-22h1: 50% Bartman / 50% Reynolds Portfolio Beta',
          detail:
            'Average the two stock betas using 50% / 50% weights: b_p = 0.50(1.539) + 0.50(−0.560) = 0.7695 − 0.2800 = 0.4895 ≈ 0.489 (unrounded 0.4892).',
          formulaLatex:
            'b_{50/50} = 0.50(1.539) + 0.50(-0.560) = 0.489',
          result: '0.489',
        },
        {
          label: '8-22h2: 50/50 Portfolio Required Return',
          detail:
            'With r_RF = 4.5% and r_M = 10.0% (RP_M = 5.5%): r_50/50 = 4.5% + 0.489(5.5%) = 4.5% + 2.69% = 7.19%.',
          formulaLatex:
            'r_{50/50} = 4.5\\% + (10.0\\% - 4.5\\%)(0.489) = 7.19\\%',
          result: '7.19%',
        },
        {
          label: '8-22i: 4-Stock Portfolio Required Return',
          detail:
            'First compute the 4-stock portfolio beta: b_4 = 0.25(1.539) + 0.15(0.769) + 0.40(0.985) + 0.20(1.423) = 0.3848 + 0.1154 + 0.3940 + 0.2846 = 1.1787. Then apply CAPM: r_4 = 4.5% + 1.1787(5.5%) = 4.5% + 6.483% = 10.98%.',
          formulaLatex:
            'b_{4\\text{-stk}} = 1.1787 \\implies r_{4\\text{-stk}} = 4.5\\% + 1.1787(5.5\\%) = 10.98\\%',
          result: '10.98%',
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
        '8-20 REALIZED RATES OF RETURN (Full): Stocks A and B have the following historical returns: 2013 (-18.00%, -14.50%), 2014 (33.00%, 21.80%), 2015 (15.00%, 30.50%), 2016 (-0.50%, -7.60%), 2017 (27.00%, 26.30%).\na. Calculate the average rate of return for each stock during the period 2013 through 2017.\nb. Assume that someone held a portfolio consisting of 50% of Stock A and 50% of Stock B. What would the realized rate of return on the portfolio have been each year? What would the average return on the portfolio have been during this period?\nc. Calculate the standard deviation of returns for each stock and for the portfolio.\nd. Calculate the coefficient of variation for each stock and for the portfolio.\n\n8-23 (Parts j4 & k1 — Merrill Finch Inc.): Given r_RF = 3.0%, r_M = 8.0%, High Tech b = 1.31, and U.S. Rubber b = 0.88:\nj(4). What would be the market risk and the required return of a 50-50 portfolio of High Tech and U.S. Rubber?\nk(1). Suppose investors raised their inflation expectations by 3 percentage points over current estimates as reflected in the 3.0% risk-free rate. What effect would higher inflation have on the SML and on the required return for High Tech?',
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
          label: '8-20b: 50/50 Portfolio Average Return',
          detail:
            'Annual 50/50 portfolio returns = [−16.25%, 27.40%, 22.75%, −4.05%, 26.65%]. Sum = 56.50% → average r̄_p = 56.50% / 5 = 11.30%.',
          formulaLatex:
            '\\bar{r}_p = \\frac{-16.25 + 27.40 + 22.75 - 4.05 + 26.65}{5} = 11.30\\%',
          result: '11.30%',
        },
        {
          label: '8-20c1: Stock A Sample Standard Deviation Est. σ_A (N − 1 = 4)',
          detail:
            'Stock A average = 11.30%. Deviations = [−29.3, +21.7, +3.7, −11.8, +15.7]; sum of squared deviations = 1,728.80. Divide by (5 − 1) = 4 → 432.20 → Est. σ_A = √432.20 = 20.79% ≈ 20.80%.',
          formulaLatex:
            '\\text{Est. }\\sigma_A = \\sqrt{\\frac{1,728.80}{4}} = 20.79\\% \\approx 20.80\\%',
          result: '20.80%',
        },
        {
          label: '8-20c2: 50/50 Portfolio Sample Standard Deviation Est. σ_p (N − 1 = 4)',
          detail:
            'Portfolio deviations from 11.30% = [−27.55, +16.10, +11.45, −15.35, +15.35]; sum of squared deviations = 1,620.56. Divide by (5 − 1) = 4 → 405.14 → Est. σ_p = √405.14 = 20.13% ≈ 20.10%.',
          formulaLatex:
            '\\text{Est. }\\sigma_p = \\sqrt{\\frac{1,620.56}{4}} = 20.13\\% \\approx 20.10\\%',
          result: '20.10%',
        },
        {
          label: '8-20d: 50/50 Portfolio Coefficient of Variation CV_p',
          detail:
            'Divide portfolio standard deviation by portfolio average return: CV_p = 20.10% / 11.30% = 1.78 (Appendix B exact match; lower than standalone CV = 1.84).',
          formulaLatex: 'CV_p = \\frac{\\text{Est. }\\sigma_p}{\\bar{r}_p} = \\frac{20.10\\%}{11.30\\%} = 1.78',
          result: '1.78',
        },
        {
          label: '8-23j4: 50/50 High Tech + U.S. Rubber Required Return',
          detail:
            'Portfolio beta = 0.5(1.31) + 0.5(0.88) = 1.095. With r_RF = 3.0% and r_M = 8.0% (RP_M = 5.0%): r_HU = 3.0% + 1.095(5.0%) = 3.0% + 5.475% = 8.475% ≈ 8.48%.',
          formulaLatex:
            'b_{\\text{HU}} = \\frac{1.31 + 0.88}{2} = 1.095 \\implies r_{\\text{HU}} = 3.0\\% + 1.095(5.0\\%) = 8.48\\%',
          result: '8.48%',
        },
        {
          label: '8-23k1: High Tech Required Return After +3% Inflation Shift',
          detail:
            'A +3% inflation rise shifts the entire SML up in parallel: r_RF rises from 3.0% to 6.0% and r_M rises from 8.0% to 11.0% (RP_M stays 5.0%). Thus r_HT,new = 6.0% + 1.31(5.0%) = 6.0% + 6.55% = 12.55% (up +3.0% from 9.55%).',
          formulaLatex:
            'r_{\\text{HT,new}} = (3.0\\% + 3.0\\%) + 1.31(5.0\\%) = 6.0\\% + 6.55\\% = 12.55\\%',
          result: '12.55%',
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
        '8-11 CAPM AND REQUIRED RETURN: Calculate the required rate of return for Mudd Enterprises assuming that investors expect a 3.6% rate of inflation in the future. The real risk-free rate is 1.0%, and the market risk premium is 6.0%. Mudd has a beta of 1.5, and its realized rate of return has averaged 8.5% over the past 5 years.\n\n8-9 REQUIRED RATE OF RETURN: Stock R has a beta of 2.0, Stock S has a beta of 0.45, the required return on an average stock is 10%, and the risk-free rate of return is 5%. By how much does the required return on the riskier stock exceed the required return on the less risky stock?\n\n8-10 CAPM AND REQUIRED RETURN: Beale Manufacturing Company has a beta of 1.1, and Foley Industries has a beta of 0.30. The required return on an index fund that holds the entire stock market is 11%. The risk-free rate of interest is 4.5%. By how much does Beale’s required return exceed Foley’s required return?\n\n8-18(d4) RISK AVERSION THRESHOLD: You hold $0.5 million and face a choice between a U.S. Treasury bond returning $537,500 at year-end (7.5% return, $37,500 profit) or a common stock with a 50–50 chance of being worthless or worth $1,150,000. Exactly how large would the expected profit have to be on the stock investment to make a risk-averse investor switch from the T-bond?',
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
          label: '8-11: Mudd Enterprises CAPM Required Return',
          detail:
            'Build nominal risk-free rate r_RF = r* + IP = 1.0% + 3.6% = 4.6% (ignore the past 8.5% realized return!). Apply CAPM with b = 1.5 and RP_M = 6.0%: r_Mudd = 4.6% + 1.5(6.0%) = 4.6% + 9.0% = 13.60%.',
          formulaLatex:
            'r_{RF} = 1.0\\% + 3.6\\% = 4.6\\% \\implies r_{\\text{Mudd}} = 4.6\\% + 1.5(6.0\\%) = 13.60\\%',
          result: '13.60%',
        },
        {
          label: '8-9: Required Return Spread (r_R − r_S)',
          detail:
            'With r_M = 10% and r_RF = 5%, RP_M = 10% − 5% = 5.0%. Spread = (b_R − b_S)(RP_M) = (2.0 − 0.45)(5.0%) = 1.55(5.0%) = 7.75% (or 15.00% − 7.25% = 7.75%).',
          formulaLatex:
            'r_R - r_S = (2.0 - 0.45)(10\\% - 5\\%) = 1.55(5.0\\%) = 7.75\\%',
          result: '7.75%',
        },
        {
          label: '8-10: Required Return Spread (r_Beale − r_Foley)',
          detail:
            'With r_M = 11% and r_RF = 4.5%, RP_M = 11% − 4.5% = 6.5%. Spread = (b_Beale − b_Foley)(RP_M) = (1.10 − 0.30)(6.5%) = 0.80(6.5%) = 5.20% (or 11.65% − 6.45% = 5.20%).',
          formulaLatex:
            'r_{\\text{Beale}} - r_{\\text{Foley}} = (1.10 - 0.30)(11.0\\% - 4.5\\%) = 0.80(6.5\\%) = 5.20\\%',
          result: '5.20%',
        },
        {
          label: '8-18d4: Minimum Risky Profit Threshold > T-Bond ($)',
          detail:
            'The T-bond guarantees a riskless $37,500 profit ($537,500 − $500,000, or 7.5% return). A risk-averse investor will NOT switch for an equal $37,500 expected profit—they require an expected profit strictly greater than $37,500 (> 7.5%) to bear stand-alone risk.',
          formulaLatex:
            'E[\\text{Profit}_{\\text{stock}}] > \\$537,500 - \\$500,000 = \\$37,500 \\;\\;(> 7.5\\%)',
          result: '$37,500',
        },
      ],
    },
    {
      id: 'rr_p13',
      title: 'Problem 8-13 · Equal-Weighted 3-Stock Fund P: RP_M, Beta & Required Return',
      sourceRef: 'Brigham & Houston 15e, Ch. 8 · Problem 8-13',
      difficulty: 'Exam Level',
      marks: 10,
      prompt:
        '8-13 CAPM, PORTFOLIO RISK, AND RETURN: Consider the following information for Stocks A, B, and C. The returns on the three stocks are positively correlated, but they are not perfectly correlated. (That is, each of the correlation coefficients is between 0 and 1.)\n• Stock A: Expected Return = 9.55%, Standard Deviation = 15%, Beta = 0.9\n• Stock B: Expected Return = 10.45%, Standard Deviation = 15%, Beta = 1.1\n• Stock C: Expected Return = 12.70%, Standard Deviation = 15%, Beta = 1.6\nFund P has one-third of its funds invested in each of the three stocks. The risk-free rate is 5.5%, and the market is in equilibrium. (That is, required returns equal expected returns.)\na. What is the market risk premium (r_M − r_RF)?\nb. What is the beta of Fund P?\nc. What is the required return of Fund P?\nd. Would you expect the standard deviation of Fund P to be less than 15%, equal to 15%, or greater than 15%? Explain.',
      parts: [
        { id: 'rr_p13_a', label: 'a. Implied Market Risk Premium RP_M (%)', unit: '%', expected: 4.5, tolerance: 0.05, decimals: 2 },
        { id: 'rr_p13_b', label: 'b. Fund P Beta (b_p)', unit: '', expected: 1.2, tolerance: 0.02, decimals: 2 },
        { id: 'rr_p13_c', label: 'c. Fund P required return (%)', unit: '%', expected: 10.9, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        'Part a: Plug Stock A into SML: 9.55% = 5.5% + 0.9(RP_M) → RP_M = 4.5%.',
        'Part b–d: b_p = (0.9 + 1.1 + 1.6)/3 = 1.20. Because correlations are strictly < +1.0, Fund P σ_p is strictly less than 15%!',
      ],
      manualFormula: 'RP_M = (r_A − r_RF) / b_A; b_p = Σ w_i b_i; r_p = r_RF + (RP_M)b_p',
      solutionSteps: [
        {
          label: 'a. Implied Market Risk Premium RP_M',
          detail:
            'Since the market is in equilibrium, required return equals expected return. Using Stock A (r_A = 9.55%, b_A = 0.9, r_RF = 5.5%): 9.55% = 5.50% + 0.9(RP_M) → RP_M = (9.55% − 5.50%) / 0.9 = 4.05% / 0.9 = 4.50%. (Stocks B and C confirm the exact same 4.50% slope.)',
          formulaLatex: 'RP_M = \\frac{r_A - r_{RF}}{b_A} = \\frac{9.55\\% - 5.50\\%}{0.9} = 4.50\\%',
          result: '4.50%',
        },
        {
          label: 'b. Equal-Weighted Fund P Beta b_p',
          detail:
            'With one-third (w = 1/3) invested in each stock: b_p = (1/3)(0.9) + (1/3)(1.1) + (1/3)(1.6) = 3.6 / 3 = 1.20.',
          formulaLatex: 'b_p = \\frac{0.9 + 1.1 + 1.6}{3} = \\frac{3.6}{3} = 1.20',
          result: '1.20',
        },
        {
          label: 'c. Fund P Required Return r_p (and Part d Diversification Check)',
          detail:
            'Plug r_RF = 5.50%, RP_M = 4.50%, and b_p = 1.20 into CAPM: r_p = 5.50% + 4.50%(1.20) = 10.90%. For Part d, since each pair has correlation ρ < +1.0, diversification pushes Fund P’s standard deviation strictly LESS than 15%.',
          formulaLatex: 'r_p = r_{RF} + (RP_M)b_p = 5.50\\% + 4.50\\%(1.20) = 10.90\\% \\quad (\\sigma_p < 15\\%)',
          result: '10.90% (σ_p < 15%)',
        },
      ],
    },
  ],
};
