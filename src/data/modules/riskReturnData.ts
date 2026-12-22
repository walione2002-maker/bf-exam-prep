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
      walkthroughs: [
        {
          title: 'Martin Products Discrete Mean, SD, CV & Sharpe Ratio (Table 8.1 & 8.2)',
          patternTag: 'Discrete r̂, σ, CV & Sharpe',
          sourceRef: 'Brigham & Houston 15e · Table 8.1, Table 8.2 & Sec. 8-2D (pp. 275–280)',
          scenario:
            'Table 8.1 gives the probability distribution for Martin Products, which makes engines for long-haul trucks (18-wheelers): Strong demand (P = 0.30, return = 80%), Normal demand (P = 0.40, return = 10%), and Weak demand (P = 0.30, return = −60%). Assuming the risk-free rate is 4% (Sec. 8-2D), calculate Martin Products’s expected rate of return (r̂), standard deviation (σ), coefficient of variation (CV), and Sharpe ratio.',
          givenTable: {
            headers: ['Economy, Which Affects Demand (1)', 'Probability of this Demand Occurring (2)', 'Rate of Return if this Demand Occurs (3)', 'Product (2) × (3) (4)'],
            rows: [
              ['Strong', '0.30', '80%', '24%'],
              ['Normal', '0.40', '10%', '4%'],
              ['Weak', '0.30', '−60%', '−18%'],
              ['Total', '1.00', 'Expected return =', '10%'],
            ],
          },
          steps: [
            {
              label: 'Step 1: Compute Expected Return r̂ (Eq. 8.1)',
              detail:
                'Multiply each state return by its probability and sum: r̂ = 0.30(80%) + 0.40(10%) + 0.30(−60%) = 24% + 4% − 18% = 10%.',
              formulaLatex:
                '\\hat{r} = \\sum_{i=1}^{N} P_i r_i = 0.30(80\\%) + 0.40(10\\%) + 0.30(-60\\%) = 10\\%',
              result: '10.0%',
            },
            {
              label: 'Step 2: Compute Variance σ² & Standard Deviation σ (Table 8.2, Eq. 8.2)',
              detail:
                'Deviations (Actual − 10%): Strong = 70% (0.70² = 0.4900), Normal = 0% (0.0000), Weak = −70% (−0.70² = 0.4900). Multiply by probabilities and sum: σ² = 0.30(0.4900) + 0.40(0.0000) + 0.30(0.4900) = 0.1470 + 0.0000 + 0.1470 = 0.2940 → σ = √0.2940 = 0.5422 = 54.22%.',
              formulaLatex:
                '\\sigma = \\sqrt{\\sum_{i=1}^{N} (r_i - \\hat{r})^2 P_i} = \\sqrt{0.2940} = 0.5422 = 54.22\\%',
              result: '54.22%',
            },
            {
              label: 'Step 3: Compute Coefficient of Variation (Eq. 8.3)',
              detail:
                'Divide standard deviation by expected return: CV = 54.22 / 10 = 5.42 (risk per unit of expected return).',
              formulaLatex: 'CV = \\frac{\\sigma}{\\hat{r}} = \\frac{54.22}{10} = 5.42',
              result: '5.42',
            },
            {
              label: 'Step 4: Compute Sharpe Ratio (Sec. 8-2D, r_RF = 4%)',
              detail:
                'Compare excess return above the 4% risk-free rate to σ: Sharpe = (10% − 4%) / 54.22% = 6% / 54.22% = 0.11 (exact 0.1107).',
              formulaLatex: '\\text{Sharpe} = \\frac{\\hat{r} - r_{RF}}{\\sigma} = \\frac{10\\% - 4\\%}{54.22\\%} = 0.11',
              result: '0.11',
            },
          ],
          finalAnswer: 'r̂ = 10% · σ = 54.22% · CV = 5.42 · Sharpe = 0.11',
          manualFormula: 'r̂ = Σ P_i r_i; σ = √[Σ (r_i − r̂)² P_i]; CV = σ / r̂; Sharpe = (r̂ − r_RF) / σ',
        },
        {
          title: 'U.S. Water vs. Martin Products Comparison (Table 8.1 & Sec. 8-2D)',
          patternTag: 'Two-Stock CV & Sharpe Comparison',
          sourceRef: 'Brigham & Houston 15e · Table 8.1 & Sec. 8-2D (pp. 275–280)',
          scenario:
            'U.S. Water supplies an essential product and thus has very stable sales and profits. Using U.S. Water’s probability distribution from Table 8.1 (Strong 0.30 → 15%, Normal 0.40 → 10%, Weak 0.30 → 5%) and assuming r_RF = 4%, compute U.S. Water’s r̂, σ, CV, and Sharpe ratio, then compare it with Martin Products (r̂ = 10%, σ = 54.22%, CV = 5.42, Sharpe = 0.11).',
          givenTable: {
            headers: ['Economy, Which Affects Demand (1)', 'Probability of this Demand Occurring (5)', 'Rate of Return if this Demand Occurs (6)', 'Product (5) × (6) (7)'],
            rows: [
              ['Strong', '0.30', '15%', '4.5%'],
              ['Normal', '0.40', '10%', '4.0%'],
              ['Weak', '0.30', '5%', '1.5%'],
              ['Total', '1.00', 'Expected return =', '10.0%'],
            ],
          },
          steps: [
            {
              label: 'Step 1: U.S. Water Expected Return r̂',
              detail:
                'Multiply each state return by its probability and sum: r̂ = 0.30(15%) + 0.40(10%) + 0.30(5%) = 4.5% + 4.0% + 1.5% = 10.0%.',
              formulaLatex: '\\hat{r}_{\\text{Water}} = 0.30(15\\%) + 0.40(10\\%) + 0.30(5\\%) = 10.0\\%',
              result: '10.0%',
            },
            {
              label: 'Step 2: U.S. Water Variance σ² & Standard Deviation σ',
              detail:
                'Deviations from 10.0%: [+5%, 0%, −5%]. Variance σ² = 0.30(0.05)² + 0.40(0)² + 0.30(−0.05)² = 0.00075 + 0 + 0.00075 = 0.0015 (15 %²) → σ = √15 = 3.87% (exact 3.8730%).',
              formulaLatex: '\\sigma_{\\text{Water}} = \\sqrt{0.30(5)^2 + 0.40(0)^2 + 0.30(-5)^2} = \\sqrt{15} = 3.87\\%',
              result: '3.87%',
            },
            {
              label: 'Step 3: Coefficient of Variation Comparison',
              detail:
                'U.S. Water CV = 3.87 / 10 = 0.39 vs. Martin CV = 54.22 / 10 = 5.42. Thus, Martin is about 14 times riskier than U.S. Water on the basis of this criterion (5.42 / 0.39 = 13.9 ≈ 14×).',
              formulaLatex: 'CV_{\\text{Water}} = \\frac{3.87}{10} = 0.39 \\quad \\text{vs.} \\quad CV_{\\text{Martin}} = \\frac{54.22}{10} = 5.42',
              result: '0.39 (lower is better)',
            },
            {
              label: 'Step 4: Sharpe Ratio Comparison (r_RF = 4%)',
              detail:
                'U.S. Water Sharpe = (10% − 4%) / 3.87% = 1.55 (exact 1.5492), while Martin Sharpe = (10% − 4%) / 54.22% = 0.11. On a risk-adjusted basis, U.S. Water is expected to perform better because it offers the same expected excess return with considerably less risk.',
              formulaLatex: '\\text{Sharpe}_{\\text{Water}} = \\frac{10\\% - 4\\%}{3.87\\%} = 1.55 \\quad > \\quad \\text{Sharpe}_{\\text{Martin}} = 0.11',
              result: '1.55 (higher is better)',
            },
          ],
          finalAnswer: 'U.S. Water dominates: CV = 0.39 vs. 5.42 · Sharpe = 1.55 vs. 0.11',
          manualFormula: 'Lower CV = σ/r̂ and higher Sharpe = (r̂ − r_RF)/σ rank stand-alone risk-adjusted performance',
        },
        {
          title: 'R&D Enterprises vs. 5% U.S. Treasury Bill (Sec. 8-2E)',
          patternTag: 'Expected Value & Risk Aversion',
          sourceRef: 'Brigham & Houston 15e · Sec. 8-2E (p. 281)',
          scenario:
            'Suppose you inherited $1 million, which you plan to invest and then retire on the income. You can buy a 5% U.S. Treasury bill, and you will be sure of earning $50,000 interest. Alternatively, you can buy stock in R&D Enterprises. If R&D’s research programs are successful, your stock will increase to $2.1 million. However, if the research is a failure, the value of your stock will be zero and you will be penniless. You regard R&D’s chances of success or failure as 50–50. Calculate the expected ending value, expected profit, and expected rate of return, and interpret the choice for a risk-averse investor.',
          steps: [
            {
              label: 'Step 1: Expected Ending Value of R&D Enterprises',
              detail:
                'Weight the $0 failure payoff and $2,100,000 success payoff by 0.50 each: E[Ending value] = 0.5($0) + 0.5($2,100,000) = $1,050,000.',
              formulaLatex: 'E[V_1] = 0.5(\\$0) + 0.5(\\$2,100,000) = \\$1,050,000',
              result: '$1,050,000',
            },
            {
              label: 'Step 2: Expected Dollar Profit & Expected Rate of Return',
              detail:
                'Subtract the $1,000,000 cost to get expected profit = $1,050,000 − $1,000,000 = $50,000. Divide by cost: Expected rate of return = $50,000 / $1,000,000 = 5% — identical to the sure T-bill.',
              formulaLatex: '\\text{Expected rate of return} = \\frac{\\$1,050,000 - \\$1,000,000}{\\$1,000,000} = \\frac{\\$50,000}{\\$1,000,000} = 5\\%',
              result: '$50,000 (5%)',
            },
            {
              label: 'Step 3: Risk-Aversion Decision Principle',
              detail:
                'Given the choice between a sure $50,000 profit (5% return) and a risky expected $50,000 profit (5% return), choosing the less risky T-bill defines risk aversion. Risk-averse investors require a higher expected return (a risk premium) to buy riskier securities.',
              formulaLatex: 'E[r_{\\text{risky}}] = r_{RF} \\implies \\text{Risk-averse investor chooses T-bill}',
              result: 'Choose T-bill (need > 5% for R&D)',
            },
          ],
          finalAnswer: 'E[V] = $1,050,000 · Expected Profit = $50,000 · E[r] = 5% (Risk-averse picks T-bill)',
          manualFormula: 'Expected return = (Expected ending value − Cost) / Cost',
        },
      ],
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
        numericals: [
          {
            id: 'rr_c1_num',
            title: 'Sec. 8-2 SelfTest · Three-State Expected Return',
            sourceRef: 'Brigham & Houston 15e · Sec. 8-2 SelfTest (p. 283)',
            difficulty: 'Core',
            marks: 3,
            patternTag: 'Discrete Expected Return',
            matchedExampleIndex: 0,
            prompt:
              'An investment has a 50% chance of producing a 20% return, a 25% chance of producing an 8% return, and a 25% chance of producing a −12% return. What is its expected return?',
            parts: [
              { id: 'er', label: 'Expected return r̂ (%)', unit: '%', expected: 9.0, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'Check probabilities sum to 1.00: 0.50 + 0.25 + 0.25 = 1.00.',
              'Watch the negative sign on the −12% return.',
            ],
            manualFormula: 'r̂ = P_1 r_1 + P_2 r_2 + P_3 r_3',
            solutionSteps: [
              {
                label: 'Compute Expected Return r̂ (Eq. 8.1)',
                detail:
                  'Multiply each outcome by its probability and sum: r̂ = 0.50(20%) + 0.25(8%) + 0.25(−12%) = 10.0% + 2.0% − 3.0% = 9.0%.',
                formulaLatex: '\\hat{r} = 0.50(20\\%) + 0.25(8\\%) + 0.25(-12\\%) = 9.0\\%',
                result: '9.0%',
              },
            ],
          },
          {
            id: 'rr_c1_num_2',
            title: 'Problem 8-1 · Five-State Expected Return, SD, CV & Sharpe Ratio',
            sourceRef: 'Brigham & Houston 15e · Problem 8-1 (p. 307)',
            difficulty: 'Core',
            marks: 6,
            patternTag: 'Discrete r̂, σ, CV & Sharpe',
            matchedExampleIndex: 0,
            prompt:
              '8-1 EXPECTED RETURN  A stock’s returns have the following distribution:\n\nAssume the risk-free rate is 2%. Calculate the stock’s expected return, standard deviation, coefficient of variation, and Sharpe ratio.',
            givenTable: {
              headers: ['Demand for the Company’s Products', 'Probability of this Demand Occurring', 'Rate of Return if this Demand Occurs'],
              rows: [
                ['Weak', '0.1', '(30%)'],
                ['Below average', '0.1', '(14)'],
                ['Average', '0.3', '11'],
                ['Above average', '0.3', '20'],
                ['Strong', '0.2', '45'],
                ['Total', '1.0', ''],
              ],
            },
            parts: [
              { id: 'er', label: 'Expected return r̂ (%)', unit: '%', expected: 13.9, tolerance: 0.05, decimals: 2 },
              { id: 'sd', label: 'Standard deviation σ (%)', unit: '%', expected: 21.86, tolerance: 0.08, decimals: 2 },
              { id: 'cv', label: 'Coefficient of variation (CV)', unit: 'ratio', expected: 1.57, tolerance: 0.03, decimals: 2 },
              { id: 'sharpe', label: 'Sharpe ratio', unit: 'ratio', expected: 0.5445, tolerance: 0.01, decimals: 4 },
            ],
            hints: [
              'Multiply each probability by its return (parentheses mean negative) and sum to get 13.90%.',
              'Compute σ² = Σ P_i(r_i − 13.90)² = 477.69 (%²), take √, then CV = σ / r̂ and Sharpe = (r̂ − 2%) / σ.',
            ],
            manualFormula: 'r̂ = Σ P_i r_i; σ = √[Σ P_i(r_i − r̂)²]; CV = σ / r̂; Sharpe = (r̂ − r_RF) / σ',
            solutionSteps: [
              {
                label: 'a. Expected Return r̂',
                detail:
                  'r̂ = 0.1(−30%) + 0.1(−14%) + 0.3(11%) + 0.3(20%) + 0.2(45%) = −3.0% − 1.4% + 3.3% + 6.0% + 9.0% = 13.90%.',
                formulaLatex: '\\hat{r} = 0.1(-30) + 0.1(-14) + 0.3(11) + 0.3(20) + 0.2(45) = 13.90\\%',
                result: '13.90%',
              },
              {
                label: 'b. Standard Deviation σ',
                detail:
                  'Deviations from 13.90%: [−43.9, −27.9, −2.9, +6.1, +31.1]. Variance σ² = 0.1(−43.9)² + 0.1(−27.9)² + 0.3(−2.9)² + 0.3(6.1)² + 0.2(31.1)² = 192.721 + 77.841 + 2.523 + 11.163 + 193.442 = 477.69 (%²) → σ = √477.69 = 21.86% (exact 21.8561%).',
                formulaLatex: '\\sigma = \\sqrt{477.69} = 21.86\\%',
                result: '21.86%',
              },
              {
                label: 'c. Coefficient of Variation (CV)',
                detail: 'CV = σ / r̂ = 21.8561% / 13.90% = 1.5724 ≈ 1.57.',
                formulaLatex: 'CV = \\frac{21.86\\%}{13.90\\%} = 1.57',
                result: '1.57',
              },
              {
                label: 'd. Sharpe Ratio (r_RF = 2%)',
                detail: 'Sharpe = (13.90% − 2.0%) / 21.8561% = 11.90% / 21.8561% = 0.5445.',
                formulaLatex: '\\text{Sharpe} = \\frac{13.90\\% - 2.0\\%}{21.86\\%} = 0.5445',
                result: '0.5445',
              },
            ],
          },
          {
            id: 'rr_c1_num_3',
            title: 'Problem 8-6 · Stocks A & B Expected Return, SD, CV & Sharpe Ratio',
            sourceRef: 'Brigham & Houston 15e · Problem 8-6 (p. 308, App. B Verified)',
            difficulty: 'Exam Level',
            marks: 7,
            patternTag: 'Two-Stock CV & Sharpe Comparison',
            matchedExampleIndex: 1,
            prompt:
              '8-6 EXPECTED RETURNS  Stocks A and B have the following probability distributions of expected future returns:\n\na. Calculate the expected rate of return, r̂_B, for Stock B (r̂_A = 12%).\nb. Calculate the standard deviation of expected returns, σ_A, for Stock A (σ_B = 20.35%). Now calculate the coefficient of variation for Stock B. Is it possible that most investors will regard Stock B as being less risky than Stock A? Explain.\nc. Assume the risk-free rate is 2.5%. What are the Sharpe ratios for Stocks A and B? Are these calculations consistent with the information obtained from the coefficient of variation calculations in part b? Explain.',
            givenTable: {
              headers: ['Probability', 'A', 'B'],
              rows: [
                ['0.1', '(10%)', '(35%)'],
                ['0.2', '2', '0'],
                ['0.4', '12', '20'],
                ['0.2', '20', '25'],
                ['0.1', '38', '45'],
              ],
            },
            parts: [
              { id: 'rb', label: 'a. Stock B expected return r̂_B (%)', unit: '%', expected: 14.0, tolerance: 0.05, decimals: 2 },
              { id: 'siga', label: 'b. Stock A standard deviation σ_A (%)', unit: '%', expected: 12.2, tolerance: 0.1, decimals: 2 },
              { id: 'cvb', label: 'b. Stock B coefficient of variation CV_B', unit: 'ratio', expected: 1.45, tolerance: 0.04, decimals: 2 },
              { id: 'sha', label: 'c. Stock A Sharpe ratio', unit: 'ratio', expected: 0.7787, tolerance: 0.01, decimals: 4 },
              { id: 'shb', label: 'c. Stock B Sharpe ratio', unit: 'ratio', expected: 0.5651, tolerance: 0.01, decimals: 4 },
            ],
            hints: [
              'r̂_B = 0.1(−35) + 0.2(0) + 0.4(20) + 0.2(25) + 0.1(45) = 14.0%.',
              'Var_A = 0.1(−22)² + 0.2(−10)² + 0.4(0)² + 0.2(8)² + 0.1(26)² = 148.8 (%²) → σ_A = √148.8 = 12.20%.',
            ],
            manualFormula: 'r̂ = Σ P_i r_i; σ = √[Σ P_i(r_i − r̂)²]; CV = σ / r̂; Sharpe = (r̂ − r_RF) / σ',
            solutionSteps: [
              {
                label: 'a. Stock B Expected Return r̂_B',
                detail:
                  'r̂_B = 0.1(−35%) + 0.2(0%) + 0.4(20%) + 0.2(25%) + 0.1(45%) = −3.5% + 0% + 8.0% + 5.0% + 4.5% = 14.00%.',
                formulaLatex: '\\hat{r}_B = 0.1(-35) + 0.2(0) + 0.4(20) + 0.2(25) + 0.1(45) = 14.00\\%',
                result: '14.00%',
              },
              {
                label: 'b. Stock A Standard Deviation σ_A, CV_B & Risk Explanation',
                detail:
                  'Given r̂_A = 12.0%, variance σ_A² = 0.1(−22)² + 0.2(−10)² + 0.4(0)² + 0.2(8)² + 0.1(26)² = 148.8 (%²) → σ_A = √148.8 = 12.20% (exact 12.1984%). CV_B = 20.35% / 14.00% = 1.45 (vs. CV_A = 12.20 / 12.00 = 1.02). On a stand-alone basis Stock B is riskier (higher σ and higher CV), though in a portfolio context most investors could regard B as less risky only if its returns had lower correlation with the market (lower beta).',
                formulaLatex: '\\sigma_A = \\sqrt{148.8} = 12.20\\%, \\qquad CV_B = \\frac{20.35}{14.00} = 1.45',
                result: 'σ_A = 12.20%; CV_B = 1.45',
              },
              {
                label: 'c. Sharpe Ratios (r_RF = 2.5%) & Consistency Check',
                detail:
                  'Sharpe_A = (12.0% − 2.5%) / 12.20% = 0.7787 (exact unrounded: 0.7788). Sharpe_B = (14.0% − 2.5%) / 20.35% = 0.5651 (exact unrounded: 0.5652). Yes, both criteria are completely consistent: Stock A has the lower CV (1.02 vs. 1.45) and the higher Sharpe ratio (0.7787 vs. 0.5651), so Stock A dominates on a stand-alone risk-adjusted basis.',
                formulaLatex: '\\text{Sharpe}_A = \\frac{12.0 - 2.5}{12.20} = 0.7787, \\qquad \\text{Sharpe}_B = \\frac{14.0 - 2.5}{20.35} = 0.5651',
                result: 'A: 0.7787 | B: 0.5651 (consistent)',
              },
            ],
          },
          {
            id: 'rr_c1_num_4',
            title: 'Problem 8-18 · Lottery Gamble & Risk Aversion',
            sourceRef: 'Brigham & Houston 15e · Problem 8-18 (pp. 309–310, App. B Verified)',
            difficulty: 'Exam Level',
            marks: 8,
            patternTag: 'Expected Value & Risk Aversion',
            matchedExampleIndex: 2,
            prompt:
              '8-18 EXPECTED RETURNS  Suppose you won the lottery and had two options: (1) receiving $0.5 million or (2) taking a gamble in which, at the flip of a coin, you receive $1 million if a head comes up but receive zero if a tail comes up.\n\na. What is the expected value of the gamble?\nb. Would you take the sure $0.5 million or the gamble?\nc. If you chose the sure $0.5 million, would that indicate that you are a risk averter or a risk seeker?\nd. Suppose the payoff was actually $0.5 million—that was the only choice. You now face the choice of investing it in a U.S. Treasury bond that will return $537,500 at the end of a year or a common stock that has a 50–50 chance of being worthless or worth $1,150,000 at the end of the year.\n  1. The expected profit on the T-bond investment is $37,500. What is the expected dollar profit on the stock investment?\n  2. The expected rate of return on the T-bond investment is 7.5%. What is the expected rate of return on the stock investment?\n  3. Would you invest in the bond or the stock? Why?\n  4. Exactly how large would the expected profit (or the expected rate of return) have to be on the stock investment to make you invest in the stock, given the 7.5% return on the bond?\n  5. How might your decision be affected if, rather than buying one stock for $0.5 million, you could construct a portfolio consisting of 100 stocks with $5,000 invested in each? Each of these stocks has the same return characteristics as the one stock—that is, a 50–50 chance of being worth zero or $11,500 at year-end. Would the correlation between returns on these stocks matter? Explain.',
            parts: [
              { id: 'ev', label: 'a. Expected value of the gamble ($M)', unit: '$M', expected: 0.5, tolerance: 0.01, decimals: 2 },
              { id: 'profit', label: 'd(1). Expected dollar profit on the stock ($)', unit: '$', expected: 75000, tolerance: 100, decimals: 0 },
              { id: 'ret', label: 'd(2). Expected rate of return on the stock (%)', unit: '%', expected: 15.0, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'Part a: 0.5($1.0M) + 0.5($0). Part d(1): Expected ending value = 0.5($1,150,000) + 0.5($0) = $575,000; subtract $500,000 cost.',
              'Part d(2): Divide expected dollar profit by the $500,000 initial investment.',
            ],
            manualFormula: 'E[V] = Σ P_i V_i; E[Profit] = E[V_1] − Cost; E[r] = E[Profit] / Cost',
            solutionSteps: [
              {
                label: 'a. Expected Value of the Coin-Flip Gamble',
                detail: 'E[V] = 0.5($1,000,000) + 0.5($0) = $500,000 = $0.5 million.',
                formulaLatex: 'E[V] = 0.5(\\$1\\text{M}) + 0.5(\\$0) = \\$0.5\\text{M}',
                result: '$0.5 million',
              },
              {
                label: 'b–c. Sure $0.5 Million vs. Gamble (Risk Aversion)',
                detail:
                  'Most people choose the sure $0.5 million rather than risking losing everything for the same expected value. Choosing the sure $0.5 million indicates you are a risk averter (a risk seeker would take the gamble).',
                result: 'Risk averter chooses sure $0.5M',
              },
              {
                label: 'd(1)–d(2). Expected Dollar Profit & Rate of Return on Stock',
                detail:
                  'Expected ending value = 0.5($1,150,000) + 0.5($0) = $575,000. Subtract $500,000 cost → Expected dollar profit = $575,000 − $500,000 = $75,000. Expected rate of return = $75,000 / $500,000 = 15.00%.',
                formulaLatex: 'E[r] = \\frac{\\$575,000 - \\$500,000}{\\$500,000} = \\frac{\\$75,000}{\\$500,000} = 15\\%',
                result: '$75,000 · 15%',
              },
              {
                label: 'd(3)–d(5). Bond vs. Stock, Threshold & 100-Stock Diversification',
                detail:
                  'd(3) Choosing bond vs. stock depends on your degree of risk aversion (15% offers a 7.5% risk premium over the T-bond, but carries a 50% chance of losing everything). d(4) A risk-averse investor requires an expected profit strictly greater than $37,500 (> 7.5%), with the exact required risk premium depending on individual risk aversion. d(5) Holding 100 independent stocks ($5,000 each) keeps the expected profit at $75,000 (15%) while dramatically slashing the risk of losing everything — YES, correlation matters! If returns were perfectly positively correlated (ρ = +1.0), all 100 stocks would fail or succeed together, eliminating diversification.',
                result: 'Threshold > $37,500 (> 7.5%); ρ < +1 drives diversification',
              },
            ],
          },
          {
            id: 'rr_c1_num_5',
            title: 'Integrated Case 8-23 (Parts b–e) · Merrill Finch Stand-Alone Risk',
            sourceRef: 'Brigham & Houston 15e · Integrated Case 8-23(b, c, d, e) (pp. 312–313)',
            difficulty: 'Challenge',
            marks: 10,
            patternTag: 'Two-Stock CV & Sharpe Comparison',
            matchedExampleIndex: 1,
            prompt:
              '8-23 RISK AND RETURN  Assume that you recently graduated with a major in finance. You just landed a job as a financial planner with Merrill Finch Inc., a large financial services corporation. Your first assignment is to invest $100,000 for a client. Because the funds are to be invested in a business at the end of 1 year, you have been instructed to plan for a 1-year holding period. Further, your boss has restricted you to the investment alternatives in the following table, shown with their probabilities and associated outcomes. (For now, disregard the items at the bottom of the data; you will fill in the blanks later.)\n\nNote (a): The estimated returns of U.S. Rubber do not always move in the same direction as the overall economy. For example, when the economy is below average, consumers purchase fewer tires than they would if the economy was stronger. However, if the economy is in a flat-out recession, a large number of consumers who were planning to purchase a new car may choose to wait and instead purchase new tires for the car they currently own. Under these circumstances, we would expect U.S. Rubber’s stock price to be higher if there is a recession than if the economy is just below average.\n\nMerrill Finch’s economic forecasting staff has developed probability estimates for the state of the economy, and its security analysts developed a sophisticated computer program to estimate the rate of return on each alternative under each state of the economy. High Tech Inc. is an electronics firm, Collections Inc. collects past-due debts, and U.S. Rubber manufactures tires and various other rubber and plastics products. Merrill Finch also maintains a “market portfolio” that owns a market-weighted fraction of all publicly traded stocks; you can invest in that portfolio and thus obtain average stock market results. Given the situation described, answer the following questions:\n\nb. Calculate the expected rate of return on each alternative, and fill in the blanks on the row for r̂ in the previous table.\nc. You should recognize that basing a decision solely on expected returns is appropriate only for risk-neutral individuals. Because your client, like most people, is risk-averse, the riskiness of each alternative is an important aspect of the decision. One possible measure of risk is the standard deviation of returns.\n  1. Calculate this value for each alternative and fill in the blank on the row for σ in the table.\n  2. What type of risk is measured by the standard deviation?\n  3. Draw a graph that shows roughly the shape of the probability distributions for High Tech, U.S. Rubber, and T-bills.\nd. Suppose you suddenly remembered that the coefficient of variation (CV) is generally regarded as being a better measure of stand-alone risk than the standard deviation when the alternatives being considered have widely differing expected returns. Calculate the missing CVs, and fill in the blanks on the row for CV in the table. Does the CV produce the same risk rankings as the standard deviation? Explain.\ne. Someone mentioned that you might also want to calculate the Sharpe ratio as a measure of stand-alone risk. Calculate the missing ratios and fill in the blanks on the row for the Sharpe ratio in the table. Briefly explain what the Sharpe ratio actually measures.',
            givenTable: {
              headers: ['State of the Economy', 'Probability', 'T-Bills', 'High Tech', 'Collections', 'U.S. Rubber', 'Market Portfolio', 'Two-Stock Portfolio'],
              rows: [
                ['Recession', '0.1', '3.0%', '(29.5%)', '24.5%', '3.5%ᵃ', '(19.5%)', '(2.5%)'],
                ['Below average', '0.2', '3.0', '(9.5)', '10.5', '(16.5)', '(5.5)', ''],
                ['Average', '0.4', '3.0', '12.5', '(1.0)', '0.5', '7.5', '5.8'],
                ['Above average', '0.2', '3.0', '27.5', '(5.0)', '38.5', '22.5', ''],
                ['Boom', '0.1', '3.0', '42.5', '(20.0)', '23.5', '35.5', '11.3'],
                ['r̂', '', '', '', '1.2%', '7.3%', '8.0%', ''],
                ['σ', '', '0.0', '', '11.2', '18.8', '15.2', '4.6'],
                ['CV', '', '', '', '9.8', '2.6', '1.9', '0.8'],
                ['Sharpe ratio', '', '—', '', '−0.16', '', '', '0.54'],
                ['b', '', '', '', '−0.50', '0.88', '', ''],
              ],
            },
            parts: [
              { id: 'ht_er', label: 'b. High Tech expected return r̂ (%)', unit: '%', expected: 9.9, tolerance: 0.05, decimals: 2 },
              { id: 'ht_sd', label: 'c. High Tech standard deviation σ (%)', unit: '%', expected: 20.04, tolerance: 0.1, decimals: 2 },
              { id: 'ht_cv', label: 'd. High Tech coefficient of variation CV', unit: 'ratio', expected: 2.02, tolerance: 0.04, decimals: 2 },
              { id: 'ht_sh', label: 'e. High Tech Sharpe ratio', unit: 'ratio', expected: 0.344, tolerance: 0.015, decimals: 3 },
              { id: 'usr_sh', label: 'e. U.S. Rubber Sharpe ratio', unit: 'ratio', expected: 0.229, tolerance: 0.015, decimals: 3 },
              { id: 'mkt_sh', label: 'e. Market Portfolio Sharpe ratio', unit: 'ratio', expected: 0.33, tolerance: 0.015, decimals: 3 },
            ],
            hints: [
              'T-Bill return r_RF = 3.0% in every state, so T-Bill r̂ = 3.0%, σ = 0.0%, CV = 0.0.',
              'High Tech r̂ = 0.1(−29.5) + 0.2(−9.5) + 0.4(12.5) + 0.2(27.5) + 0.1(42.5) = 9.90%; σ² = 401.44 (%²).',
            ],
            manualFormula: 'r̂ = Σ P_i r_i; σ = √[Σ P_i(r_i − r̂)²]; CV = σ / r̂; Sharpe = (r̂ − 3.0%) / σ',
            solutionSteps: [
              {
                label: 'b. Expected Rates of Return (Missing r̂ Cells)',
                detail:
                  'T-Bills: 0.1(3.0) + 0.2(3.0) + 0.4(3.0) + 0.2(3.0) + 0.1(3.0) = 3.0%. High Tech: 0.1(−29.5) + 0.2(−9.5) + 0.4(12.5) + 0.2(27.5) + 0.1(42.5) = 9.90%. (Verify given: Collections = 1.15% ≈ 1.2%, U.S. Rubber = 7.30%, Market = 8.00%.)',
                formulaLatex: '\\hat{r}_{\\text{T-Bills}} = 3.0\\%, \\qquad \\hat{r}_{\\text{HT}} = 9.90\\%',
                result: 'T-Bills: 3.0% | High Tech: 9.90%',
              },
              {
                label: 'c. Standard Deviation of High Tech & Risk Type (1–3)',
                detail:
                  'High Tech deviations from 9.90%: [−39.4, −19.4, +2.6, +17.6, +32.6]. Variance σ² = 0.1(1,552.36) + 0.2(376.36) + 0.4(6.76) + 0.2(309.76) + 0.1(1,062.76) = 401.44 (%²) → σ_HT = √401.44 = 20.04% (exact 20.0360%). (Verify given: Coll = 11.23%, USR = 18.82%, Market = 15.16%.) Standard deviation measures stand-alone total risk (tightness around r̂). Graphically, T-Bills are a single vertical spike at 3.0%, High Tech is the widest/flattest bell, and U.S. Rubber sits slightly narrower inside High Tech.',
                formulaLatex: '\\sigma_{\\text{HT}} = \\sqrt{401.44} = 20.04\\%',
                result: '20.04% (stand-alone total risk)',
              },
              {
                label: 'd. Missing Coefficients of Variation & Ranking Flip',
                detail:
                  'T-Bills CV = 0.0% / 3.0% = 0.0. High Tech CV = 20.036% / 9.90% = 2.02 (table rounds to 2.0). No — CV does NOT produce the same ranking as σ! By σ, High Tech (20.0%) looks riskiest and Collections (11.2%) looks safest among stocks; by CV, Collections (9.8) is by far the riskiest per unit of return because its expected return (1.15%) is so low, whereas Market (1.9) and High Tech (2.0) have much lower CVs.',
                formulaLatex: 'CV_{\\text{HT}} = \\frac{20.04}{9.90} = 2.02 \\quad (\\text{vs. } CV_{\\text{Coll}} = \\frac{11.23}{1.15} = 9.77 \\approx 9.8)',
                result: 'T-Bills: 0.0 | High Tech: 2.02 (ranking reverses)',
              },
              {
                label: 'e. Missing Sharpe Ratios (r_RF = 3.0%)',
                detail:
                  'High Tech: (9.90 − 3.00) / 20.036 = 0.3444 (0.34). U.S. Rubber: (7.30 − 3.00) / 18.819 = 0.2285 (0.23). Market: (8.00 − 3.00) / 15.161 = 0.3298 (0.33). The Sharpe ratio measures excess return earned above the risk-free rate per unit of total risk σ (higher is better).',
                formulaLatex: '\\text{Sharpe}_{\\text{HT}} = 0.344, \\quad \\text{Sharpe}_{\\text{USR}} = 0.229, \\quad \\text{Sharpe}_{\\text{Mkt}} = 0.330',
                result: 'HT: 0.344 | USR: 0.229 | Mkt: 0.330',
              },
            ],
          },
        ],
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
      walkthroughs: [
        {
          title: 'Table 8.3 · Finding σ Based on Historical Data (N − 1 Rule)',
          patternTag: 'Single-Stock Est. σ (N − 1)',
          sourceRef: 'Brigham & Houston 15e · Table 8.3, Eq. 8.2a (p. 279)',
          scenario:
            'Using 4 years of actual historical annual returns (2015–2018) from Table 8.3, calculate the historical average return (r_Avg) and the estimated sample standard deviation (Est. σ) using Equation 8.2a (Excel STDEV denominator N − 1 = 3).',
          givenTable: {
            headers: ['Year (1)', 'Return (2)', 'Deviation from Average (3)', 'Squared Deviation (4)'],
            rows: [
              ['2015', '30.0%', '19.8%', '0.0390'],
              ['2016', '−10.0%', '−20.3%', '0.0410'],
              ['2017', '−19.0%', '−29.3%', '0.0856'],
              ['2018', '40.0%', '29.8%', '0.0885'],
              ['Average', '10.3%', 'Sum of Squared Devs (SSDevs):', '0.2541'],
            ],
          },
          steps: [
            {
              label: 'Step 1: Compute 4-Year Historical Average Return (N = 4)',
              detail:
                'Sum the 4 realized annual returns and divide by 4: r_Avg = (30.0% − 10.0% − 19.0% + 40.0%) / 4 = 41.0% / 4 = 10.25% (displayed rounded as 10.3% in Table 8.3).',
              formulaLatex: '\\bar{r}_{\\text{Avg}} = \\frac{30.0 - 10.0 - 19.0 + 40.0}{4} = 10.25\\% \\;(\\approx 10.3\\%)',
              result: '10.25% (10.3% shown)',
            },
            {
              label: 'Step 2: Sum Squared Deviations (SSDevs)',
              detail:
                'Using unrounded 10.25%: (0.1975)² + (−0.2025)² + (−0.2925)² + (0.2975)² = 0.039006 + 0.041006 + 0.085556 + 0.088506 = 0.254075 (Table 8.3 shows 0.2541).',
              formulaLatex: '\\text{SSDevs} = \\sum_{t=1}^{4} (\\bar{r}_t - \\bar{r}_{\\text{Avg}})^2 = 0.2541',
              result: '0.2541',
            },
            {
              label: 'Step 3: Divide by (N − 1) = 3 and Take Square Root (Eq. 8.2a)',
              detail:
                'Sample variance = SSDevs / (N − 1) = 0.254075 / 3 = 0.084692 (0.0847 shown). Estimated σ = √0.084692 = 0.2910 = 29.10% (matches Excel STDEV(B77:B80)).',
              formulaLatex: '\\text{Est. }\\sigma = \\sqrt{\\frac{0.2541}{4 - 1}} = \\sqrt{0.0847} = 29.10\\%',
              result: '29.10%',
            },
          ],
          finalAnswer: 'r_Avg = 10.25% (10.3% rounded) · Est. σ = 29.10%',
          manualFormula: 'r̄ = (1/N) Σ r_t; Est. σ = √[Σ(r_t − r̄)² / (N − 1)]',
        },
        {
          title: '5-Year Historical CV & Sharpe Ratio Comparison (Sec. 8-2D Quick Question)',
          patternTag: 'Historical Mean, SD, CV & Sharpe',
          sourceRef: 'Brigham & Houston 15e · Sec. 8-2D Quick Question (pp. 280–281)',
          scenario:
            'Historical returns for Stocks A and B over the past 5 years are listed below. The risk-free rate is 3%.\na. What are the coefficients of variation for Stocks A and B?\nb. What are the Sharpe ratios for Stocks A and B? Which stock has performed better on a risk-adjusted basis? Explain.',
          givenTable: {
            headers: ['Years', 'Stock A', 'Stock B'],
            rows: [
              ['1', '20.0%', '25.0%'],
              ['2', '30.0', '18.0'],
              ['3', '−2.0', '50.0'],
              ['4', '6.0', '10.0'],
              ['5', '18.0', '21.5'],
            ],
          },
          steps: [
            {
              label: 'Step 1: Compute 5-Year Arithmetic Means (N = 5)',
              detail:
                'Stock A: (20.0% + 30.0% + −2.0% + 6.0% + 18.0%) / 5 = 14.4%. Stock B: (25.0% + 18.0% + 50.0% + 10.0% + 21.5%) / 5 = 24.9%.',
              formulaLatex: '\\bar{r}_A = \\frac{72.0\\%}{5} = 14.4\\%, \\qquad \\bar{r}_B = \\frac{124.5\\%}{5} = 24.9\\%',
              result: 'A: 14.4% | B: 24.9%',
            },
            {
              label: 'Step 2: Compute Sample Standard Deviations (Divide by 5 − 1 = 4)',
              detail:
                'Stock A: [((20.0 − 14.4)² + (30 − 14.4)² + (−2.0 − 14.4)² + (6.0 − 14.4)² + (18.0 − 14.4)²) / 4]^0.5 = √(627.2 / 4) = 12.52%. Stock B: [((25.0 − 24.9)² + (18 − 24.9)² + (50.0 − 24.9)² + (10.0 − 24.9)² + (21.5 − 24.9)²) / 4]^0.5 = √(911.2 / 4) = 15.09%.',
              formulaLatex: '\\text{Est. }\\sigma_A = \\sqrt{\\frac{627.20}{4}} = 12.52\\%, \\qquad \\text{Est. }\\sigma_B = \\sqrt{\\frac{911.20}{4}} = 15.09\\%',
              result: 'A: 12.52% | B: 15.09%',
            },
            {
              label: 'Step 3 (Part a): Coefficients of Variation (CV)',
              detail:
                'Stock A’s CV = 12.52% / 14.4% = 0.87. Stock B’s CV = 15.09% / 24.9% = 0.61.',
              formulaLatex: 'CV_A = \\frac{12.52}{14.4} = 0.87, \\qquad CV_B = \\frac{15.09}{24.9} = 0.61',
              result: 'CV_A = 0.87 | CV_B = 0.61',
            },
            {
              label: 'Step 4 (Part b): Sharpe Ratios (r_RF = 3.0%)',
              detail:
                'Sharpe_A = (14.4% − 3.0%) / 12.52% = 0.91. Sharpe_B = (24.9% − 3.0%) / 15.09% = 1.45. Stock B has the lower CV and the higher Sharpe ratio — indicating that Stock B has performed better on a risk-adjusted basis.',
              formulaLatex: '\\text{Sharpe}_A = \\frac{14.4 - 3.0}{12.52} = 0.91, \\qquad \\text{Sharpe}_B = \\frac{24.9 - 3.0}{15.09} = 1.45',
              result: 'A: 0.91 | B: 1.45 (Stock B wins)',
            },
          ],
          finalAnswer: 'CV_A = 0.87, CV_B = 0.61 · Sharpe_A = 0.91, Sharpe_B = 1.45 (Stock B superior)',
          manualFormula: 'CV = Est. σ / r̄; Sharpe = (r̄ − r_RF) / Est. σ',
        },
      ],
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
        numericals: [
          {
            id: 'rr_c2_num',
            title: 'ST-2 (Parts a–e) · Historical Realized Returns, Est. σ & Sharpe Ratio',
            sourceRef: 'Brigham & Houston 15e · Chapter 8 ST-2 (p. 306, App. A Verified)',
            difficulty: 'Core',
            marks: 8,
            patternTag: 'Historical Mean, SD, CV & Sharpe',
            matchedExampleIndex: 1,
            prompt:
              'ST-2 REALIZED RATES OF RETURN  Stocks A and B have the following historical returns:\n\na. Calculate the average rate of return for each stock during the period 2013 through 2017. Assume that someone held a portfolio consisting of 50% of Stock A and 50% of Stock B. What would the realized rate of return on the portfolio have been in each year from 2013 through 2017? What would the average return on the portfolio have been during that period?\nb. Calculate the standard deviation of returns for each stock and for the portfolio. Use Equation 8.2a.\nc. Assume the risk-free rate during this time was 3.5%. What are the Sharpe ratios for Stocks A and B and the portfolio over this time period using their average returns?\nd. Looking at the annual returns on the two stocks, would you guess that the correlation coefficient between the two stocks is closer to +0.8 or to −0.8?\ne. If more randomly selected stocks had been included in the portfolio, which of the following is the most accurate statement of what would have happened to σ_p?\n  1. σ_p would have remained constant.\n  2. σ_p would have been in the vicinity of 20%.\n  3. σ_p would have declined to zero if enough stocks had been included.',
            givenTable: {
              headers: ['Year', 'Stock A’s Returns, r_A', 'Stock B’s Returns, r_B'],
              rows: [
                ['2013', '(24.25%)', '5.50%'],
                ['2014', '18.50', '26.73'],
                ['2015', '38.67', '48.25'],
                ['2016', '14.33', '(4.50)'],
                ['2017', '39.13', '43.86'],
              ],
            },
            parts: [
              { id: 'ra', label: 'a. Stock A average return (%)', unit: '%', expected: 17.28, tolerance: 0.05, decimals: 2 },
              { id: 'rb', label: 'a. Stock B average return (%)', unit: '%', expected: 23.97, tolerance: 0.05, decimals: 2 },
              { id: 'rab', label: 'a. Portfolio AB average return (%)', unit: '%', expected: 20.62, tolerance: 0.05, decimals: 2 },
              { id: 'sda', label: 'b. Stock A Est. σ (%)', unit: '%', expected: 25.84, tolerance: 0.1, decimals: 2 },
              { id: 'sdab', label: 'b. Portfolio AB Est. σ (%)', unit: '%', expected: 22.96, tolerance: 0.1, decimals: 2 },
              { id: 'shab', label: 'c. Portfolio AB Sharpe ratio', unit: 'ratio', expected: 0.7456, tolerance: 0.01, decimals: 4 },
            ],
            hints: [
              'Each year’s 50/50 portfolio return is 0.5 r_A + 0.5 r_B: [−9.38%, 22.62%, 43.46%, 4.92%, 41.50%].',
              'Use Eq. 8.2a dividing summed squared deviations by (5 − 1) = 4, then Sharpe = (r̄ − 3.5%) / Est. σ.',
            ],
            manualFormula: 'r̄ = (1/N) Σ r_t; Est. σ = √[Σ(r_t − r̄)² / (N − 1)]; Sharpe = (r̄ − r_RF) / Est. σ',
            solutionSteps: [
              {
                label: 'a. Stock A, Stock B & 50/50 Portfolio Average Returns',
                detail:
                  'Stock A: (−24.25 + 18.50 + 38.67 + 14.33 + 39.13) / 5 = 17.28%. Stock B: (5.50 + 26.73 + 48.25 − 4.50 + 43.86) / 5 = 23.97%. Annual 50/50 portfolio returns: 2013 = −9.38%, 2014 = 22.62%, 2015 = 43.46%, 2016 = 4.92%, 2017 = 41.50% → average r_Avg = 20.62% (exact 20.622%).',
                formulaLatex: '\\bar{r}_A = 17.28\\%, \\quad \\bar{r}_B = 23.97\\%, \\quad \\bar{r}_{AB} = 20.62\\%',
                result: 'A: 17.28% | B: 23.97% | AB: 20.62%',
              },
              {
                label: 'b. Estimated Sample Standard Deviations (Eq. 8.2a, N − 1 = 4)',
                detail:
                  'Stock A: √(2,669.89 / 4) = 25.84%. Stock B: √(2,144.43 / 4) = 23.15%. Portfolio AB: √(2,107.76 / 4) = 22.96%.',
                formulaLatex: '\\text{Est. }\\sigma_A = 25.84\\%, \\quad \\text{Est. }\\sigma_B = 23.15\\%, \\quad \\text{Est. }\\sigma_{AB} = 22.96\\%',
                result: 'A: 25.84% | B: 23.15% | AB: 22.96%',
              },
              {
                label: 'c. Sharpe Ratios (r_RF = 3.5%)',
                detail:
                  'Stock A: (17.28 − 3.5) / 25.84 = 0.5333. Stock B: (23.97 − 3.5) / 23.15 = 0.8842. Portfolio AB: (20.62 − 3.5) / 22.96 = 0.7456 (exact unrounded 0.7459).',
                formulaLatex: '\\text{Sharpe}_{AB} = \\frac{20.62\\% - 3.5\\%}{22.96\\%} = 0.7456',
                result: 'A: 0.5333 | B: 0.8842 | AB: 0.7456',
              },
              {
                label: 'd–e. Correlation Estimate & Adding Randomly Selected Stocks',
                detail:
                  'd. Because σ_AB falls only slightly to 22.96%, correlation is closer to +0.8 (exact sample ρ = +0.76). e. Statement 2: σ_p would decline to somewhere in the vicinity of 20% (market risk floor, Figure 8.6).',
                result: 'ρ ≈ +0.8 (exact +0.76) · Statement 2 (~20%)',
              },
            ],
          },
          {
            id: 'rr_c2_num_2',
            title: 'Problem 8-20 · Historical Return, Est. σ & 50/50 Portfolio CV',
            sourceRef: 'Brigham & Houston 15e · Problem 8-20 (p. 310, App. B Verified)',
            difficulty: 'Exam Level',
            marks: 8,
            patternTag: 'Historical Mean, SD, CV & Sharpe',
            matchedExampleIndex: 1,
            prompt:
              '8-20 REALIZED RATES OF RETURN  Stocks A and B have the following historical returns:\n\na. Calculate the average rate of return for each stock during the period 2013 through 2017.\nb. Assume that someone held a portfolio consisting of 50% of Stock A and 50% of Stock B. What would the realized rate of return on the portfolio have been each year? What would the average return on the portfolio have been during this period?\nc. Calculate the standard deviation of returns for each stock and for the portfolio.\nd. Calculate the coefficient of variation for each stock and for the portfolio.\ne. Assuming you are a risk-averse investor, would you prefer to hold Stock A, Stock B, or the portfolio? Why?',
            givenTable: {
              headers: ['Year', 'Stock A’s Returns, r_A', 'Stock B’s Returns, r_B'],
              rows: [
                ['2013', '(18.00%)', '(14.50%)'],
                ['2014', '33.00', '21.80'],
                ['2015', '15.00', '30.50'],
                ['2016', '(0.50)', '(7.60)'],
                ['2017', '27.00', '26.30'],
              ],
            },
            parts: [
              { id: 'rp', label: 'b. Portfolio 5-year average return (%)', unit: '%', expected: 11.3, tolerance: 0.05, decimals: 2 },
              { id: 'sda', label: 'c. Stock A Est. σ (%)', unit: '%', expected: 20.8, tolerance: 0.2, decimals: 1 },
              { id: 'sdp', label: 'c. Portfolio AB Est. σ (%)', unit: '%', expected: 20.1, tolerance: 0.2, decimals: 1 },
              { id: 'cva', label: 'd. Stock A CV_A (same as CV_B)', unit: 'ratio', expected: 1.84, tolerance: 0.04, decimals: 2 },
              { id: 'cvp', label: 'd. Portfolio CV_p', unit: 'ratio', expected: 1.78, tolerance: 0.04, decimals: 2 },
            ],
            hints: [
              'Both Stock A and Stock B average 11.30%. Yearly portfolio returns = [−16.25%, 27.40%, 22.75%, −4.05%, 26.65%].',
              'Sum squared deviations of portfolio ÷ 4 = 405.14 → √405.14 = 20.13% ≈ 20.1%.',
            ],
            manualFormula: 'r̄ = (1/N) Σ r_t; Est. σ = √[Σ(r_t − r̄)² / (N − 1)]; CV = Est. σ / r̄',
            solutionSteps: [
              {
                label: 'a–b. Individual & Annual 50/50 Portfolio Average Returns',
                detail:
                  'Stock A sum = 56.50% → r̄_A = 11.30%. Stock B sum = 56.50% → r̄_B = 11.30%. Yearly 50/50 portfolio returns: 2013 = −16.25%, 2014 = 27.40%, 2015 = 22.75%, 2016 = −4.05%, 2017 = 26.65% → r̄_p = 56.50% / 5 = 11.30%.',
                formulaLatex: '\\bar{r}_A = \\bar{r}_B = \\bar{r}_p = \\frac{56.50\\%}{5} = 11.30\\%',
                result: '11.30%',
              },
              {
                label: 'c. Sample Standard Deviations Est. σ (N − 1 = 4)',
                detail:
                  'Stock A: √(1,728.80 / 4) = 20.79% ≈ 20.8%. Stock B: √(1,726.74 / 4) = 20.78% ≈ 20.8%. Portfolio AB: √(1,620.56 / 4) = 20.13% ≈ 20.1%.',
                formulaLatex: '\\text{Est. }\\sigma_A = 20.8\\%, \\quad \\text{Est. }\\sigma_B = 20.8\\%, \\quad \\text{Est. }\\sigma_p = 20.1\\%',
                result: 'A: 20.8% | B: 20.8% | p: 20.1%',
              },
              {
                label: 'd–e. Coefficients of Variation & Risk-Averse Choice',
                detail:
                  'CV_A = 20.79 / 11.30 = 1.84; CV_B = 20.78 / 11.30 = 1.84; CV_p = 20.13 / 11.30 = 1.78. A risk-averse investor prefers the 50/50 portfolio because it earns the exact same 11.30% average return with lower standard deviation (20.1% vs. 20.8%) and lower CV (1.78 vs. 1.84).',
                formulaLatex: 'CV_A = CV_B = 1.84, \\qquad CV_p = \\frac{20.13}{11.30} = 1.78',
                result: 'CV_A = CV_B = 1.84 · CV_p = 1.78 (choose portfolio)',
              },
            ],
          },
          {
            id: 'rr_c2_num_3',
            title: 'Problem 8-22 (Parts a & b) · Bartman, Reynolds & Winslow 5000 Returns & Est. σ',
            sourceRef: 'Brigham & Houston 15e · Problem 8-22(a, b) (p. 311)',
            difficulty: 'Challenge',
            marks: 10,
            patternTag: 'Single-Stock Est. σ (N − 1)',
            matchedExampleIndex: 0,
            prompt:
              '8-22 EVALUATING RISK AND RETURN  Bartman Industries’s and Reynolds Inc.’s stock prices and dividends, along with the Winslow 5000 Index, are shown here for the period 2012–2017. The Winslow 5000 data are adjusted to include dividends.\n\na. Use the data to calculate annual rates of return for Bartman, Reynolds, and the Winslow 5000 Index. Then calculate each entity’s average return over the 5-year period. (Hint: Remember, returns are calculated by subtracting the beginning price from the ending price to get the capital gain or loss, adding the dividend to the capital gain or loss, and dividing the result by the beginning price. Assume that dividends are already included in the index. Also, you cannot calculate the rate of return for 2012 because you do not have 2011 data.)\nb. Calculate the standard deviations of the returns for Bartman, Reynolds, and the Winslow 5000. (Hint: Use the sample standard deviation formula, Equation 8.2a in this chapter, which corresponds to the STDEV function in Excel.)',
            givenTable: {
              headers: ['Year', 'Bartman Price', 'Bartman Dividend', 'Reynolds Price', 'Reynolds Dividend', 'Winslow 5000 (Incl. Div)'],
              rows: [
                ['2017', '$17.25', '$1.15', '$48.75', '$3.00', '$11,663.98'],
                ['2016', '14.75', '1.06', '52.30', '2.90', '8,785.70'],
                ['2015', '16.50', '1.00', '48.75', '2.75', '8,679.98'],
                ['2014', '10.75', '0.95', '57.25', '2.50', '6,434.03'],
                ['2013', '11.37', '0.90', '60.00', '2.25', '5,602.28'],
                ['2012', '7.62', '0.85', '55.75', '2.00', '4,705.97'],
              ],
            },
            parts: [
              { id: 'b_avg', label: 'a. Bartman 5-yr average return (%)', unit: '%', expected: 29.46, tolerance: 0.15, decimals: 2 },
              { id: 'r_avg', label: 'a. Reynolds 5-yr average return (%)', unit: '%', expected: 2.68, tolerance: 0.1, decimals: 2 },
              { id: 'w_avg', label: 'a. Winslow 5000 5-yr average return (%)', unit: '%', expected: 20.56, tolerance: 0.15, decimals: 2 },
              { id: 'b_sd', label: 'b. Bartman Est. σ (%)', unit: '%', expected: 31.49, tolerance: 0.25, decimals: 2 },
              { id: 'r_sd', label: 'b. Reynolds Est. σ (%)', unit: '%', expected: 9.71, tolerance: 0.15, decimals: 2 },
              { id: 'w_sd', label: 'b. Winslow 5000 Est. σ (%)', unit: '%', expected: 13.82, tolerance: 0.15, decimals: 2 },
            ],
            hints: [
              'Annual return r_t = (P_t − P_{t−1} + D_t) / P_{t−1} (note the table lists 2017 at the top and 2012 at the bottom!).',
              'Use N − 1 = 4 in Eq. 8.2a for all three 5-year series (2013–2017).',
            ],
            manualFormula: 'r_t = (P_t − P_{t−1} + D_t) / P_{t−1}; Est. σ = √[Σ(r_t − r̄)² / (N − 1)]',
            solutionSteps: [
              {
                label: 'a. Annual & 5-Year Average Returns (2013–2017)',
                detail:
                  'Bartman: [61.02%, 2.90%, 62.79%, −4.18%, 24.75%] → avg = 29.46% (exact 29.456%). Reynolds: [11.66%, −0.42%, −10.04%, 13.23%, −1.05%] → avg = 2.68% (exact 2.676%). Winslow 5000 (dividends included): [19.05%, 14.85%, 34.91%, 1.22%, 32.76%] → avg = 20.56% (exact 20.556%).',
                formulaLatex: '\\bar{r}_{\\text{Bart}} = 29.46\\%, \\quad \\bar{r}_{\\text{Rey}} = 2.68\\%, \\quad \\bar{r}_{\\text{Win}} = 20.56\\%',
                result: 'Bart: 29.46% | Rey: 2.68% | Win: 20.56%',
              },
              {
                label: 'b. Sample Standard Deviations Est. σ (Eq. 8.2a, N − 1 = 4)',
                detail:
                  'Bartman: √(3,966.50 / 4) = 31.49%. Reynolds: √(377.35 / 4) = 9.71%. Winslow 5000: √(763.76 / 4) = 13.82%.',
                formulaLatex: '\\sigma_{\\text{Bart}} = 31.49\\%, \\quad \\sigma_{\\text{Rey}} = 9.71\\%, \\quad \\sigma_{\\text{Win}} = 13.82\\%',
                result: 'Bart: 31.49% | Rey: 9.71% | Win: 13.82%',
              },
            ],
          },
          {
            id: 'rr_c2_num_4',
            title: 'Problem 8-22 (Parts c & d) · Bartman, Reynolds & Winslow 5000 CV & Sharpe Ratios',
            sourceRef: 'Brigham & Houston 15e · Problem 8-22(c, d) (p. 311)',
            difficulty: 'Challenge',
            marks: 8,
            patternTag: 'Historical Mean, SD, CV & Sharpe',
            matchedExampleIndex: 1,
            prompt:
              '8-22 EVALUATING RISK AND RETURN  Bartman Industries’s and Reynolds Inc.’s stock prices and dividends, along with the Winslow 5000 Index, are shown here for the period 2012–2017. The Winslow 5000 data are adjusted to include dividends.\n\nc. Calculate the coefficients of variation for Bartman, Reynolds, and the Winslow 5000.\nd. Assume the risk-free rate during this time was 3%. Calculate the Sharpe ratios for Bartman, Reynolds, and the Index over this period using their average returns.',
            givenTable: {
              headers: ['Year', 'Bartman Price', 'Bartman Dividend', 'Reynolds Price', 'Reynolds Dividend', 'Winslow 5000 (Incl. Div)'],
              rows: [
                ['2017', '$17.25', '$1.15', '$48.75', '$3.00', '$11,663.98'],
                ['2016', '14.75', '1.06', '52.30', '2.90', '8,785.70'],
                ['2015', '16.50', '1.00', '48.75', '2.75', '8,679.98'],
                ['2014', '10.75', '0.95', '57.25', '2.50', '6,434.03'],
                ['2013', '11.37', '0.90', '60.00', '2.25', '5,602.28'],
                ['2012', '7.62', '0.85', '55.75', '2.00', '4,705.97'],
              ],
            },
            parts: [
              { id: 'b_cv', label: 'c. Bartman CV', unit: 'ratio', expected: 1.07, tolerance: 0.03, decimals: 2 },
              { id: 'r_cv', label: 'c. Reynolds CV', unit: 'ratio', expected: 3.63, tolerance: 0.08, decimals: 2 },
              { id: 'w_cv', label: 'c. Winslow 5000 CV', unit: 'ratio', expected: 0.67, tolerance: 0.03, decimals: 2 },
              { id: 'b_sh', label: 'd. Bartman Sharpe ratio (r_RF = 3%)', unit: 'ratio', expected: 0.84, tolerance: 0.02, decimals: 3 },
              { id: 'r_sh', label: 'd. Reynolds Sharpe ratio (r_RF = 3%)', unit: 'ratio', expected: -0.033, tolerance: 0.015, decimals: 3 },
              { id: 'w_sh', label: 'd. Winslow 5000 Sharpe ratio (r_RF = 3%)', unit: 'ratio', expected: 1.27, tolerance: 0.02, decimals: 3 },
            ],
            hints: [
              'From Parts a–b: Bartman (r̄ = 29.46%, σ = 31.49%), Reynolds (r̄ = 2.68%, σ = 9.71%), Winslow (r̄ = 20.56%, σ = 13.82%).',
              'CV = Est. σ / r̄; Sharpe = (r̄ − 3.0%) / Est. σ (notice Reynolds earns less than r_RF, so its Sharpe is negative!).',
            ],
            manualFormula: 'CV = Est. σ / r̄; Sharpe = (r̄ − 3.0%) / Est. σ',
            solutionSteps: [
              {
                label: 'c. Coefficients of Variation (CV = Est. σ / r̄)',
                detail:
                  'Bartman: 31.4901% / 29.4561% = 1.07. Reynolds: 9.7128% / 2.6756% = 3.63. Winslow 5000: 13.8181% / 20.5558% = 0.67.',
                formulaLatex: 'CV_{\\text{Bart}} = 1.07, \\quad CV_{\\text{Rey}} = 3.63, \\quad CV_{\\text{Win}} = 0.67',
                result: 'Bart: 1.07 | Rey: 3.63 | Win: 0.67',
              },
              {
                label: 'd. Sharpe Ratios (r_RF = 3.0%)',
                detail:
                  'Bartman: (29.4561% − 3.0%) / 31.4901% = 0.840. Reynolds: (2.6756% − 3.0%) / 9.7128% = −0.033. Winslow 5000: (20.5558% − 3.0%) / 13.8181% = 1.270 (the diversified index dominates both individual stocks on both CV and Sharpe!).',
                formulaLatex: '\\text{Sharpe}_{\\text{Bart}} = 0.840, \\quad \\text{Sharpe}_{\\text{Rey}} = -0.033, \\quad \\text{Sharpe}_{\\text{Win}} = 1.270',
                result: 'Bart: 0.840 | Rey: −0.033 | Win: 1.270',
              },
            ],
          },
        ],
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
      walkthroughs: [
        {
          title: 'Table 8.4 · Expected Return on a Four-Stock Portfolio (Eq. 8.4)',
          patternTag: 'Expected Portfolio Return (r̂_p)',
          sourceRef: 'Brigham & Houston 15e · Table 8.4, Eq. 8.4 (p. 284)',
          scenario:
            'Table 8.4 assumes an analyst estimated returns on four stocks for the coming year and that you had $100,000 and planned to invest $25,000, or 25% of the total, in each stock. Calculate the expected portfolio return, r̂_p.',
          givenTable: {
            headers: ['Stock (1)', 'Expected Return (2)', 'Dollars Invested (3)', 'Percent of Total (w_i) (4)', 'Product: (2) × (4) (5)'],
            rows: [
              ['Microsoft', '7.75%', '$25,000', '25.0%', '1.9375%'],
              ['IBM', '7.25%', '$25,000', '25.0%', '1.8125%'],
              ['GE', '8.75%', '$25,000', '25.0%', '2.1875%'],
              ['Exxon Mobil', '7.75%', '$25,000', '25.0%', '1.9375%'],
              ['Total / Portfolio', '7.875%', '$100,000', '100.0%', '7.875% = Expected r̂_p'],
            ],
          },
          steps: [
            {
              label: 'Step 1: Determine Portfolio Weights (w_i)',
              detail:
                'Divide each stock’s dollar investment by the $100,000 total: w_i = $25,000 / $100,000 = 25.0% (0.25) for each of the four stocks (weights sum to 100.0%).',
              formulaLatex: 'w_1 = w_2 = w_3 = w_4 = \\frac{\\$25,000}{\\$100,000} = 0.25',
              result: '25.0% each',
            },
            {
              label: 'Step 2: Multiply Weights by Expected Returns & Sum (Eq. 8.4)',
              detail:
                'r̂_p = 0.25(7.75%) + 0.25(7.25%) + 0.25(8.75%) + 0.25(7.75%) = 1.9375% + 1.8125% + 2.1875% + 1.9375% = 7.875%.',
              formulaLatex: '\\hat{r}_p = \\sum_{i=1}^{4} w_i \\hat{r}_i = 1.9375\\% + 1.8125\\% + 2.1875\\% + 1.9375\\% = 7.875\\%',
              result: '7.875%',
            },
          ],
          finalAnswer: 'Expected portfolio return r̂_p = 7.875%',
          manualFormula: 'r̂_p = w_1 r̂_1 + w_2 r̂_2 + … + w_N r̂_N = Σ w_i r̂_i',
        },
        {
          title: 'Figure 8.4 · Stocks W and M — Perfect Negative Correlation (ρ = −1.0)',
          patternTag: 'Perfect Negative Correlation (ρ = −1.0)',
          sourceRef: 'Brigham & Houston 15e · Figure 8.4 (pp. 285–286)',
          scenario:
            'Figure 8.4 gives data on Stocks W and M individually and on a portfolio with 50% in each stock from 2014 through 2018. Compare their standalone average returns and standard deviations with Portfolio WM’s return, σ_p, and correlation coefficient ρ.',
          givenTable: {
            headers: ['Year', 'Stock W', 'Stock M', 'Portfolio WM (50/50)'],
            rows: [
              ['2014', '40%', '−10%', '15%'],
              ['2015', '−10%', '40%', '15%'],
              ['2016', '40%', '−10%', '15%'],
              ['2017', '−10%', '40%', '15%'],
              ['2018', '15%', '15%', '15%'],
              ['Avg return', '15.00%', '15.00%', '15.00%'],
              ['σ', '25.00%', '25.00%', '0.00%'],
            ],
          },
          steps: [
            {
              label: 'Step 1: Verify Standalone Means & Standard Deviations',
              detail:
                'Both Stock W and Stock M average 15.00%, with standalone sample standard deviations Est. σ = 25.00% (√(2,500 / 4) = 25.00%) — very risky if held alone.',
              formulaLatex: '\\bar{r}_W = \\bar{r}_M = 15.00\\%, \\qquad \\sigma_W = \\sigma_M = 25.00\\%',
              result: 'r̄ = 15.00%, σ = 25.00% each',
            },
            {
              label: 'Step 2: Verify Correlation & 50/50 Portfolio WM Risk Elimination',
              detail:
                'When W falls to −10%, M rises to +40%, and vice versa (correlation coefficient ρ = −1.00). Combining them 50/50 produces a constant 15% return every single year, driving σ_WM down to 0.00%. (By contrast, if ρ = +1.0, diversification would be completely useless and σ_p would stay 25.00%.)',
              formulaLatex: '\\sigma_{WM} = \\sqrt{(0.5)^2(25)^2 + (0.5)^2(25)^2 + 2(0.5)(0.5)(-1.0)(25)(25)} = 0.00\\%',
              result: 'σ_WM = 0.00% (ρ = −1.00)',
            },
          ],
          finalAnswer: 'r̄_WM = 15.00% · σ_WM = 0.00% (all risk diversified away at ρ = −1.00)',
          manualFormula: 'σ_p = √[w_1²σ_1² + w_2²σ_2² + 2w_1w_2ρ_12σ_1σ_2]',
        },
        {
          title: 'Figure 8.5 · Stocks W and Y — Partial Correlation (ρ = +0.35)',
          patternTag: 'Partial Correlation (ρ = +0.35)',
          sourceRef: 'Brigham & Houston 15e · Figure 8.5 (pp. 286–287)',
          scenario:
            'In reality, most stocks are positively correlated, but not perfectly so (average pair ρ ≈ 0.30). Figure 8.5 illustrates two stocks, W and Y, with correlation coefficient ρ = +0.35 combined 50/50 into Portfolio WY. Verify that diversification still lowers σ_p below the individual stocks’ σ.',
          givenTable: {
            headers: ['Year', 'Stock W', 'Stock Y', 'Portfolio WY (50/50)'],
            rows: [
              ['2014', '40%', '40%', '40.0%'],
              ['2015', '−10%', '15%', '2.5%'],
              ['2016', '35%', '−5%', '15.0%'],
              ['2017', '−5%', '−10%', '−7.5%'],
              ['2018', '15%', '35%', '25.0%'],
              ['Avg return', '15.00%', '15.00%', '15.00%'],
              ['σ', '22.64%', '22.64%', '18.62%'],
            ],
          },
          steps: [
            {
              label: 'Step 1: Verify Standalone Means & Standard Deviations',
              detail:
                'Stock W and Stock Y each average 15.00%, with standalone sample standard deviations Est. σ = √(2,050 / 4) = 22.64% (exact 22.6385%).',
              formulaLatex: '\\bar{r}_W = \\bar{r}_Y = 15.00\\%, \\qquad \\sigma_W = \\sigma_Y = 22.64\\%',
              result: 'r̄ = 15.00%, σ = 22.64% each',
            },
            {
              label: 'Step 2: Verify Correlation & Reduced Portfolio Standard Deviation',
              detail:
                'Exact sample correlation ρ = +0.3537 (displayed 0.35 in Figure 8.5). Holding 50% W and 50% Y preserves the 15.00% average return while cutting standard deviation to √(1,387.5 / 4) = 18.62% — strictly below 22.64%!',
              formulaLatex: '\\sigma_{WY} = \\sqrt{(0.5)^2(22.64)^2 + (0.5)^2(22.64)^2 + 2(0.5)(0.5)(0.3537)(22.64)^2} = 18.62\\%',
              result: 'σ_WY = 18.62% < 22.64%',
            },
          ],
          finalAnswer: 'r̄_WY = 15.00% · σ_WY = 18.62% (reduced from 22.64% at ρ = +0.35)',
          manualFormula: 'Whenever ρ < +1.0, σ_p < w_1σ_1 + w_2σ_2 (partial diversification)',
        },
      ],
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
        numericals: [
          {
            id: 'rr_c3_num',
            title: 'Sec. 8-3 Quick Question · Portfolio SD Upper Bound & Beta',
            sourceRef: 'Brigham & Houston 15e · Sec. 8-3 Quick Question (p. 294)',
            difficulty: 'Core',
            marks: 5,
            patternTag: 'Partial Correlation (ρ = +0.35)',
            matchedExampleIndex: 2,
            prompt:
              'Portfolio P consists of two stocks: 50% is invested in Stock A and 50% is invested in Stock B. Stock A has a standard deviation of 25% and a beta of 1.2, and Stock B has a standard deviation of 35% and a beta of 0.80. The correlation between these stocks is 0.4.\n\na. What is the standard deviation of Portfolio P?\n  1. Less than 30%\n  2. 30%\n  3. More than 30%\nb. What is the beta of Portfolio P?\nc. Which stock is riskier to a diversified investor?',
            parts: [
              { id: 'bound', label: 'a. Weighted-average SD upper bound (σ_p < this) (%)', unit: '%', expected: 30.0, tolerance: 0.05, decimals: 2 },
              { id: 'bp', label: 'b. Beta of Portfolio P (b_p)', unit: '', expected: 1.0, tolerance: 0.02, decimals: 2 },
            ],
            hints: [
              'No calculation is needed for part a: whenever ρ < 1.0, σ_p is strictly less than w_Aσ_A + w_Bσ_B.',
              'Unlike σ_p, portfolio beta IS a weighted average: b_p = 0.5(1.2) + 0.5(0.8).',
            ],
            manualFormula: 'σ_p < w_Aσ_A + w_Bσ_B when ρ < 1.0; b_p = w_A b_A + w_B b_B',
            solutionSteps: [
              {
                label: 'a. Standard Deviation of Portfolio P (Choice 1: Less than 30%)',
                detail:
                  'No calculation is needed to answer this question: the weighted average of the individual SDs is 0.5(25%) + 0.5(35%) = 30%. Because the correlation is 0.4 < 1.0, σ_p is strictly less than 30% (bonus exact check: √[(0.5)²(25)² + (0.5)²(35)² + 2(0.5)(0.5)(0.4)(25)(35)] = √637.50 = 25.25%).',
                formulaLatex: 'w_A\\sigma_A + w_B\\sigma_B = 30\\% \\implies \\sigma_p < 30\\% \\;(25.25\\%\\text{ exact})',
                result: 'Less than 30% (25.25% exact)',
              },
              {
                label: 'b. Beta of Portfolio P (b_p)',
                detail: 'The beta of a portfolio equals the weighted average of the individual stocks’ betas: b_p = 0.5(1.2) + 0.5(0.8) = 1.0.',
                formulaLatex: 'b_p = 0.5(1.2) + 0.5(0.8) = 1.0',
                result: '1.0',
              },
              {
                label: 'c. Which Stock Is Riskier to a Diversified Investor?',
                detail:
                  'The relevant measure of risk to a diversified investor is beta, so a diversified investor views the higher-beta stock (Stock A, b = 1.2) as being more risky despite its lower stand-alone σ (25% vs. 35%).',
                result: 'Stock A (higher beta = 1.2)',
              },
            ],
          },
          {
            id: 'rr_c3_num_2',
            title: 'Problem 8-13 · Equal-Weighted 3-Stock Fund P',
            sourceRef: 'Brigham & Houston 15e · Problem 8-13 (p. 309)',
            difficulty: 'Exam Level',
            marks: 8,
            patternTag: 'Expected Portfolio Return (r̂_p)',
            matchedExampleIndex: 0,
            prompt:
              '8-13 CAPM, PORTFOLIO RISK, AND RETURN  Consider the following information for Stocks A, B, and C. The returns on the three stocks are positively correlated, but they are not perfectly correlated. (That is, each of the correlation coefficients is between 0 and 1.)\n\nFund P has one-third of its funds invested in each of the three stocks. The risk-free rate is 5.5%, and the market is in equilibrium. (That is, required returns equal expected returns.)\n\na. What is the market risk premium (r_M − r_RF)?\nb. What is the beta of Fund P?\nc. What is the required return of Fund P?\nd. Would you expect the standard deviation of Fund P to be less than 15%, equal to 15%, or greater than 15%? Explain.',
            givenTable: {
              headers: ['Stock', 'Expected Return', 'Standard Deviation', 'Beta'],
              rows: [
                ['A', '9.55%', '15%', '0.9'],
                ['B', '10.45', '15', '1.1'],
                ['C', '12.70', '15', '1.6'],
              ],
            },
            parts: [
              { id: 'rpm', label: 'a. Market risk premium (r_M − r_RF) (%)', unit: '%', expected: 4.5, tolerance: 0.05, decimals: 2 },
              { id: 'bp', label: 'b. Beta of Fund P (b_p)', unit: '', expected: 1.2, tolerance: 0.02, decimals: 2 },
              { id: 'rp', label: 'c. Required return of Fund P (%)', unit: '%', expected: 10.9, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'Part a: Plug Stock A into SML (equilibrium means r̂_A = r_A): 9.55% = 5.5% + 0.9(RP_M).',
              'Part b: b_p = (1/3)(0.9 + 1.1 + 1.6). Part c: r_p = 5.5% + b_p(RP_M) = (1/3)(9.55 + 10.45 + 12.70).',
            ],
            manualFormula: 'RP_M = (r_A − r_RF) / b_A; b_p = Σ w_i b_i; r_p = Σ w_i r_i',
            solutionSteps: [
              {
                label: 'a. Market Risk Premium (r_M − r_RF)',
                detail:
                  'Using equilibrium Stock A: 9.55% = 5.5% + 0.9(RP_M) → RP_M = (9.55% − 5.5%) / 0.9 = 4.05% / 0.9 = 4.50%. (Check Stock B: (10.45 − 5.5) / 1.1 = 4.50%; Stock C: (12.70 − 5.5) / 1.6 = 4.50%.)',
                formulaLatex: 'RP_M = \\frac{9.55\\% - 5.5\\%}{0.9} = 4.50\\%',
                result: '4.50%',
              },
              {
                label: 'b. Beta of Fund P',
                detail: 'Equal one-third weights: b_p = (1/3)(0.9) + (1/3)(1.1) + (1/3)(1.6) = 3.6 / 3 = 1.20.',
                formulaLatex: 'b_p = \\frac{0.9 + 1.1 + 1.6}{3} = 1.20',
                result: '1.20',
              },
              {
                label: 'c. Required Return of Fund P',
                detail:
                  'Using SML: r_p = 5.5% + 1.20(4.50%) = 5.5% + 5.40% = 10.90% (equivalently, weighted average return = (9.55% + 10.45% + 12.70%) / 3 = 32.70% / 3 = 10.90%).',
                formulaLatex: 'r_p = 5.5\\% + 1.20(4.50\\%) = 10.90\\%',
                result: '10.90%',
              },
              {
                label: 'd. Standard Deviation of Fund P',
                detail:
                  'Less than 15%. Because each pairwise correlation coefficient is strictly less than +1.0 (between 0 and 1), imperfect co-movement diversifies away unsystematic risk, making Fund P’s σ_p strictly smaller than the 15% weighted average.',
                result: 'Less than 15%',
              },
            ],
          },
          {
            id: 'rr_c3_num_3',
            title: 'Problem 8-19 · CV vs. Diversified Portfolio (Stocks X & Y)',
            sourceRef: 'Brigham & Houston 15e · Problem 8-19 (p. 310)',
            difficulty: 'Exam Level',
            marks: 8,
            patternTag: 'Expected Portfolio Return (r̂_p)',
            matchedExampleIndex: 0,
            prompt:
              '8-19 EVALUATING RISK AND RETURN  Stock X has a 10% expected return, a beta coefficient of 0.9, and a 35% standard deviation of expected returns. Stock Y has a 12.5% expected return, a beta coefficient of 1.2, and a 25% standard deviation. The risk-free rate is 6%, and the market risk premium is 5%.\n\na. Calculate each stock’s coefficient of variation.\nb. Which stock is riskier for a diversified investor?\nc. Calculate each stock’s required rate of return.\nd. On the basis of the two stocks’ expected and required returns, which stock would be more attractive to a diversified investor?\ne. Calculate the required return of a portfolio that has $7,500 invested in Stock X and $2,500 invested in Stock Y.\nf. If the market risk premium increased to 6%, which of the two stocks would have the larger increase in its required return?',
            parts: [
              { id: 'cvx', label: 'a. Coefficient of variation of Stock X', unit: 'ratio', expected: 3.5, tolerance: 0.02, decimals: 2 },
              { id: 'cvy', label: 'a. Coefficient of variation of Stock Y', unit: 'ratio', expected: 2.0, tolerance: 0.02, decimals: 2 },
              { id: 'rx', label: 'c. Required return of Stock X (%)', unit: '%', expected: 10.5, tolerance: 0.05, decimals: 2 },
              { id: 'ry', label: 'c. Required return of Stock Y (%)', unit: '%', expected: 12.0, tolerance: 0.05, decimals: 2 },
              { id: 'rp', label: 'e. Required return of $7,500 X / $2,500 Y portfolio (%)', unit: '%', expected: 10.88, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'CV = σ / r̂; required return uses r_RF = 6% and RP_M = 5% (do NOT subtract r_RF from RP_M).',
              'Weights: w_X = 7,500 / 10,000 = 0.75, w_Y = 0.25.',
            ],
            manualFormula: 'CV = σ / r̂; r_i = r_RF + (RP_M)b_i; r_p = w_X r_X + w_Y r_Y',
            solutionSteps: [
              {
                label: 'a. Coefficients of Variation',
                detail: 'CV_X = 35% / 10% = 3.50. CV_Y = 25% / 12.5% = 2.00.',
                formulaLatex: 'CV_X = \\frac{35}{10} = 3.50, \\qquad CV_Y = \\frac{25}{12.5} = 2.00',
                result: 'X: 3.50 | Y: 2.00',
              },
              {
                label: 'b. Riskier Stock for a Diversified Investor',
                detail:
                  'Stock Y is riskier for a diversified investor because its beta (1.2) is higher than Stock X’s beta (0.9), even though Y has lower stand-alone σ (25% vs. 35%).',
                result: 'Stock Y (b_Y = 1.2 > b_X = 0.9)',
              },
              {
                label: 'c–d. Required Returns & Attractiveness',
                detail:
                  'r_X = 6% + 0.9(5%) = 10.50% (expected 10.0% < 10.50%, negative alpha −0.5%). r_Y = 6% + 1.2(5%) = 12.00% (expected 12.5% > 12.00%, positive alpha +0.5%). Stock Y is more attractive to a diversified investor.',
                formulaLatex: 'r_X = 6\\% + 0.9(5\\%) = 10.50\\%, \\qquad r_Y = 6\\% + 1.2(5\\%) = 12.00\\%',
                result: 'r_X = 10.50% | r_Y = 12.00% (Stock Y attractive)',
              },
              {
                label: 'e–f. Portfolio Required Return & RP_M Increase to 6%',
                detail:
                  'e. Total = $10,000 (w_X = 0.75, w_Y = 0.25): r_p = 0.75(10.50%) + 0.25(12.00%) = 10.875% ≈ 10.88% (equivalently b_p = 0.975 → 6% + 0.975(5%) = 10.875%). f. Raising RP_M by +1% adds +0.9% to Stock X vs. +1.2% to Stock Y, so Stock Y has the larger increase.',
                formulaLatex: 'r_p = 0.75(10.50\\%) + 0.25(12.00\\%) = 10.875\\% \\approx 10.88\\%',
                result: 'r_p = 10.88% · Stock Y rises more (+1.2% vs. +0.9%)',
              },
            ],
          },
          {
            id: 'rr_c3_num_4',
            title: 'Integrated Case 8-23 (Parts f–h) · Two-Stock Countercyclical Portfolio',
            sourceRef: 'Brigham & Houston 15e · Integrated Case 8-23(f, g, h) (pp. 312–313)',
            difficulty: 'Challenge',
            marks: 10,
            patternTag: 'Perfect Negative Correlation (ρ = −1.0)',
            matchedExampleIndex: 1,
            prompt:
              '8-23 RISK AND RETURN  Assume that you recently graduated with a major in finance. You just landed a job as a financial planner with Merrill Finch Inc., a large financial services corporation. Your first assignment is to invest $100,000 for a client. Because the funds are to be invested in a business at the end of 1 year, you have been instructed to plan for a 1-year holding period. Further, your boss has restricted you to the investment alternatives in the following table, shown with their probabilities and associated outcomes.\n\nNote (a): The estimated returns of U.S. Rubber do not always move in the same direction as the overall economy. For example, when the economy is below average, consumers purchase fewer tires than they would if the economy was stronger. However, if the economy is in a flat-out recession, a large number of consumers who were planning to purchase a new car may choose to wait and instead purchase new tires for the car they currently own. Under these circumstances, we would expect U.S. Rubber’s stock price to be higher if there is a recession than if the economy is just below average.\n\nf. Suppose you created a two-stock portfolio by investing $50,000 in High Tech and $50,000 in Collections.\n  1. Calculate the expected return (r̂_p), the standard deviation (σ_p), the coefficient of variation (CV_p), and the Sharpe ratio for this portfolio, and fill in the appropriate blanks in the table.\n  2. How does the riskiness of this two-stock portfolio compare with the riskiness of the individual stocks if they were held in isolation?\ng. Suppose an investor starts with a portfolio consisting of one randomly selected stock.\n  1. What would happen to the riskiness and to the expected return of the portfolio as more randomly selected stocks were added to the portfolio?\n  2. What is the implication for investors? Draw a graph of the two portfolios to illustrate your answer.\nh. 1. Should the effects of a portfolio impact the way investors think about the riskiness of individual stocks?\n  2. If you decided to hold a one-stock portfolio (and consequently were exposed to more risk than diversified investors), could you expect to be compensated for all of your risk; that is, could you earn a risk premium on the part of your risk that you could have eliminated by diversifying?',
            givenTable: {
              headers: ['State of the Economy', 'Probability', 'T-Bills', 'High Tech', 'Collections', 'U.S. Rubber', 'Market Portfolio', 'Two-Stock Portfolio'],
              rows: [
                ['Recession', '0.1', '3.0%', '(29.5%)', '24.5%', '3.5%ᵃ', '(19.5%)', '(2.5%)'],
                ['Below average', '0.2', '3.0', '(9.5)', '10.5', '(16.5)', '(5.5)', ''],
                ['Average', '0.4', '3.0', '12.5', '(1.0)', '0.5', '7.5', '5.8'],
                ['Above average', '0.2', '3.0', '27.5', '(5.0)', '38.5', '22.5', ''],
                ['Boom', '0.1', '3.0', '42.5', '(20.0)', '23.5', '35.5', '11.3'],
                ['r̂', '', '', '', '1.2%', '7.3%', '8.0%', ''],
                ['σ', '', '0.0', '', '11.2', '18.8', '15.2', '4.6'],
                ['CV', '', '', '', '9.8', '2.6', '1.9', '0.8'],
                ['Sharpe ratio', '', '—', '', '−0.16', '', '', '0.54'],
                ['b', '', '', '', '−0.50', '0.88', '', ''],
              ],
            },
            parts: [
              { id: 'rp', label: 'f(1). 50/50 HT + Collections r̂_p (%)', unit: '%', expected: 5.53, tolerance: 0.08, decimals: 2 },
              { id: 'sigp', label: 'f(1). Two-stock portfolio σ_p (%)', unit: '%', expected: 4.62, tolerance: 0.1, decimals: 2 },
              { id: 'cvp', label: 'f(1). Two-stock portfolio CV_p', unit: 'ratio', expected: 0.84, tolerance: 0.05, decimals: 2 },
              { id: 'shp', label: 'f(1). Two-stock portfolio Sharpe ratio', unit: 'ratio', expected: 0.547, tolerance: 0.02, decimals: 3 },
            ],
            hints: [
              'Compute the 50/50 return in each state first: Below avg = 0.5(−9.5 + 10.5) = +0.50%; Above avg = 0.5(27.5 − 5.0) = +11.25%.',
              'Use the 5-state probability distribution directly (or two-asset SD with ρ(HT, Coll) = −0.9825!).',
            ],
            manualFormula: 'r_{p,i} = 0.5 r_{HT,i} + 0.5 r_{Coll,i}; r̂_p = Σ P_i r_{p,i}; σ_p = √[Σ P_i(r_{p,i} − r̂_p)²]',
            solutionSteps: [
              {
                label: 'f(1). State Returns & Expected Return r̂_p',
                detail:
                  'Recession = −2.50%, Below average = 0.5(−9.5 + 10.5) = +0.50%, Average = +5.75% (5.8% shown), Above average = 0.5(27.5 − 5.0) = +11.25%, Boom = +11.25% (11.3% shown). Expected return r̂_p = 0.1(−2.50) + 0.2(0.50) + 0.4(5.75) + 0.2(11.25) + 0.1(11.25) = 5.525% ≈ 5.53% (5.5% rounded).',
                formulaLatex: '\\hat{r}_p = 5.525\\% \\approx 5.53\\%',
                result: '5.53%',
              },
              {
                label: 'f(1). Standard Deviation, CV & Sharpe Ratio',
                detail:
                  'Variance σ_p² = 0.1(−8.025)² + 0.2(−5.025)² + 0.4(0.225)² + 0.2(5.725)² + 0.1(5.725)² = 21.3431 (%²) → σ_p = √21.3431 = 4.62% (4.6% shown; ρ = −0.9825!). CV_p = 4.6199 / 5.525 = 0.836 (0.8 shown). Sharpe_p = (5.525 − 3.00) / 4.6199 = 0.547 (0.54 shown).',
                formulaLatex: '\\sigma_p = 4.62\\%, \\quad CV_p = 0.84, \\quad \\text{Sharpe}_p = 0.547',
                result: 'σ = 4.62% | CV = 0.84 | Sharpe = 0.547',
              },
              {
                label: 'f(2), g & h. Risk Reduction & Market Compensation',
                detail:
                  'f(2) Combining countercyclical Collections with High Tech slashes σ_p to 4.62% — far lower than either stock alone (20.04% and 11.23%) because ρ = −0.9825! g. Adding randomly selected stocks reduces total portfolio risk toward the ~20% market risk floor while leaving expected return equal to the average return of the included stocks; investors should hold well-diversified portfolios. h. Yes — stand-alone σ includes diversifiable risk, so a one-stock investor will NOT be compensated with a risk premium for company-specific risk that diversified investors eliminate.',
                result: 'No premium for diversifiable risk',
              },
            ],
          },
        ],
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
      walkthroughs: [
        {
          title: 'ST-3 · ECRI Corporation Portfolio Beta & Strategic Reallocation',
          patternTag: 'Weighted-Average Beta & Reallocation',
          sourceRef: 'Brigham & Houston 15e · Chapter 8 ST-3 (p. 306, App. A Verified)',
          scenario:
            'ST-3 BETA AND THE REQUIRED RATE OF RETURN  ECRI Corporation is a holding company with four main subsidiaries. The percentage of its capital invested in each of the subsidiaries (and their respective betas) are as follows:\na. What is the holding company’s beta?\nb. If the risk-free rate is 4% and the market risk premium is 5%, what is the holding company’s required rate of return?\nc. ECRI is considering a change in its strategic focus; it will reduce its reliance on the electric utility subsidiary, so the percentage of its capital in this subsidiary will be reduced to 50%. At the same time, it will increase its reliance on the international/special projects division, so the percentage of its capital in that subsidiary will rise to 15%. What will the company’s required rate of return be after these changes?',
          givenTable: {
            headers: ['Subsidiary', 'Percentage of Capital', 'Beta'],
            rows: [
              ['Electric utility', '60%', '0.70'],
              ['Cable company', '25', '0.90'],
              ['Real estate development', '10', '1.30'],
              ['International/special projects', '5', '1.50'],
            ],
          },
          steps: [
            {
              label: 'Step 1 (Part a): Initial Holding Company Beta (Eq. 8.5)',
              detail:
                'b = (0.6)(0.70) + (0.25)(0.90) + (0.1)(1.30) + (0.05)(1.50) = 0.42 + 0.225 + 0.13 + 0.075 = 0.85.',
              formulaLatex: 'b = 0.60(0.70) + 0.25(0.90) + 0.10(1.30) + 0.05(1.50) = 0.85',
              result: '0.85',
            },
            {
              label: 'Step 2 (Part b): Initial CAPM Required Return',
              detail: 'r_RF = 4%, RP_M = 5%, b = 0.85 → r = 4% + (5%)(0.85) = 8.25%.',
              formulaLatex: 'r = 4\\% + (5\\%)(0.85) = 8.25\\%',
              result: '8.25%',
            },
            {
              label: 'Step 3 (Part c): New Beta & Required Return After Reallocation',
              detail:
                'b_N = (0.5)(0.70) + (0.25)(0.90) + (0.1)(1.30) + (0.15)(1.50) = 0.35 + 0.225 + 0.13 + 0.225 = 0.93. Then r = 4% + (5%)(0.93) = 8.65%.',
              formulaLatex: 'b_N = 0.93 \\implies r = 4\\% + (5\\%)(0.93) = 8.65\\%',
              result: 'b_N = 0.93 → r = 8.65%',
            },
          ],
          finalAnswer: 'Initial: b = 0.85, r = 8.25% · Revised: b_N = 0.93, r = 8.65%',
          manualFormula: 'b_p = Σ w_i b_i; r_p = r_RF + (RP_M)b_p',
        },
        {
          title: 'Sec. 8-3C · 3-Stock $100,000 Portfolio Stock Swap',
          patternTag: 'Equal-Weight Stock Swap',
          sourceRef: 'Brigham & Houston 15e · Sec. 8-3C, Eq. 8.5 (p. 293)',
          scenario:
            'An investor holds a $100,000 portfolio consisting of $33,333.33 invested in each of three stocks, and each of the stocks has a beta of 0.70. Suppose one of the existing stocks is sold and replaced by a stock with b_i = 2.00. What is the new portfolio beta? What if instead a stock with b_i = 0.20 had been added?',
          steps: [
            {
              label: 'Step 1: Initial Portfolio Beta',
              detail: 'b_p = 0.333(0.70) + 0.333(0.70) + 0.333(0.70) = 0.70.',
              formulaLatex: 'b_p = 0.333(0.70) + 0.333(0.70) + 0.333(0.70) = 0.70',
              result: '0.70',
            },
            {
              label: 'Step 2: Swap One Stock for b_i = 2.00',
              detail:
                'b_p2 = 0.333(0.70) + 0.333(0.70) + 0.333(2.00) = 1.13 (shortcut: 0.70 + (2.00 − 0.70) / 3 = 0.70 + 0.433 = 1.1333).',
              formulaLatex: 'b_{p2} = 0.333(0.70) + 0.333(0.70) + 0.333(2.00) = 1.13',
              result: '1.13',
            },
            {
              label: 'Step 3: Alternative Swap for b_i = 0.20',
              detail:
                'Replacing one b = 0.70 stock with b_i = 0.20 lowers portfolio beta to 0.70 + (0.20 − 0.70) / 3 = 0.53 (exact 0.5333).',
              formulaLatex: 'b_{p3} = 0.70 + \\frac{0.20 - 0.70}{3} = 0.53',
              result: '0.53',
            },
          ],
          finalAnswer: 'Swap to b = 2.00 → b_p = 1.13 · Swap to b = 0.20 → b_p = 0.53',
          manualFormula: 'b_new = b_old + (b_bought − b_sold) / N',
        },
        {
          title: 'Sec. 8-3C SelfTest · Two-Stock Dollar-Weighted Portfolio Beta',
          patternTag: 'Two-Stock Dollar-Weighted Beta',
          sourceRef: 'Brigham & Houston 15e · Sec. 8-3C SelfTest (p. 295)',
          scenario:
            'An investor has a two-stock portfolio with $25,000 invested in Stock X and $50,000 invested in Stock Y. X’s beta is 1.50, and Y’s beta is 0.60. What is the beta of the investor’s portfolio?',
          steps: [
            {
              label: 'Step 1: Compute Dollar Weights',
              detail:
                'Total portfolio = $25,000 + $50,000 = $75,000. Weights: w_X = 25,000 / 75,000 = 1/3 (33.33%), w_Y = 50,000 / 75,000 = 2/3 (66.67%).',
              formulaLatex: 'w_X = \\frac{25,000}{75,000} = \\frac{1}{3}, \\qquad w_Y = \\frac{50,000}{75,000} = \\frac{2}{3}',
              result: 'w_X = 1/3, w_Y = 2/3',
            },
            {
              label: 'Step 2: Weighted-Average Beta (Eq. 8.5)',
              detail: 'b_p = (1/3)(1.50) + (2/3)(0.60) = 0.50 + 0.40 = 0.90.',
              formulaLatex: 'b_p = \\frac{1}{3}(1.50) + \\frac{2}{3}(0.60) = 0.90',
              result: '0.90',
            },
          ],
          finalAnswer: 'b_p = 0.90',
          manualFormula: 'b_p = ($X · b_X + $Y · b_Y) / ($X + $Y)',
        },
        {
          title: 'Figure 8.7 · Betas: Relative Volatility of Stocks H, A, and L',
          patternTag: 'Regression Slope / Rise-Over-Run Beta',
          sourceRef: 'Brigham & Houston 15e · Figure 8.7 (pp. 290–291)',
          scenario:
            'Figure 8.7 plots 5 years of historical returns for the market (r_M) and three stocks — H (high), A (average), and L (low). Using the rise-over-run method (or Excel SLOPE), verify the beta coefficients of Stocks H, A, and L.',
          givenTable: {
            headers: ['Year', 'r_M', 'r_H', 'r_A', 'r_L'],
            rows: [
              ['1', '10.0%', '10.0%', '10.0%', '10.0%'],
              ['2', '20.0%', '30.0%', '20.0%', '15.0%'],
              ['3', '−10.0%', '−30.0%', '−10.0%', '0.0%'],
              ['4', '0.0%', '−10.0%', '0.0%', '5.0%'],
              ['5', '5.0%', '0.0%', '5.0%', '7.5%'],
            ],
          },
          steps: [
            {
              label: 'Step 1: Compute Market Change (Run)',
              detail:
                'When the market rises from −10% (Year 3) to +20% (Year 2), the horizontal run is 20% − (−10%) = +30%.',
              formulaLatex: '\\Delta r_M = 20\\% - (-10\\%) = 30\\%',
              result: '30%',
            },
            {
              label: 'Step 2: Divide Stock Changes (Rise) by Market Change (Run)',
              detail:
                'Stock H rises from −30% to +30% (+60%): b_H = 60 / 30 = 2.0. Stock A rises from −10% to +20% (+30%): b_A = 30 / 30 = 1.0. Stock L rises from 0% to +15% (+15%): b_L = 15 / 30 = 0.5. (In general, when points scatter around a trend line, use Excel =SLOPE(stock, market) or Cov(r_i, r_M) / Var(r_M).)',
              formulaLatex: 'b_H = \\frac{60}{30} = 2.0, \\quad b_A = \\frac{30}{30} = 1.0, \\quad b_L = \\frac{15}{30} = 0.5',
              result: 'H: 2.0 | A: 1.0 | L: 0.5',
            },
          ],
          finalAnswer: 'b_H = 2.0 · b_A = 1.0 · b_L = 0.5',
          manualFormula: 'b_i = Rise / Run = Cov(r_i, r_M) / Var(r_M) = =SLOPE(r_i, r_M)',
        },
      ],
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
        numericals: [
          {
            id: 'rr_c4_num',
            title: 'Problem 8-2 · Two-Stock Portfolio Beta',
            sourceRef: 'Brigham & Houston 15e · Problem 8-2 (p. 308, App. B Verified)',
            difficulty: 'Core',
            marks: 4,
            patternTag: 'Two-Stock Dollar-Weighted Beta',
            matchedExampleIndex: 2,
            prompt:
              '8-2 PORTFOLIO BETA  An individual has $20,000 invested in a stock with a beta of 0.6 and another $75,000 invested in a stock with a beta of 2.5. If these are the only two investments in her portfolio, what is her portfolio’s beta?',
            parts: [
              { id: 'bp', label: 'Portfolio beta (b_p)', unit: '', expected: 2.1, tolerance: 0.01, decimals: 2 },
            ],
            hints: ['Total portfolio value = $20,000 + $75,000 = $95,000. Weight each beta by dollars ÷ $95,000.'],
            manualFormula: 'b_p = ($20,000 · 0.6 + $75,000 · 2.5) / $95,000',
            solutionSteps: [
              {
                label: 'Compute Dollar-Weighted Portfolio Beta (Eq. 8.5)',
                detail:
                  'b_p = ($20,000 × 0.6 + $75,000 × 2.5) / $95,000 = ($12,000 + $187,500) / $95,000 = $199,500 / $95,000 = 2.10.',
                formulaLatex: 'b_p = \\frac{20,000(0.6) + 75,000(2.5)}{95,000} = \\frac{199,500}{95,000} = 2.10',
                result: '2.10',
              },
            ],
          },
          {
            id: 'rr_c4_num_2',
            title: 'Problem 8-8 · Equilibrium Beta Coefficient',
            sourceRef: 'Brigham & Houston 15e · Problem 8-8 (p. 308, App. B Verified)',
            difficulty: 'Core',
            marks: 4,
            patternTag: 'Weighted-Average Beta & Reallocation',
            matchedExampleIndex: 0,
            prompt:
              '8-8 BETA COEFFICIENT  Given the following information, determine the beta coefficient for Stock L that is consistent with equilibrium: r̂_L = 10.5%; r_RF = 3.5%; r_M = 9.5%.',
            parts: [
              { id: 'bl', label: 'Stock L equilibrium beta (b_L)', unit: '', expected: 1.1667, tolerance: 0.01, decimals: 4 },
            ],
            hints: ['In equilibrium r̂_L = r_L. Rearrange the SML: b_L = (r̂_L − r_RF) / (r_M − r_RF).'],
            manualFormula: 'b_L = (r̂_L − r_RF) / (r_M − r_RF)',
            solutionSteps: [
              {
                label: 'Solve CAPM SML for Beta b_L',
                detail:
                  'RP_M = r_M − r_RF = 9.5% − 3.5% = 6.0%. Therefore b_L = (10.5% − 3.5%) / 6.0% = 7.0% / 6.0% = 1.1667.',
                formulaLatex: 'b_L = \\frac{10.5\\% - 3.5\\%}{9.5\\% - 3.5\\%} = \\frac{7.0\\%}{6.0\\%} = 1.1667',
                result: '1.1667',
              },
            ],
          },
          {
            id: 'rr_c4_num_3',
            title: 'Problem 8-7 · Four-Stock $4.82M Fund Beta & Required Return',
            sourceRef: 'Brigham & Houston 15e · Problem 8-7 (p. 308)',
            difficulty: 'Exam Level',
            marks: 6,
            patternTag: 'Weighted-Average Beta & Reallocation',
            matchedExampleIndex: 0,
            prompt:
              '8-7 PORTFOLIO REQUIRED RETURN  Suppose you are the money manager of a $4.82 million investment fund. The fund consists of four stocks with the following investments and betas:\n\nIf the market’s required rate of return is 8% and the risk-free rate is 4%, what is the fund’s required rate of return?',
            givenTable: {
              headers: ['Stock', 'Investment', 'Beta'],
              rows: [
                ['A', '$460,000', '1.50'],
                ['B', '500,000', '(0.50)'],
                ['C', '1,260,000', '1.25'],
                ['D', '2,600,000', '0.75'],
              ],
            },
            parts: [
              { id: 'bp', label: 'Fund portfolio beta (b_p)', unit: '', expected: 0.8226, tolerance: 0.01, decimals: 4 },
              { id: 'rp', label: 'Fund required rate of return (%)', unit: '%', expected: 7.29, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'Watch the parentheses: Stock B has beta −0.50!',
              'Market required return r_M = 8% means RP_M = 8% − 4% = 4%.',
            ],
            manualFormula: 'b_p = Σ w_i b_i; r_p = r_RF + (r_M − r_RF)b_p',
            solutionSteps: [
              {
                label: 'Step 1: Compute Fund Portfolio Beta b_p',
                detail:
                  'Total = $4,820,000. b_p = [460(1.50) + 500(−0.50) + 1,260(1.25) + 2,600(0.75)] / 4,820 = (690 − 250 + 1,575 + 1,950) / 4,820 = 3,965 / 4,820 = 0.8226.',
                formulaLatex: 'b_p = \\frac{690 - 250 + 1,575 + 1,950}{4,820} = \\frac{3,965}{4,820} = 0.8226',
                result: '0.8226',
              },
              {
                label: 'Step 2: Apply CAPM SML',
                detail: 'RP_M = 8.0% − 4.0% = 4.0%. r_p = 4.0% + (4.0%)(0.8226) = 7.2905% ≈ 7.29%.',
                formulaLatex: 'r_p = 4.0\\% + (8.0\\% - 4.0\\%)(0.8226) = 7.29\\%',
                result: '7.29%',
              },
            ],
          },
          {
            id: 'rr_c4_num_4',
            title: 'Problem 8-14 · Diversified 20-Stock Portfolio Stock Swap',
            sourceRef: 'Brigham & Houston 15e · Problem 8-14 (p. 309, App. B Verified)',
            difficulty: 'Exam Level',
            marks: 5,
            patternTag: 'Equal-Weight Stock Swap',
            matchedExampleIndex: 1,
            prompt:
              '8-14 PORTFOLIO BETA  Suppose you held a diversified portfolio consisting of a $7,500 investment in each of 20 different common stocks. The portfolio’s beta is 1.25. Now suppose you decided to sell one of the stocks in your portfolio with a beta of 1.0 for $7,500 and use the proceeds to buy another stock with a beta of 0.80. What would your portfolio’s new beta be?',
            parts: [
              { id: 'bn', label: 'New portfolio beta (b_N)', unit: '', expected: 1.24, tolerance: 0.005, decimals: 2 },
            ],
            hints: ['Each of the 20 equal-weight stocks has weight 1/20 = 0.05.'],
            manualFormula: 'b_N = b_old + (b_bought − b_sold) / N',
            solutionSteps: [
              {
                label: 'Apply Equal-Weight Stock Swap Formula',
                detail:
                  'Each stock represents 1/20 = 5% of the $150,000 portfolio. Replacing b_sold = 1.00 with b_bought = 0.80 changes beta by (0.80 − 1.00) / 20 = −0.01 → b_N = 1.25 − 0.01 = 1.24.',
                formulaLatex: 'b_N = 1.25 + \\frac{0.80 - 1.00}{20} = 1.24',
                result: '1.24',
              },
            ],
          },
          {
            id: 'rr_c4_num_5',
            title: 'Problem 8-17 · $20M Mutual Fund Adding $5M New Stocks',
            sourceRef: 'Brigham & Houston 15e · Problem 8-17 (p. 309)',
            difficulty: 'Challenge',
            marks: 7,
            patternTag: 'Weighted-Average Beta & Reallocation',
            matchedExampleIndex: 0,
            prompt:
              '8-17 PORTFOLIO BETA  A mutual fund manager has a $20 million portfolio with a beta of 1.7. The risk-free rate is 4.5%, and the market risk premium is 7%. The manager expects to receive an additional $5 million, which she plans to invest in a number of stocks. After investing the additional funds, she wants the fund’s required return to be 15%. What should be the average beta of the new stocks added to the portfolio?',
            parts: [
              { id: 'btarget', label: 'Target total portfolio beta (b_target)', unit: '', expected: 1.5, tolerance: 0.01, decimals: 2 },
              { id: 'bnew', label: 'Required average beta of new $5M stocks', unit: '', expected: 0.7, tolerance: 0.02, decimals: 2 },
            ],
            hints: [
              'First solve CAPM for target beta: 15% = 4.5% + 7%(b_target).',
              'Total new portfolio = $25M, so weights are 20/25 = 0.80 (old) and 5/25 = 0.20 (new).',
            ],
            manualFormula: 'b_target = (r_target − r_RF) / RP_M; b_target = 0.80(b_old) + 0.20(b_new)',
            solutionSteps: [
              {
                label: 'Step 1: Solve for Target Portfolio Beta b_target',
                detail:
                  'Using r_target = 15%, r_RF = 4.5%, and RP_M = 7%: b_target = (15.0% − 4.5%) / 7.0% = 10.5% / 7.0% = 1.50.',
                formulaLatex: 'b_{\\text{target}} = \\frac{15.0\\% - 4.5\\%}{7.0\\%} = 1.50',
                result: '1.50',
              },
              {
                label: 'Step 2: Solve for Average Beta of the New $5M Stocks',
                detail:
                  'New total fund = $20M + $5M = $25M (weights 0.80 old and 0.20 new). Set 1.50 = 0.80(1.70) + 0.20(b_new) = 1.36 + 0.20 b_new → b_new = (1.50 − 1.36) / 0.20 = 0.14 / 0.20 = 0.70.',
                formulaLatex: 'b_{\\text{new}} = \\frac{1.50 - 0.80(1.70)}{0.20} = \\frac{0.14}{0.20} = 0.70',
                result: '0.70',
              },
            ],
          },
        ],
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
      walkthroughs: [
        {
          title: 'Sec. 8-4, Fig. 8.8 & Sec. 8-4C · Baseline SML & Keller Medical Beta Shift',
          patternTag: 'Baseline CAPM & Beta Shift',
          sourceRef: 'Brigham & Houston 15e · Sec. 8-4, Fig. 8.8 & Sec. 8-4C (pp. 296–297, 299, 302)',
          scenario:
            'Assume r_RF = 3% and r_M = 8% (so RP_M = 5%). Calculate the required returns for Stock L (b_L = 0.5), Stock A (b_A = 1.0), and Stock H (b_H = 2.0) using the SML equation (Eq. 8.7). Then evaluate Keller Medical Products (Sec. 8-4C), whose beta increases from 1.20 to 2.00.',
          givenTable: {
            headers: ['Security (Fig. 8.8)', 'Beta', 'Required Return r_i'],
            rows: [
              ['Riskless asset', '0.0', '3.00%'],
              ['Stock L', '0.5', '5.50%'],
              ['Stock A', '1.0', '8.00%'],
              ['Stock H', '2.0', '13.00%'],
            ],
          },
          steps: [
            {
              label: 'Step 1: Market Risk Premium & Stocks L, A, H (Eq. 8.7)',
              detail:
                'RP_M = r_M − r_RF = 8% − 3% = 5%. Stock L: 3% + (5%)(0.5) = 5.5%. Stock A: 3% + (5%)(1.0) = 8% = r_M. Stock H: 3% + (5%)(2.0) = 13%.',
              formulaLatex: 'r_L = 3\\% + (8\\% - 3\\%)(0.5) = 5.5\\%, \\quad r_A = 8\\%, \\quad r_H = 13\\%',
              result: 'L: 5.5% | A: 8% | H: 13%',
            },
            {
              label: 'Step 2: Keller Medical Beta Jump (1.20 → 2.00)',
              detail:
                'r_1 = 3% + (8% − 3%)1.20 = 9%. After beta rises to 2.00: r_2 = 3% + (8% − 3%)2.0 = 13% (+4 percentage points).',
              formulaLatex: 'r_1 = 3\\% + 5\\%(1.20) = 9\\% \\longrightarrow r_2 = 3\\% + 5\\%(2.0) = 13\\%',
              result: '9% → 13%',
            },
          ],
          finalAnswer: 'r_L = 5.5% · r_A = 8% · r_H = 13% · Keller: 9% → 13%',
          manualFormula: 'r_i = r_RF + (r_M − r_RF)b_i = r_RF + (RP_M)b_i',
        },
        {
          title: 'Sec. 8-4A & Fig. 8.9 · Parallel SML Shift From +2% Expected Inflation',
          patternTag: 'Parallel Inflation Shift (ΔIP)',
          sourceRef: 'Brigham & Houston 15e · Sec. 8-4A & Fig. 8.9 (pp. 298–300)',
          scenario:
            'In Figure 8.8, r_RF1 = 3% consists of a 1% real risk-free rate (r*) plus a 2% inflation premium (IP). Suppose expected inflation rises by 2 percentage points to 4%, while risk aversion (RP_M = 5%) stays constant. Show how SML_1 shifts to SML_2.',
          steps: [
            {
              label: 'Step 1: Raise the Intercept r_RF by ΔIP = +2%',
              detail:
                'r_RF2 = r* + IP_new = 1% + 4% = 5% (up from 3%). Because the same inflation premium is built into both riskless and risky assets, r_M also rises by 2 percentage points from 8% to 10%.',
              formulaLatex: 'r_{RF2} = 1\\% + 4\\% = 5\\%, \\qquad r_{M2} = 8\\% + 2\\% = 10\\%',
              result: 'r_RF: 3% → 5% | r_M: 8% → 10%',
            },
            {
              label: 'Step 2: Constant Slope Gives Parallel Upward Shift',
              detail:
                'RP_M stays 10% − 5% = 5%. SML_1 = 3% + 5%(b_i) shifts upward in parallel to SML_2 = 5% + 5%(b_i): every risky security’s required return rises by exactly 2 percentage points regardless of beta.',
              formulaLatex: 'SML_1 = 3\\% + 5\\%(b_i) \\;\\longrightarrow\\; SML_2 = 5\\% + 5\\%(b_i)',
              result: 'Δr_i = +2.0% for all betas',
            },
          ],
          finalAnswer: 'Parallel shift: SML_2 = 5% + 5%(b_i) (all stocks +2%)',
          manualFormula: 'r_RF = r* + IP; parallel shift adds ΔIP equally to r_RF, r_M, and every r_i',
        },
        {
          title: 'Sec. 8-4B Quick Question · Increased Risk Aversion (SML Slope Rotation)',
          patternTag: 'SML Slope Rotation (ΔRP_M)',
          sourceRef: 'Brigham & Houston 15e · Sec. 8-4B Quick Question (p. 301)',
          scenario:
            'The risk-free rate is 3%, and the market risk premium (r_M − r_RF) is 4%. Stock A has a beta of 1.2, and Stock B has a beta of 0.8.\na. What is the required rate of return on each stock?\nb. Assume that investors become less willing to take on risk (i.e., they become more risk-averse), so the market risk premium rises from 4% to 6%. Assume that the risk-free rate remains constant. What effect will this have on the required rates of return on the two stocks?',
          steps: [
            {
              label: 'Step 1 (Part a): Initial Required Returns (RP_M = 4%)',
              detail:
                'r_A = 3% + 4%(1.2) = 7.8%. r_B = 3% + 4%(0.8) = 6.2%.',
              formulaLatex: 'r_A = 3\\% + 4\\%(1.2) = 7.8\\%, \\qquad r_B = 3\\% + 4\\%(0.8) = 6.2\\%',
              result: 'A: 7.8% | B: 6.2%',
            },
            {
              label: 'Step 2 (Part b): After RP_M Rises From 4% to 6% (Fixed r_RF = 3%)',
              detail:
                'r_A = 3% + 6%(1.2) = 10.2% (+2.4%). r_B = 3% + 6%(0.8) = 7.8% (+1.6%). Stock A’s required return increases more than Stock B’s because Stock A has a higher beta — shifts in risk aversion have a more pronounced effect on riskier stocks.',
              formulaLatex: 'r_A = 3\\% + 6\\%(1.2) = 10.2\\%, \\qquad r_B = 3\\% + 6\\%(0.8) = 7.8\\%',
              result: 'A: 10.2% (+2.4%) | B: 7.8% (+1.6%)',
            },
          ],
          finalAnswer: 'Initial: A = 7.8%, B = 6.2% · After RP_M → 6%: A = 10.2%, B = 7.8%',
          manualFormula: 'Δr_i = b_i · ΔRP_M when r_RF stays fixed',
        },
      ],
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
        numericals: [
          {
            id: 'rr_c5_num',
            title: 'Problem 8-3 · Required Rate of Return',
            sourceRef: 'Brigham & Houston 15e · Problem 8-3 (p. 308)',
            difficulty: 'Core',
            marks: 3,
            patternTag: 'Baseline CAPM & Beta Shift',
            matchedExampleIndex: 0,
            prompt:
              '8-3 REQUIRED RATE OF RETURN  Assume that the risk-free rate is 5.5% and the required return on the market is 12%. What is the required rate of return on a stock with a beta of 2?',
            parts: [
              { id: 'ri', label: 'Required rate of return (%)', unit: '%', expected: 18.5, tolerance: 0.05, decimals: 2 },
            ],
            hints: ['Because 12% is r_M (not RP_M), compute RP_M = 12% − 5.5% = 6.5% first.'],
            manualFormula: 'r_i = r_RF + (r_M − r_RF)b_i',
            solutionSteps: [
              {
                label: 'Apply CAPM SML Equation',
                detail: 'r_i = 5.5% + (12% − 5.5%)(2) = 5.5% + 13.0% = 18.5%.',
                formulaLatex: 'r_i = 5.5\\% + (12.0\\% - 5.5\\%)(2) = 18.5\\%',
                result: '18.5%',
              },
            ],
          },
          {
            id: 'rr_c5_num_2',
            title: 'Problem 8-4 · Expected & Required Returns (Given RP_M)',
            sourceRef: 'Brigham & Houston 15e · Problem 8-4 (p. 308, App. B Verified)',
            difficulty: 'Core',
            marks: 4,
            patternTag: 'Baseline CAPM & Beta Shift',
            matchedExampleIndex: 0,
            prompt:
              '8-4 EXPECTED AND REQUIRED RATES OF RETURN  Assume that the risk-free rate is 3.5% and the market risk premium is 4%. What is the required return for the overall stock market? What is the required rate of return on a stock with a beta of 0.8?',
            parts: [
              { id: 'rm', label: 'Overall market required return r_M (%)', unit: '%', expected: 7.5, tolerance: 0.05, decimals: 2 },
              { id: 'ri', label: 'Stock required return (b = 0.8) (%)', unit: '%', expected: 6.7, tolerance: 0.05, decimals: 2 },
            ],
            hints: ['“Market risk premium” ALREADY equals (r_M − r_RF) = 4% — do NOT subtract r_RF again!'],
            manualFormula: 'r_M = r_RF + RP_M; r_i = r_RF + (RP_M)b_i',
            solutionSteps: [
              {
                label: 'Market & Individual Stock Required Returns',
                detail: 'r_M = 3.5% + 4.0% = 7.5%. For b = 0.8: r = 3.5% + 4.0%(0.8) = 3.5% + 3.2% = 6.7%.',
                formulaLatex: 'r_M = 3.5\\% + 4.0\\% = 7.5\\%, \\qquad r = 3.5\\% + 4.0\\%(0.8) = 6.7\\%',
                result: 'r_M = 7.5% · r = 6.7%',
              },
            ],
          },
          {
            id: 'rr_c5_num_3',
            title: 'Problem 8-5 · Beta & Required Return After RP_M Increase',
            sourceRef: 'Brigham & Houston 15e · Problem 8-5 (p. 308)',
            difficulty: 'Exam Level',
            marks: 5,
            patternTag: 'SML Slope Rotation (ΔRP_M)',
            matchedExampleIndex: 2,
            prompt:
              '8-5 BETA AND REQUIRED RATE OF RETURN  A stock has a required return of 9%, the risk-free rate is 4.5%, and the market risk premium is 3%.\na. What is the stock’s beta?\nb. If the market risk premium increased to 5%, what would happen to the stock’s required rate of return? Assume that the risk-free rate and the beta remain unchanged.',
            parts: [
              { id: 'b', label: 'a. Stock beta (b)', unit: '', expected: 1.5, tolerance: 0.02, decimals: 2 },
              { id: 'rnew', label: 'b. New required return at RP_M = 5% (%)', unit: '%', expected: 12.0, tolerance: 0.05, decimals: 2 },
            ],
            hints: ['Part a: 9% = 4.5% + 3%(b). Part b: Keep r_RF = 4.5% and your beta constant, replace RP_M with 5%.'],
            manualFormula: 'b = (r_i − r_RF) / RP_M; r_new = r_RF + b · RP_M,new',
            solutionSteps: [
              {
                label: 'a. Solve for Beta b',
                detail: 'b = (9.0% − 4.5%) / 3.0% = 4.5% / 3.0% = 1.50.',
                formulaLatex: 'b = \\frac{9.0\\% - 4.5\\%}{3.0\\%} = 1.50',
                result: '1.50',
              },
              {
                label: 'b. New Required Return at RP_M = 5%',
                detail: 'r_new = 4.5% + 1.50(5.0%) = 4.5% + 7.5% = 12.00% (an increase of +3.0 percentage points).',
                formulaLatex: 'r_{\\text{new}} = 4.5\\% + 1.50(5.0\\%) = 12.00\\%',
                result: '12.0% (+3.0% pts)',
              },
            ],
          },
          {
            id: 'rr_c5_num_4',
            title: 'Problem 8-12 · Parallel SML Shift vs. Slope Rotation',
            sourceRef: 'Brigham & Houston 15e · Problem 8-12 (p. 309, App. B Verified)',
            difficulty: 'Exam Level',
            marks: 7,
            patternTag: 'Parallel Inflation Shift (ΔIP)',
            matchedExampleIndex: 1,
            prompt:
              '8-12 REQUIRED RATE OF RETURN  Suppose r_RF = 4%, r_M = 10%, and b_i = 1.4.\na. What is r_i, the required rate of return on Stock i?\nb. Now suppose that r_RF (1) increases to 5% or (2) decreases to 3%. The slope of the SML remains constant. How would this affect r_M and r_i?\nc. Now assume that r_RF remains at 4%, but r_M (1) increases to 12% or (2) falls to 9%. The slope of the SML does not remain constant. How would these changes affect r_i?',
            parts: [
              { id: 'ri_a', label: 'a. Initial required return r_i (%)', unit: '%', expected: 12.4, tolerance: 0.05, decimals: 2 },
              { id: 'rm_b1', label: 'b(1). New r_M if r_RF → 5% (constant slope) (%)', unit: '%', expected: 11.0, tolerance: 0.05, decimals: 2 },
              { id: 'ri_b1', label: 'b(1). New r_i if r_RF → 5% (%)', unit: '%', expected: 13.4, tolerance: 0.05, decimals: 2 },
              { id: 'rm_b2', label: 'b(2). New r_M if r_RF → 3% (constant slope) (%)', unit: '%', expected: 9.0, tolerance: 0.05, decimals: 2 },
              { id: 'ri_b2', label: 'b(2). New r_i if r_RF → 3% (%)', unit: '%', expected: 11.4, tolerance: 0.05, decimals: 2 },
              { id: 'ri_c1', label: 'c(1). New r_i if r_M → 12% (fixed r_RF = 4%) (%)', unit: '%', expected: 15.2, tolerance: 0.05, decimals: 2 },
              { id: 'ri_c2', label: 'c(2). New r_i if r_M → 9% (fixed r_RF = 4%) (%)', unit: '%', expected: 11.0, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'Part b: Constant slope means RP_M stays 6% (parallel shift: both r_M and r_i shift equally with r_RF!).',
              'Part c: Fixed r_RF = 4% means RP_M changes (slope rotation: 12% − 4% = 8%, and 9% − 4% = 5%).',
            ],
            manualFormula: 'Δr_i = ΔIP + b_i(ΔRP_M)',
            solutionSteps: [
              {
                label: 'a. Initial Required Return r_i',
                detail: 'RP_M = 10% − 4% = 6%. r_i = 4% + (6%)(1.4) = 12.4%.',
                formulaLatex: 'r_i = 4\\% + (10\\% - 4\\%)(1.4) = 12.4\\%',
                result: '12.4%',
              },
              {
                label: 'b. Parallel SML Shifts (Slope Fixed at RP_M = 6%)',
                detail:
                  'b(1) r_RF → 5% (+1%): r_M rises to 11% and r_i = 5% + 6%(1.4) = 13.4%. b(2) r_RF → 3% (−1%): r_M falls to 9% and r_i = 3% + 6%(1.4) = 11.4%.',
                formulaLatex: 'b(1): r_M = 11\\%, r_i = 13.4\\% \\quad | \\quad b(2): r_M = 9\\%, r_i = 11.4\\%',
                result: 'b(1): 11%, 13.4% | b(2): 9%, 11.4%',
              },
              {
                label: 'c. SML Slope Rotations (r_RF Fixed at 4%)',
                detail:
                  'c(1) r_M → 12% (RP_M = 8%): r_i = 4% + 8%(1.4) = 15.2%. c(2) r_M → 9% (RP_M = 5%): r_i = 4% + 5%(1.4) = 11.0%.',
                formulaLatex: 'c(1): r_i = 4\\% + 8\\%(1.4) = 15.2\\% \\quad | \\quad c(2): r_i = 4\\% + 5\\%(1.4) = 11.0\\%',
                result: 'c(1): 15.2% | c(2): 11.0%',
              },
            ],
          },
          {
            id: 'rr_c5_num_5',
            title: 'Problem 8-15 · HRI vs. LRI Inflation Drop & Required Return Spread',
            sourceRef: 'Brigham & Houston 15e · Problem 8-15 (p. 309)',
            difficulty: 'Challenge',
            marks: 7,
            patternTag: 'Parallel Inflation Shift (ΔIP)',
            matchedExampleIndex: 1,
            prompt:
              '8-15 CAPM AND REQUIRED RETURN  HR Industries (HRI) has a beta of 1.6; LR Industries’s (LRI) beta is 0.8. The risk-free rate is 6%, and the required rate of return on an average stock is 13%. The expected rate of inflation built into r_RF falls by 1.5 percentage points, the real risk-free rate remains constant, the required return on the market falls to 10.5%, and all betas remain constant. After all of these changes, what will be the difference in the required returns for HRI and LRI?',
            parts: [
              { id: 'spread', label: 'Difference in required returns (r_HRI − r_LRI) (%)', unit: '%', expected: 4.8, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'New r_RF = 6.0% − 1.5% = 4.5% and new r_M = 10.5%, so new RP_M = 10.5% − 4.5% = 6.0%.',
              'Compute r_HRI and r_LRI separately — or shortcut (b_HRI − b_LRI) × RP_M,new!',
            ],
            manualFormula: 'r_RF,new = r_RF − ΔIP; r_HRI − r_LRI = (b_HRI − b_LRI)(r_M,new − r_RF,new)',
            solutionSteps: [
              {
                label: 'Step 1: Update r_RF and New Market Risk Premium RP_M',
                detail:
                  'Expected inflation drops 1.5 percentage points while r* is constant → r_RF,new = 6.0% − 1.5% = 4.5%. With r_M,new = 10.5%, the new market risk premium is RP_M,new = 10.5% − 4.5% = 6.0% (down from 7.0%).',
                formulaLatex: 'r_{RF,\\text{new}} = 4.5\\%, \\qquad RP_{M,\\text{new}} = 10.5\\% - 4.5\\% = 6.0\\%',
                result: 'RP_M,new = 6.0%',
              },
              {
                label: 'Step 2: Compute Both Required Returns & Spread',
                detail:
                  'r_HRI = 4.5% + 1.6(6.0%) = 14.10%. r_LRI = 4.5% + 0.8(6.0%) = 9.30%. Spread = 14.10% − 9.30% = 4.80% (shortcut: (1.6 − 0.8)(6.0%) = 4.80%).',
                formulaLatex: 'r_{\\text{HRI}} - r_{\\text{LRI}} = 14.10\\% - 9.30\\% = (1.6 - 0.8)(6.0\\%) = 4.80\\%',
                result: '4.80%',
              },
            ],
          },
        ],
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
