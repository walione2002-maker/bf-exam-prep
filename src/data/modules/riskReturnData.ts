import type { ModuleSectionContent } from '../../types';

export const riskReturnData: ModuleSectionContent = {
  id: 'risk-return',
  overview:
    'Risk & Rates of Return (Syllabus Ch 8 · Brigham & Ehrhardt 16e Ch 6) splits total risk into diversifiable (company-specific) risk that vanishes in a portfolio and non-diversifiable market risk measured by Beta. Master discrete vs. historical risk calculations, portfolio beta, CAPM, and Security Market Line (SML) shifts.',
  learningGoals: [
    'Compute Expected Return, Variance, Standard Deviation (σ), and Coefficient of Variation (CV) for discrete state probabilities.',
    'Compute Historical Average Return and Sample Standard Deviation S using T - 1 degrees of freedom (matching Excel STDEV.S).',
    'Explain diversification via correlation ρ and calculate Portfolio Beta and Historical Beta (b_i = Cov(r_i, r_M) / Var(r_M)).',
    'Apply the CAPM Security Market Line (r_i = r_RF + (r_M - r_RF)b_i) and distinguish parallel inflation shifts from slope (risk-aversion) shifts.',
  ],
  analogy: {
    title: 'Umbrellas & Ice Cream Trucks — Why Portfolios Shrink Risk',
    headline: 'Total risk drops dramatically when you combine businesses that react differently to the weather.',
    paragraphs: [
      'Suppose you own only an ice-cream stand: sunny summers make you rich, rainy summers crush you. That volatility is stand-alone risk. Now partner 50/50 with an umbrella vendor: rain booms umbrellas while sun booms ice cream—your combined income becomes remarkably steady.',
      'However, if a nationwide recession hits, BOTH ice cream and umbrellas drop together. Diversification wipes out company-specific shocks (unsystematic risk), leaving only economy-wide market risk (systematic risk), which CAPM prices through Beta.',
    ],
    takeaway:
      'Well-diversified investors care about Market Risk (Beta), NOT Stand-Alone Standard Deviation (σ). Required return compensates ONLY for Beta.',
  },
  keyFormulas: [
    {
      label: 'Discrete Expected Return & SD',
      latex: '\\hat{r} = \\sum_{i=1}^n P_i r_i \\qquad \\sigma = \\sqrt{\\sum_{i=1}^n P_i (r_i - \\hat{r})^2} \\qquad CV = \\frac{\\sigma}{\\hat{r}}',
      note: 'Stand-alone risk per unit of expected return',
    },
    {
      label: 'Historical Sample SD (T - 1)',
      latex: '\\bar{r}_{\\text{Avg}} = \\frac{1}{T}\\sum_{t=1}^T r_t \\qquad S = \\sqrt{\\frac{\\sum_{t=1}^T (r_t - \\bar{r}_{\\text{Avg}})^2}{T - 1}}',
      note: 'Always divide by T - 1 for historical samples!',
    },
    {
      label: 'Beta & Portfolio Beta',
      latex: 'b_i = \\frac{\\text{Cov}(r_i, r_M)}{\\sigma_M^2} = \\frac{\\sigma_i}{\\sigma_M}\\rho_{i,M} \\qquad b_p = \\sum_{i=1}^n w_i b_i',
      note: 'Market beta = 1.0; portfolio beta is weighted sum',
    },
    {
      label: 'CAPM Security Market Line (SML)',
      latex: 'r_i = r_{RF} + (r_M - r_{RF})b_i = r_{RF} + (RP_M)b_i',
      note: 'Intercept = r_RF; Slope = Market Risk Premium RP_M',
    },
  ],
  mentalModelTitle: 'Stand-Alone Risk vs. Portfolio Beta & CAPM Equilibrium',
  mentalModelPoints: [
    {
      title: '1. Discrete Probability vs. Historical Sample Formula Trap',
      detail:
        'When given economic states with probabilities P_i summing to 1.0, sum P_i(r_i - r_hat)^2 directly (NO division by n-1). When given T past years of realized returns, divide squared deviations by (T - 1) to get unbiased sample standard deviation S.',
      formulaLatex: '\\sigma_{\\text{discrete}} = \\sqrt{\\sum P_i(r_i - \\hat{r})^2} \\quad \\text{vs.} \\quad S_{\\text{hist}} = \\sqrt{\\frac{\\sum (r_t - \\bar{r})^2}{T-1}}',
    },
    {
      title: '2. Diversification & Correlation (ρ from -1 to +1)',
      detail:
        'A portfolio’s expected return is ALWAYS the weighted average of component returns, but portfolio standard deviation σ_p is LESS than the weighted average of σ_i whenever ρ < +1. Adding ~30–40 random stocks cuts σ_p from ~35% down to ~20% (pure market risk).',
      formulaLatex: '\\sigma_p = \\sqrt{w_1^2\\sigma_1^2 + w_2^2\\sigma_2^2 + 2w_1w_2\\rho_{12}\\sigma_1\\sigma_2}',
    },
    {
      title: '3. Parallel vs. Slope SML Shifts',
      detail:
        'Higher expected inflation increases r_RF AND shifts the entire SML UP in parallel (r_M rises by the same ΔIP while RP_M stays constant). Greater investor risk aversion increases RP_M (the SLOPE), rotating the SML upward and hitting high-beta stocks hardest.',
      formulaLatex: '\\Delta r_i = \\Delta r_{RF} + b_i(\\Delta RP_M)',
    },
    {
      title: '4. Equilibrium, EMH & Beyond CAPM (Fama-French & Behavioral)',
      detail:
        'In equilibrium, expected return equals required return (r_hat = r_i) and intrinsic value equals price. EMH comes in Weak (past prices), Semistrong (all public info), and Strong (all public + private info) forms. Fama-French adds Size (SMB) and Book-to-Market (HML) factors; Behavioral Finance explains bubbles via Anchoring and Herding.',
      formulaLatex: 'r_{i,t} - r_{RF,t} = a_i + b_i(r_{M,t} - r_{RF,t}) + c_i r_{SMB,t} + d_i r_{HML,t}',
    },
  ],
  conceptSections: [
    {
      id: 'rr-c1',
      number: '01',
      title: 'Expected Return, Variance, Standard Deviation & Coefficient of Variation',
      subtitle: 'Measuring stand-alone risk when returns follow a discrete probability distribution.',
      intuition: [
        'Imagine weighing two investments that both promise an expected 11% return next year. Stock Safe behaves steadily: +9% in a slump, +11% normally, +13% in a boom. Stock Rollercoaster hits -50% in a recession and +60% in a boom. Even though both average roughly 11%, Rollercoaster’s wild swings around its mean make it far riskier.',
        'Finance measures that spread around the expected return using Variance (σ²) and Standard Deviation (σ). Because negative deviations like -61.4% and positive deviations like +48.6% would cancel each other out if summed directly, we SQUARE every deviation (r_i - r_hat)² first, weight each squared surprise by its probability P_i, sum them into Variance, and take the square root so σ comes back in readable percentage units.',
        'What if two projects have DIFFERENT expected returns—say Project A averages 10% with SD = 5%, while Project B averages 30% with SD = 12%? Comparing raw σ alone is misleading because B pays triple the return! The Coefficient of Variation (CV = σ / r_hat) standardizes risk PER UNIT of expected return: A has CV = 0.50 while B is actually safer per unit of return at CV = 0.40.',
      ],
      formulaLatex: '\\hat{r} = \\sum_{i=1}^n P_i r_i \\qquad \\sigma = \\sqrt{\\sum_{i=1}^n P_i (r_i - \\hat{r})^2} \\qquad CV = \\frac{\\sigma}{\\hat{r}}',
      formulaNote: 'Discrete state probabilities P_i MUST sum to 1.00 (100%); never divide by (n - 1) here!',
      symbolLegend: [
        { symbol: 'r_hat', meaning: 'Expected (probability-weighted average) rate of return' },
        { symbol: 'P_i', meaning: 'Probability of economic state i occurring (decimal summing to 1.0)' },
        { symbol: 'σ', meaning: 'Stand-alone Standard Deviation measuring total volatility' },
        { symbol: 'CV', meaning: 'Coefficient of Variation = stand-alone risk per 1% of expected return' },
      ],
      deepExplanation: [
        'Three steps guarantee clean calculation in an exam: First, verify that your column of probabilities P_i sums to exactly 1.00. Second, compute the weighted average r_hat = Sum(P_i × r_i). Keep at least 2 decimal places in r_hat so rounding error doesn’t contaminate the squared deviations.',
        'Third, subtract r_hat from EVERY scenario’s return r_i, square that difference BEFORE multiplying by P_i (a huge mistake is doing P_i × r_i squared!), sum all probability-weighted squares to get Variance σ², and take the square root for σ.',
        'Unit shortcut: you can keep percentages as whole numbers (e.g., 16 instead of 0.16) throughout expected return and SD calculations—variance comes out in (%²), and taking √ brings σ straight back in %! (Only keep returns consistent when entering decimals in calculators.)',
      ],
      walkthrough: {
        title: '5-State Discrete Distribution for Expected Return, SD & CV',
        sourceRef: 'Brigham & Ehrhardt 16e · Prob 6-5',
        scenario: 'A stock has economic state probabilities [0.1, 0.2, 0.4, 0.2, 0.1] and returns [-50%, -5%, 16%, 25%, 60%]. Find expected return, standard deviation, and CV.',
        steps: [
          {
            label: 'Step 1: Expected Return',
            detail: 'Multiply each return by its probability and sum.',
            formulaLatex: '\\hat{r} = 0.1(-50) + 0.2(-5) + 0.4(16) + 0.2(25) + 0.1(60) = -5 - 1 + 6.4 + 5 + 6 = 11.40\\%',
          },
          {
            label: 'Step 2: Probability-Weighted Variance & Standard Deviation',
            detail: 'Subtract 11.40 from each return, square, multiply by P_i, then take square root.',
            formulaLatex: '\\sigma^2 = 0.1(-61.4)^2 + 0.2(-16.4)^2 + 0.4(4.6)^2 + 0.2(13.6)^2 + 0.1(48.6)^2 = 712.44 \\implies \\sigma = \\sqrt{712.44} = 26.69\\%',
          },
          {
            label: 'Step 3: Coefficient of Variation',
            detail: 'Divide stand-alone SD by expected return.',
            formulaLatex: 'CV = \\frac{26.69\\%}{11.40\\%} = 2.34',
          },
        ],
        finalAnswer: 'r_hat = 11.40% · σ = 26.69% · CV = 2.34',
      },
      commonMistake: {
        trap: 'Dividing probability-weighted variance by (n - 1) or using historical 1/n instead of P_i',
        whyWrong: 'In discrete scenario tables, probabilities P_i ALREADY incorporate the weights! Dividing again by (n - 1) shrinks or blows up variance artificially.',
        howToAvoid: 'Only divide by (T - 1) when given HISTORICAL realized yearly returns without probabilities!',
      },
      practice: {
        mcq: {
          id: 'rr_c1_mcq',
          question: 'When comparing two stand-alone projects that have DIFFERENT expected returns AND different standard deviations, which statistic measures risk per unit of expected return?',
          options: [
            'Beta coefficient (b_i)',
            'Sample variance (S²)',
            'Coefficient of variation (CV = σ / r_hat)',
            'Correlation coefficient (ρ)',
          ],
          correctIndex: 2,
          explanation: 'The Coefficient of Variation divides σ by r_hat, allowing meaningful stand-alone risk comparisons across assets of different expected-return scales.',
        },
        numerical: {
          id: 'rr_c1_num',
          title: 'Problem 6-6 · Market & Stock J Discrete Risk-Return',
          sourceRef: '16e Problem 6-6',
          difficulty: 'Core',
          marks: 8,
          prompt: 'The Market and Stock J have the discrete probability distribution shown below. Calculate (a) Market expected return, (b) Market standard deviation, (c) Stock J expected return, (d) Stock J standard deviation, and (e) Stock J Coefficient of Variation.',
          givenTable: {
            headers: ['Probability', 'Market (r_M)', 'Stock J (r_J)'],
            rows: [
              ['0.30', '15%', '20%'],
              ['0.40', '9%', '5%'],
              ['0.30', '18%', '12%'],
            ],
          },
          parts: [
            { id: 'rm', label: 'a. Market expected return (%)', unit: '%', expected: 13.5, tolerance: 0.05, decimals: 2 },
            { id: 'sdm', label: 'b. Market standard deviation (%)', unit: '%', expected: 3.85, tolerance: 0.05, decimals: 2 },
            { id: 'rj', label: 'c. Stock J expected return (%)', unit: '%', expected: 11.6, tolerance: 0.05, decimals: 2 },
            { id: 'sdj', label: 'd. Stock J standard deviation (%)', unit: '%', expected: 6.22, tolerance: 0.05, decimals: 2 },
            { id: 'cvj', label: 'e. Stock J Coefficient of Variation', unit: 'ratio', expected: 0.54, tolerance: 0.02, decimals: 2 },
          ],
          hints: [
            'Market r_hat = 0.3(15) + 0.4(9) + 0.3(18) = 13.50%.',
            'Stock J variance = 0.3(20 - 11.6)^2 + 0.4(5 - 11.6)^2 + 0.3(12 - 11.6)^2 = 38.64.',
          ],
          solutionSteps: [
            {
              label: 'Market Statistics',
              detail: 'Expected return = 4.5 + 3.6 + 5.4 = 13.50%. Var = 0.3(1.5)^2 + 0.4(-4.5)^2 + 0.3(4.5)^2 = 14.85.',
              formulaLatex: '\\hat{r}_M = 13.50\\%, \\quad \\sigma_M = \\sqrt{14.85} = 3.85\\%',
            },
            {
              label: 'Stock J Statistics & CV',
              detail: 'Expected return = 6.0 + 2.0 + 3.6 = 11.60%. Var = 0.3(8.4)^2 + 0.4(-6.6)^2 + 0.3(0.4)^2 = 38.64.',
              formulaLatex: '\\hat{r}_J = 11.60\\%, \\quad \\sigma_J = \\sqrt{38.64} = 6.22\\%, \\quad CV_J = \\frac{6.22}{11.60} = 0.54',
            },
          ],
        },
      },
    },
    {
      id: 'rr-c2',
      number: '02',
      title: 'Historical Realized Returns & Sample Standard Deviation (T - 1 Rule)',
      subtitle: 'Estimating risk from past yearly returns using degrees-of-freedom (T - 1) instead of T.',
      intuition: [
        'In the real world, analysts rarely have an oracle handing them exact probabilities for "boom = 30%, bust = 20%." Instead, you open Yahoo Finance or PSX historical data and see what a stock ACTUALLY returned over the past 4 or 5 years—for instance: 2015 (-18%), 2016 (+44%), 2017 (-22%), 2018 (+22%), 2019 (+34%).',
        'To measure average past return r_bar, you simply add up all T years and divide by T (simple arithmetic mean). Notice why historical returns lose 1 degree of freedom when computing variance: you had to use those same T observations to estimate the sample average first! Dividing squared deviations by (T - 1) rather than T produces an unbiased estimate of future volatility—matching Excel’s STDEV.S function.',
      ],
      formulaLatex: '\\bar{r}_{\\text{Avg}} = \\frac{1}{T}\\sum_{t=1}^T r_t \\qquad S = \\sqrt{\\frac{\\sum_{t=1}^T (r_t - \\bar{r}_{\\text{Avg}})^2}{T - 1}}',
      formulaNote: 'Always use (T - 1) in the denominator for past realized return series (Brigham Eq. 6-5)',
      symbolLegend: [
        { symbol: 'T', meaning: 'Number of historical years/periods observed in the sample' },
        { symbol: 'r_Avg', meaning: 'Simple arithmetic average of the T realized returns' },
        { symbol: 'S', meaning: 'Sample standard deviation (strictly larger than dividing by T)' },
      ],
      deepExplanation: [
        'Always verify how an asset’s single-year return was calculated from prices and dividends (used in Spreadsheet 6-15 and exams): Total Return r_t = (Ending Price P_t - Beginning Price P_{t-1} + Dividend_t) / P_{t-1}. Both capital gain AND cash dividend belong in the numerator.',
        'Notice the practical trap with T - 1: with 5 years of returns, dividing by 4 instead of 5 yields a 11.8% higher standard deviation (e.g., 30.27% vs. 27.07%). Brigham & Ehrhardt 16e ALWAYS uses sample standard deviation S with (T - 1). On your scientific/statistical calculator, use "s_x" (sample SD), NEVER "σ_x" (population SD)!',
      ],
      walkthrough: {
        title: '5-Year Historical Mean & Sample SD (T - 1)',
        sourceRef: 'Brigham & Ehrhardt 16e · Ch 6 ST-1',
        scenario: 'Stock A returned [-18%, 44%, -22%, 22%, 34%] over 2015–2019. Compute its 5-year average return and sample standard deviation S.',
        steps: [
          {
            label: 'Step 1: Arithmetic Average Return',
            detail: 'Sum the 5 returns = 60%, divide by T = 5.',
            formulaLatex: '\\bar{r}_A = \\frac{-18 + 44 - 22 + 22 + 34}{5} = \\frac{60\\%}{5} = 12.00\\%',
          },
          {
            label: 'Step 2: Sum Squared Deviations & Divide by (T - 1) = 4',
            detail: 'Deviations from 12%: (-30), (+32), (-34), (+10), (+22). Sum of squares = 900 + 1024 + 1156 + 100 + 484 = 3,664.',
            formulaLatex: 'S_A^2 = \\frac{3,664}{5 - 1} = 916 \\implies S_A = \\sqrt{916} = 30.27\\%',
          },
        ],
        finalAnswer: 'r_Avg = 12.00% · Sample SD = 30.27%',
      },
      commonMistake: {
        trap: 'Pressing σ_x (divides by T) instead of s_x (divides by T - 1) on historical returns',
        whyWrong: 'On T = 5 observations, dividing by 5 instead of 4 understates volatility by more than 3 percentage points (27.07% instead of 30.27%).',
        howToAvoid: 'Look directly for (T - 1) = n - 1 on every historical dataset; check that dividing by 4 gives a slightly larger SD than dividing by 5.',
      },
      practice: {
        mcq: {
          id: 'rr_c2_mcq',
          question: 'When analyzing 6 years of actual historical stock returns, why does Brigham & Ehrhardt 16e Equation 6-5 divide the sum of squared deviations by 5 (i.e., T - 1) instead of 6?',
          options: [
            'Because the oldest year must always be discarded as outdated',
            'Because estimating the sample mean uses up one degree of freedom, making (T - 1) an unbiased estimator of true volatility',
            'Because dividends in Year 1 are unknown',
            'To convert arithmetic return into geometric return',
          ],
          correctIndex: 1,
          explanation: 'Using the sample’s own mean removes one degree of freedom, so dividing by T systematically underestimates population variance; dividing by (T - 1) corrects that bias.',
        },
        numerical: {
          id: 'rr_c2_num',
          title: 'Problem 6-13a/c · Sample Standard Deviations of Stock A & Stock B',
          sourceRef: '16e Problem 6-13',
          difficulty: 'Exam Level',
          marks: 8,
          prompt: 'Stocks A and B had the following 5-year historical returns:\nStock A: [-20%, 42%, 20%, -8%, 25%]\nStock B: [-5%, 15%, -13%, 50%, 12%]\nCompute (a) the 5-year average return for Stock A, (b) the sample standard deviation S_A (using T - 1), and (c) the sample standard deviation S_B (using T - 1).',
          parts: [
            { id: 'avgA', label: 'a. Stock A average return (%)', unit: '%', expected: 11.8, tolerance: 0.05, decimals: 2 },
            { id: 'sdA', label: 'b. Stock A sample SD (%)', unit: '%', expected: 25.28, tolerance: 0.1, decimals: 2 },
            { id: 'sdB', label: 'c. Stock B sample SD (%)', unit: '%', expected: 24.32, tolerance: 0.1, decimals: 2 },
          ],
          hints: [
            'Both Stock A and Stock B sum to +59% over 5 years → Average = 59 / 5 = 11.80%.',
            'Remember to divide the sum of squared deviations by (5 - 1) = 4 before taking the square root!',
          ],
          solutionSteps: [
            {
              label: 'Average Return (Both Stocks)',
              detail: 'Sum(A) = 59%; Sum(B) = 59% → 59% / 5 = 11.80%.',
              formulaLatex: '\\bar{r}_A = \\bar{r}_B = 11.80\\%',
            },
            {
              label: 'Sample Standard Deviations (Divide by 4)',
              detail: 'Sum sq dev A = 2,556.8 → /4 = 639.2 → S_A = 25.28%. Sum sq dev B = 2,366.8 → /4 = 591.7 → S_B = 24.32%.',
              formulaLatex: 'S_A = \\sqrt{\\frac{2,556.8}{4}} = 25.28\\%, \\quad S_B = \\sqrt{\\frac{2,366.8}{4}} = 24.32\\%',
            },
          ],
        },
      },
    },
    {
      id: 'rr-c3',
      number: '03',
      title: 'Diversification, Correlation (ρ) & Two-Asset Portfolio Risk',
      subtitle: 'Why combining risky stocks produces a portfolio LESS risky than either individual stock alone.',
      intuition: [
        'One of the greatest "free lunches" in all of finance happens when you combine two volatile stocks into a single portfolio. Suppose Stock A booms in odd years while falling in bad tech years, and Stock B crashes when energy falls but thrives when Stock A dips. Look closely: the portfolio’s EXPECTED return is ALWAYS the boring weighted average of the two stocks (50% × 11.8% + 50% × 11.8% = 11.8%).',
        'Yet the portfolio’s RISK (Standard Deviation) is almost NEVER the weighted average! Whenever the correlation coefficient ρ between two assets is less than +1.0 (they don’t rise and fall in perfect lockstep), their opposite wiggles partially cancel out—giving you the exact same 11.8% return at dramatically lower risk.',
        'What happens as you expand from 2 stocks to 30 or 40 randomly chosen stocks? Company-specific risk (CEO scandals, factory fires, product delays—called Diversifiable Risk) averages out toward zero! Yet even if you own ALL 500 S&P stocks, portfolio SD plateaus around ~20% because economy-wide shocks like recessions, wars, and interest-rate spikes hit everyone simultaneously. That leftover floor is Market (Systematic) Risk.',
      ],
      formulaLatex: '\\hat{r}_p = \\sum_{i=1}^n w_i \\hat{r}_i \\qquad \\sigma_p = \\sqrt{w_1^2\\sigma_1^2 + w_2^2\\sigma_2^2 + 2w_1w_2\\rho_{12}\\sigma_1\\sigma_2}',
      formulaNote: 'Expected return is ALWAYS linear weighted average; portfolio SD shrinks below weighted SD whenever ρ < +1',
      symbolLegend: [
        { symbol: 'w_i', meaning: 'Fraction of total portfolio dollars invested in asset i (sums to 1.0)' },
        { symbol: 'ρ_{12}', meaning: 'Correlation coefficient between -1.0 (perfect offset) and +1.0 (zero benefit)' },
        { symbol: 'Diversifiable Risk', meaning: 'Company-specific shocks eliminated in ~30–40 stock portfolios' },
        { symbol: 'Market Risk', meaning: 'Macroeconomic volatility (~20% floor) that diversification CANNOT erase' },
      ],
      deepExplanation: [
        'Three benchmark values of correlation ρ explain diversification completely: (1) If ρ = +1.0 (perfect positive correlation), σ_p = w_1 σ_1 + w_2 σ_2 (zero risk reduction). (2) If ρ = 0 (uncorrelated), variance shrinks noticeably. (3) In the rare theoretical case ρ = -1.0 (perfect negative correlation), two risky stocks can be weighted to create a ZERO-risk (σ_p = 0%) portfolio!',
        'Real-world U.S. or PSX stocks typically have positive correlation around ρ ≈ +0.35 to +0.65. So diversification cuts risk meaningfully—nearly in half when combining 30–40 stocks—without reaching zero. Adding international stocks whose economies aren’t synchronized with the domestic market lowers ρ even further.',
        'Critical conclusion for CAPM: because any rational investor can diversify away company-specific risk for free by holding a broad portfolio, the market offers ZERO extra expected return for holding diversifiable stand-alone volatility σ!',
      ],
      walkthrough: {
        title: 'Cutting Risk by Combining Stock A & Stock B (50/50 Historical Portfolio)',
        sourceRef: 'Brigham & Ehrhardt 16e · Prob 6-13b/c',
        scenario: 'Using Problem 6-13’s Stock A ([-20%, 42%, 20%, -8%, 25%], avg 11.8%, S_A = 25.28%) and Stock B ([-5%, 15%, -13%, 50%, 12%], avg 11.8%, S_B = 24.32%), find the 50/50 portfolio’s annual returns and sample SD.',
        steps: [
          {
            label: 'Step 1: Compute Portfolio Return in Each Individual Year',
            detail: 'Average A and B year-by-year: Yr1 = -12.5%, Yr2 = +28.5%, Yr3 = +3.5%, Yr4 = +21.0%, Yr5 = +18.5%.',
            formulaLatex: '\\bar{r}_p = \\frac{-12.5 + 28.5 + 3.5 + 21.0 + 18.5}{5} = 11.80\\%',
          },
          {
            label: 'Step 2: Compute Portfolio Sample SD (Divide by 4)',
            detail: 'Deviations from 11.8%: (-24.3), (+16.7), (-8.3), (+9.2), (+6.7). Sum of squares = 1,067.80.',
            formulaLatex: 'S_p = \\sqrt{\\frac{1,067.80}{5 - 1}} = \\sqrt{266.95} = 16.34\\%',
          },
        ],
        finalAnswer: 'r_p = 11.80% (unchanged!) · S_p = 16.34% (dramatically below 25.28% and 24.32%!)',
      },
      commonMistake: {
        trap: 'Taking weighted average of individual standard deviations (w_1 σ_1 + w_2 σ_2) to find portfolio SD',
        whyWrong: 'That ignores the 2 w_1 w_2 ρ σ_1 σ_2 covariance term and implicitly assumes ρ = +1.0, missing the entire diversification benefit!',
        howToAvoid: 'For yearly series, compute portfolio return YEAR-BY-YEAR first, then take SD of the portfolio’s yearly returns; for two assets with ρ, use the full square-root variance formula.',
      },
      practice: {
        mcq: {
          id: 'rr_c3_mcq',
          question: 'When adding randomly chosen stocks one-by-one into a portfolio, what happens to the portfolio’s standard deviation σ_p?',
          options: [
            'It remains equal to the average standard deviation of the stocks inside it',
            'It drops quickly at first and levels out near ~20% (market risk) once 30–40 stocks are held',
            'It eventually drops all the way to 0% if you buy 500 stocks',
            'It increases linearly because more stocks bring more sources of error',
          ],
          correctIndex: 1,
          explanation: 'Adding stocks washes out company-specific (diversifiable) risk rapidly, leaving only non-diversifiable macroeconomic market risk (~20%).',
        },
        numerical: {
          id: 'rr_c3_num',
          title: 'Two-Asset Correlation & Problem 6-13d Verification',
          sourceRef: '16e Eq. 6-7 & Prob 6-13',
          difficulty: 'Exam Level',
          marks: 6,
          prompt: 'Suppose Asset X has standard deviation σ_X = 20% and Asset Y has σ_Y = 30%, invested 50% in X and 50% in Y. Compute the portfolio’s standard deviation (%) under (a) correlation ρ = +0.20, and (b) correlation ρ = -0.60.',
          parts: [
            { id: 'pos', label: 'a. Portfolio SD with ρ = +0.20 (%)', unit: '%', expected: 19.62, tolerance: 0.1, decimals: 2 },
            { id: 'neg', label: 'b. Portfolio SD with ρ = -0.60 (%)', unit: '%', expected: 12.04, tolerance: 0.1, decimals: 2 },
          ],
          hints: [
            'Use σ_p = √[ w_1^2 σ_1^2 + w_2^2 σ_2^2 + 2 w_1 w_2 ρ σ_1 σ_2 ].',
            'First two squared terms: (0.5)^2(20)^2 + (0.5)^2(30)^2 = 100 + 225 = 325. Then add 2(0.5)(0.5)(ρ)(20)(30) = 300ρ!',
          ],
          solutionSteps: [
            {
              label: 'a. Weak Positive Correlation (ρ = +0.20)',
              detail: 'Variance = 325 + 300(0.20) = 385.',
              formulaLatex: '\\sigma_p = \\sqrt{325 + 60} = \\sqrt{385} = 19.62\\%',
            },
            {
              label: 'b. Negative Correlation (ρ = -0.60)',
              detail: 'Variance = 325 + 300(-0.60) = 145.',
              formulaLatex: '\\sigma_p = \\sqrt{325 - 180} = \\sqrt{145} = 12.04\\%',
            },
          ],
        },
      },
    },
    {
      id: 'rr-c4',
      number: '04',
      title: 'Beta Coefficient (b_i), Market Risk & Portfolio Beta',
      subtitle: 'Quantifying exactly how much market risk one stock adds to a diversified portfolio.',
      intuition: [
        'Since diversifiable risk disappears inside a portfolio, the only risk that matters is how violently a stock moves WITH the overall stock market—its Beta coefficient (b_i). By definition, the overall market portfolio (like the S&P 500) has Beta = 1.00.',
        'If a stock has b = 1.50, it swings 50% harder than the market: when the market surges +10%, this stock tends to surge +15%; when the market plunges -10%, it tends to crash -15%. A defensive utility stock with b = 0.50 moves half as much as the market, while a U.S. T-bill has b = 0.00.',
        'Best of all: unlike messy standard deviations with square roots and correlations, Portfolio Beta (b_p) is a dead-simple dollar-weighted average! If half your money sits in a 0.60-beta utility and half in a 1.40-beta tech firm, your portfolio beta is simply 0.50(0.60) + 0.50(1.40) = 1.00.',
      ],
      formulaLatex: 'b_i = \\frac{\\text{Cov}(r_i, r_M)}{\\sigma_M^2} = \\frac{\\sum (r_{i,t} - \\bar{r}_i)(r_{M,t} - \\bar{r}_M)}{\\sum (r_{M,t} - \\bar{r}_M)^2} = \\rho_{i,M}\\left(\\frac{\\sigma_i}{\\sigma_M}\\right) \\qquad b_p = \\sum_{i=1}^n w_i b_i',
      formulaNote: 'Historical beta is the exact regression SLOPE when plotting Stock Return (y-axis) vs. Market Return (x-axis)',
      symbolLegend: [
        { symbol: 'b_i', meaning: 'Stock i’s sensitivity to market-wide movements (slope of characteristic line)' },
        { symbol: 'b_M = 1.0', meaning: 'Market portfolio benchmark beta (Cov(M,M)/Var(M) = 1)' },
        { symbol: 'b_p', meaning: 'Exact dollar-weighted average of individual stock betas in portfolio p' },
      ],
      deepExplanation: [
        'Look closely at Question 6-3 in the textbook—one of the highest-yield conceptual traps in Ch 6! Security A has high stand-alone volatility (σ = 35%), yet NEGATIVE correlation with the market (ρ = -0.3) and negative beta (b = -1.5). Security B has tiny σ = 10%, yet positive correlation (ρ = +0.7) and b = +1.0. Which is riskier in a well-diversified portfolio? SECURITY B—because A’s negative correlation actually smooths portfolio swings when the market drops, whereas stand-alone investor sees A as riskier due to its 35% σ!',
        'When swapping ONE stock inside an equal-weighted portfolio (like Problems 6-9 and 6-11), there’s a clean shortcut: New Sum of Betas = N × b_old - b_sold + b_bought, then divide by N! For instance, in a 20-stock equal portfolio with b = 1.10, replacing a 0.90 stock with a 1.40 stock shifts total beta by +0.50 across 20 stocks, so Δb_p = +0.50 / 20 = +0.025 → b_new = 1.125.',
      ],
      walkthrough: {
        title: 'Finding a Fund’s Weighted Portfolio Beta (4 Stocks)',
        sourceRef: 'Brigham & Ehrhardt 16e · Ch 6 ST-2a & Prob 6-1',
        scenario: 'An investment club puts $20,000 into Stock 1 (b = 0.70) and $35,000 into Stock 2 (b = 1.30). Find the portfolio’s beta.',
        steps: [
          {
            label: 'Step 1: Compute Dollar Weights Out of $55,000 Total',
            detail: 'Total invested = $20,000 + $35,000 = $55,000.',
            formulaLatex: 'w_1 = \\frac{20}{55} = 0.3636, \\qquad w_2 = \\frac{35}{55} = 0.6364',
          },
          {
            label: 'Step 2: Weighted Sum of Betas',
            detail: 'Multiply each dollar weight by its beta.',
            formulaLatex: 'b_p = \\left(\\frac{20}{55}\\right)(0.70) + \\left(\\frac{35}{55}\\right)(1.30) = 0.2545 + 0.8273 = 1.0818 \\approx 1.08',
          },
        ],
        finalAnswer: 'Portfolio Beta b_p = 1.08',
      },
      commonMistake: {
        trap: 'Swapping numerator and denominator when computing Beta = Cov(i, M) / Var(M)',
        whyWrong: 'Dividing by Stock Variance σ_i² instead of Market Variance σ_M² gives the inverse regression (market regressed on stock), distorting beta drastically.',
        howToAvoid: 'Remember: Beta measures stock movement per 1% MARKET movement—so MARKET variance σ_M² ALWAYS sits in the denominator!',
      },
      practice: {
        mcq: {
          id: 'rr_c4_mcq',
          question: 'Security A has σ = 35% and b = -1.5, while Security B has σ = 10% and b = +1.0. If an investor holds a well-diversified 40-stock portfolio and adds a small slice of either stock, which adds MORE relevant risk?',
          options: [
            'Security A, because its 35% standard deviation is more than triple B’s',
            'Security B, because its positive +1.0 beta reinforces market downturns while A’s negative beta actually hedges them',
            'Both add identical risk because their weights are equal',
            'Neither adds risk because diversification eliminates both σ and b',
          ],
          correctIndex: 1,
          explanation: 'In a diversified portfolio, only Market Risk (Beta) matters. Negative-beta Security A reduces portfolio risk when the market falls, whereas Security B (b = +1.0) moves upward with market volatility.',
        },
        numerical: {
          id: 'rr_c4_num',
          title: 'Problems 6-11 & 6-1 · Rebalancing Portfolio Beta',
          sourceRef: '16e Problems 6-11 & 6-1',
          difficulty: 'Core',
          marks: 6,
          prompt: 'Part A (6-11): Your $2,000,000 portfolio invests $100,000 equally in each of 20 stocks and has portfolio beta b_p = 1.10. You sell one stock with beta = 0.90 ($100,000) and buy another stock with beta = 1.40. What is your portfolio’s new beta?\nPart B (6-1): An investment club puts $20,000 in a stock with beta = 0.70 and $35,000 in a stock with beta = 1.30. Compute its beta (2 decimals).',
          parts: [
            { id: 'bnew', label: 'A. New 20-stock portfolio beta', unit: '', expected: 1.125, tolerance: 0.005, decimals: 3 },
            { id: 'bclub', label: 'B. Two-stock club portfolio beta', unit: '', expected: 1.08, tolerance: 0.01, decimals: 2 },
          ],
          hints: [
            'In Part A, replacing one 5% weight (= 1/20) shifts beta by (1/20) × (1.40 - 0.90) = +0.025.',
            'In Part B, total portfolio value = $55,000.',
          ],
          solutionSteps: [
            {
              label: 'Part A: 1/20 Swap Adjustment',
              detail: '19 remaining stocks contribute 19/20 of total beta or add net Δb = 0.05 × (1.40 - 0.90).',
              formulaLatex: 'b_{\\text{new}} = 1.10 + \\frac{1.40 - 0.90}{20} = 1.10 + 0.025 = 1.125',
            },
            {
              label: 'Part B: Dollar-Weighted Average',
              detail: 'Weight 1 = 20/55, Weight 2 = 35/55.',
              formulaLatex: 'b_{\\text{club}} = \\frac{20(0.70) + 35(1.30)}{55} = \\frac{59.5}{55} = 1.0818 \\approx 1.08',
            },
          ],
        },
      },
    },
    {
      id: 'rr-c5',
      number: '05',
      title: 'CAPM, Security Market Line (SML) Shifts, EMH & Fama-French',
      subtitle: 'Pricing required return from Beta—plus how inflation vs. risk aversion shift the SML line.',
      intuition: [
        'Once you know a stock’s Beta, the Capital Asset Pricing Model (CAPM) converts that risk score directly into the minimum percentage return investors demand to hold the stock—called its Required Return r_i. Every investor gets the safe base Risk-Free Rate r_RF (yield on long-term T-bonds), plus a tailored Risk Premium equal to the stock’s Beta times the Market Risk Premium RP_M.',
        'Plotting Required Return (vertical axis) against Beta (horizontal axis) creates a straight upward-sloping line called the Security Market Line (SML). Notice its two geometry parts: (1) the y-intercept is r_RF, and (2) the slope is RP_M = r_M - r_RF. Whenever expected inflation jumps +2%, r_RF rises +2% everywhere, lifting the entire SML UP in parallel (+2% for every stock!). Whenever investors grow more scared of risk (higher risk aversion), RP_M steepens, rotating the SML UPWARD so high-beta stocks jump way more than low-beta stocks.',
        'What does the market look like when prices adjust fast? Under the Efficient Markets Hypothesis (EMH), stocks trade in equilibrium (r_hat = r_i): Weak-form says past price charts can’t beat the market; Semistrong-form says public news/earnings can’t either; Strong-form says not even insider tips work. Beyond CAPM, the Fama-French 3-Factor Model adds Size (SMB) and Book-to-Market value (HML) risk factors.',
      ],
      formulaLatex: 'r_i = r_{RF} + (r_M - r_{RF})b_i = r_{RF} + (RP_M)b_i \\qquad r_{i,t} - r_{RF,t} = a_i + b_i(r_{M,t} - r_{RF,t}) + c_i r_{SMB,t} + d_i r_{HML,t}',
      formulaNote: 'Carefully distinguish r_M (total expected market return) from RP_M = (r_M - r_RF) (market risk premium)!',
      symbolLegend: [
        { symbol: 'r_RF', meaning: 'Risk-free rate (usually 10-year Treasury bond yield; intercept of SML)' },
        { symbol: 'RP_M', meaning: 'Market Risk Premium = r_M - r_RF (slope of SML; typically ~5%–7%)' },
        { symbol: 'r_M', meaning: 'Required return on an average stock with b = 1.0' },
        { symbol: 'SMB / HML', meaning: 'Fama-French Small-Minus-Big size factor and High-Minus-Low value factor' },
      ],
      deepExplanation: [
        'Watch the #1 wording distinction in CAPM problems: "Expected return on the market r_M is 12%" means you MUST subtract r_RF first to find the slope RP_M = 12% - r_RF! Conversely, "Market Risk Premium RP_M is 6%" means subtraction was ALREADY done—plug 6% directly next to Beta!',
        'Doubling Beta trap (Question 6-5): if a stock with r_RF = 5% and b = 1.0 returns 10% (risk premium = 5%), and its beta doubles to b = 2.0, required return does NOT double to 20%! Only the risk premium doubles (from 5% to 10%), while r_RF stays 5%—giving r_new = 5% + 2(5%) = 15%!',
        'Also note the historical empirical evidence in Ch 6: markets appear largely weak- and semistrong-form efficient (meaning technical analysis and standard public fundamental screens rarely generate abnormal alpha), though behavioral finance notes human biases like Anchoring and Herding can fuel temporary market bubbles.',
      ],
      walkthrough: {
        title: 'Using CAPM Difference Across Two Stocks & Solving Implied Beta',
        sourceRef: 'Brigham & Ehrhardt 16e · Prob 6-7 & 6-12',
        scenario: 'Given r_RF = 5%, r_M = 10%, and Stock A’s required return r_A = 12%, find (a) Stock A’s beta, and (b) A’s new required return if beta rises to 2.0.',
        steps: [
          {
            label: 'Step 1: Compute Market Risk Premium & Solve Beta',
            detail: 'RP_M = 10% - 5% = 5%. Set 12% = 5% + 5%(b_A) → 7% = 5%(b_A).',
            formulaLatex: 'b_A = \\frac{12\\% - 5\\%}{10\\% - 5\\%} = \\frac{7\\%}{5\\%} = 1.40',
          },
          {
            label: 'Step 2: Apply CAPM at New Beta b = 2.0',
            detail: 'Plug b = 2.0 with unchanged r_RF = 5% and RP_M = 5%.',
            formulaLatex: 'r_A^{\\text{new}} = 5\\% + (5\\%)(2.0) = 15.0\\%',
          },
        ],
        finalAnswer: '(a) b_A = 1.40 · (b) New r_A = 15.0%',
      },
      commonMistake: {
        trap: 'Forgetting to subtract r_RF when given r_M, OR doubling r_RF when Beta doubles',
        whyWrong: 'Both errors corrupt the risk premium term b_i(r_M - r_RF) inside CAPM.',
        howToAvoid: 'Write r_RF + (_____ ) × b_i on paper first; verify whether the bracket number is ALREADY a "risk premium" or a "market return r_M" requiring subtraction of r_RF.',
      },
      practice: {
        mcq: {
          id: 'rr_c5_mcq',
          question: 'Suppose inflation expectations suddenly jump by +2.0% while investor risk aversion (and RP_M) stays completely unchanged. How does the Security Market Line change?',
          options: [
            'The SML shifts UP in parallel by +2.0%, raising required returns by +2.0% for ALL stocks regardless of beta',
            'The SML rotates steeper around r_RF, hitting high-beta stocks hardest',
            'Only stocks with b > 1.0 see an increase in required return',
            'The SML shifts downward because real returns fall',
          ],
          correctIndex: 0,
          explanation: 'Inflation enters through the nominal risk-free intercept r_RF = r* + IP. An increase in expected inflation raises r_RF by +2.0% without changing the slope RP_M, lifting the entire SML parallel by +2.0%.',
        },
        numerical: {
          id: 'rr_c5_num',
          title: 'Problems 6-4 & 6-12 · Fama-French Model & Beta Spread',
          sourceRef: '16e Problems 6-4 & 6-12',
          difficulty: 'Exam Level',
          marks: 6,
          prompt: 'Part A (6-12): Stock R has beta = 1.50, Stock S has beta = 0.75, an average stock returns r_M = 13%, and r_RF = 7%. By how many percentage points does r_R exceed r_S?\nPart B (6-4): An analyst estimates a Fama-French model with a_i = 0, b_i = 1.2, c_i = -0.4, d_i = 1.3. On April 1, the market factor r_M = 10%, r_SMB = 3.2%, and r_HML = 4.8%. Compute the stock’s predicted return using Eq. 6-21.',
          parts: [
            { id: 'spread', label: 'A. Excess required return (r_R - r_S) (%)', unit: '%', expected: 4.5, tolerance: 0.05, decimals: 2 },
            { id: 'ff', label: 'B. Fama-French predicted return (%)', unit: '%', expected: 16.96, tolerance: 0.05, decimals: 2 },
          ],
          hints: [
            'Part A shortcut: r_R - r_S = (b_R - b_S) × (r_M - r_RF) = (1.50 - 0.75) × (13% - 7%).',
            'Part B: 0 + 1.2(10%) - 0.4(3.2%) + 1.3(4.8%).',
          ],
          solutionSteps: [
            {
              label: 'Part A: Required Return Spread Between R & S',
              detail: 'RP_M = 13% - 7% = 6%. Delta beta = 1.50 - 0.75 = 0.75.',
              formulaLatex: 'r_R - r_S = 0.75 \\times 6\\% = 4.50\\%',
            },
            {
              label: 'Part B: Fama-French 3-Factor Return',
              detail: 'Plug coefficients directly into 3-factor linear equation: 12.00% - 1.28% + 6.24%.',
              formulaLatex: 'r_{\\text{pred}} = 1.2(10) - 0.4(3.2) + 1.3(4.8) = 16.96\\%',
            },
          ],
        },
      },
    },
  ],
  comparisonTable: {
    title: 'Two SML Shifts Tested Repeatedly in Exams',
    headers: ['Macro Shock', 'Intercept r_RF', 'Market Risk Premium RP_M', 'Impact on High-Beta vs Low-Beta'],
    rows: [
      {
        feature: 'Expected Inflation Rises (+ΔIP)',
        columns: ['Rises by +ΔIP', 'Unchanged (Parallel Shift)', 'All stocks rise equally by +ΔIP'],
      },
      {
        feature: 'Risk Aversion Rises (+ΔRP_M)',
        columns: ['Unchanged', 'Increases (Steeper Slope)', 'High-beta rises by b_i × ΔRP_M (more than low-beta)'],
      },
    ],
  },
  traps: [
    {
      id: 'rr-trap-rpm',
      title: 'Trap #1: Confusing "Market Return (r_M)" with "Market Risk Premium (RP_M)"',
      summary:
        'Plugging r_M = 12% into the RP_M slot instead of subtracting r_RF first: (r_M - r_RF) = 12% - 5% = 7%.',
      whyItFails:
        'Adding r_RF + b_i(r_M) double-counts the risk-free rate and overstates required return dramatically.',
      fixSummary:
        'Read the exact wording: "expected return on the market" is r_M (subtract r_RF!); "market risk premium" is ALREADY (r_M - r_RF).',
      fixFormulaLatex: 'RP_M = r_M - r_{RF}',
    },
    {
      id: 'rr-trap-t-minus-1',
      title: 'Trap #2: Dividing Historical Sample Variance by T Instead of (T - 1)',
      summary:
        'Using population denominator n = 5 instead of n - 1 = 4 on a 5-year historical return series.',
      whyItFails:
        'Brigham & Ehrhardt Eq. 6-5 explicitly uses sample standard deviation S with T - 1 in the denominator (e.g., 30.27% instead of 27.07%).',
      fixSummary:
        'State probabilities → multiply by P_i. Historical return series → divide squared deviations by (T - 1).',
      fixFormulaLatex: 'S = \\sqrt{\\frac{\\sum_{t=1}^T (r_t - \\bar{r})^2}{T - 1}}',
    },
    {
      id: 'rr-trap-double-beta',
      title: 'Trap #3: Assuming Doubling Beta Doubles Required Return (Question 6-5)',
      summary:
        'Thinking that if beta doubles from 0.8 to 1.6, r_i doubles from 10% to 20%.',
      whyItFails:
        'Only the stock’s RISK PREMIUM b_i(RP_M) doubles; the risk-free intercept r_RF remains constant!',
      fixSummary:
        'Always compute r_new = r_RF + (2b_i)(RP_M) = r_i + b_i(RP_M).',
    },
  ],
  examples: [
    {
      id: 'rr-ex-1',
      title: 'Discrete Probability Return, Standard Deviation & CV',
      sourceRef: 'Brigham & Ehrhardt 16e · Problem 6-5',
      description:
        'A stock has state probabilities [0.1, 0.2, 0.4, 0.2, 0.1] and returns [-50%, -5%, 16%, 25%, 60%]. Find expected return, standard deviation, and coefficient of variation.',
      givenData: [
        'States: Weak (0.1, -50%), Below Avg (0.2, -5%), Avg (0.4, 16%), Above Avg (0.2, 25%), Strong (0.1, 60%)',
      ],
      steps: [
        {
          label: 'Step 1: Expected Return',
          detail: 'Weighted sum of returns by state probabilities.',
          formulaLatex: '\\hat{r} = 0.1(-50) + 0.2(-5) + 0.4(16) + 0.2(25) + 0.1(60) = 11.40\\%',
        },
        {
          label: 'Step 2: Variance & Standard Deviation',
          detail: 'Sum P_i(r_i - 11.40%)^2 across all 5 states.',
          formulaLatex: '\\sigma^2 = 0.1(-61.4)^2 + 0.2(-16.4)^2 + 0.4(4.6)^2 + 0.2(13.6)^2 + 0.1(48.6)^2 = 712.44\\%^2 \\implies \\sigma = 26.69\\%',
        },
        {
          label: 'Step 3: Coefficient of Variation',
          detail: 'Risk per unit of expected return.',
          formulaLatex: 'CV = \\frac{26.69\\%}{11.40\\%} = 2.34',
        },
      ],
      finalAnswer: 'r_hat = 11.40% · σ = 26.69% · CV = 2.34',
    },
    {
      id: 'rr-ex-2',
      title: 'Holding Company Portfolio Beta & Strategic Shift',
      sourceRef: 'Brigham & Ehrhardt 16e · Ch 6 ST-2',
      description:
        'ECRI Corp has 4 subsidiaries: Electric (60%, b=0.70), Cable (25%, b=0.90), Real Estate (10%, b=1.30), International (5%, b=1.50). Given r_RF = 6% and RP_M = 5%, find ECRI’s beta, required return, and new required return if 10% shifts from Electric to International.',
      givenData: ['r_RF = 6%, RP_M = 5%', 'Initial weights: 60%, 25%, 10%, 5%'],
      steps: [
        {
          label: 'a. Initial Portfolio Beta',
          detail: 'Weighted sum of subsidiary betas.',
          formulaLatex: 'b_p = 0.60(0.70) + 0.25(0.90) + 0.10(1.30) + 0.05(1.50) = 0.85',
        },
        {
          label: 'b. Initial Required Return',
          detail: 'Apply SML with RP_M = 5%.',
          formulaLatex: 'r_p = 6\\% + (5\\%)(0.85) = 10.25\\%',
        },
        {
          label: 'c. Shifted Weights (50% Electric, 15% International)',
          detail: 'New beta rises to 0.93, lifting required return to 10.65%.',
          formulaLatex: 'b_N = 0.50(0.70) + 0.25(0.90) + 0.10(1.30) + 0.15(1.50) = 0.93 \\implies r_N = 6\\% + 5\\%(0.93) = 10.65\\%',
        },
      ],
      finalAnswer: 'b_p = 0.85 (r = 10.25%) → b_N = 0.93 (r = 10.65%)',
    },
  ],
  practiceProblems: [
    {
      id: 'rr_p1',
      title: 'Problem 6-10 · Four-Stock Fund Beta & Required Return',
      sourceRef: '16e Problem 6-10',
      difficulty: 'Core',
      marks: 8,
      prompt:
        'You manage a $4,000,000 fund consisting of Stock A ($400,000, b = 1.50), Stock B ($600,000, b = -0.50), Stock C ($1,000,000, b = 1.25), and Stock D ($2,000,000, b = 0.75). If the market’s required rate of return r_M is 14% and the risk-free rate r_RF is 6%, find the fund’s beta and required rate of return.',
      parts: [
        { id: 'bp', label: 'a. Portfolio beta (b_p)', unit: '', expected: 0.7625, tolerance: 0.01, decimals: 4 },
        { id: 'rp', label: 'b. Portfolio required return (%)', unit: '%', expected: 12.10, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        'Weights are 0.10, 0.15, 0.25, and 0.50 (each investment divided by $4,000,000).',
        'Market Risk Premium RP_M = r_M - r_RF = 14% - 6% = 8%.',
      ],
      solutionSteps: [
        {
          label: 'Step 1: Compute Portfolio Beta',
          detail: 'Weight each beta by investment fraction out of $4M.',
          formulaLatex: 'b_p = 0.10(1.50) + 0.15(-0.50) + 0.25(1.25) + 0.50(0.75) = 0.15 - 0.075 + 0.3125 + 0.375 = 0.7625',
        },
        {
          label: 'Step 2: Apply CAPM SML',
          detail: 'RP_M = 14% - 6% = 8%.',
          formulaLatex: 'r_p = 6\\% + (8\\%)(0.7625) = 12.10\\%',
        },
      ],
    },
    {
      id: 'rr_p2',
      title: 'Problem 6-14 · Historical Regression Betas & 80/20 Portfolio',
      sourceRef: '16e Problem 6-14',
      difficulty: 'Challenge',
      marks: 14,
      prompt:
        'Using the 5-year historical returns table below, with r_RF = 6% and RP_M = 5%, compute (a) the historical betas of Stocks X and Y, (b) the CAPM required returns on Stocks X and Y, and (c) the required return on a portfolio invested 80% in X and 20% in Y.',
      givenTable: {
        headers: ['Year', 'Stock X', 'Stock Y', 'Market'],
        rows: [
          ['2015', '14%', '13%', '12%'],
          ['2016', '19%', '7%', '10%'],
          ['2017', '-16%', '-5%', '-12%'],
          ['2018', '3%', '1%', '1%'],
          ['2019', '20%', '11%', '15%'],
        ],
      },
      parts: [
        { id: 'bx', label: 'a1. Beta of Stock X', unit: '', expected: 1.3471, tolerance: 0.01, decimals: 4 },
        { id: 'by', label: 'a2. Beta of Stock Y', unit: '', expected: 0.6508, tolerance: 0.01, decimals: 4 },
        { id: 'rx', label: 'b1. CAPM required return r_X (%)', unit: '%', expected: 12.74, tolerance: 0.05, decimals: 2 },
        { id: 'ry', label: 'b2. CAPM required return r_Y (%)', unit: '%', expected: 9.25, tolerance: 0.05, decimals: 2 },
        { id: 'rp', label: 'c. 80/20 Portfolio required return (%)', unit: '%', expected: 12.04, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        'Averages: r_X_avg = 8.0%, r_Y_avg = 5.4%, r_M_avg = 5.2%.',
        'Beta = Sum[(r_i - r_i_avg)(r_M - r_M_avg)] / Sum[(r_M - r_M_avg)^2]. Note: Sum[(r_M - r_M_avg)^2] = 0.04908.',
      ],
      solutionSteps: [
        {
          label: 'Step 1: Means & Market Sum of Squares',
          detail: 'Mean(X)=8.0%, Mean(Y)=5.4%, Mean(M)=5.2%. Sum of squared market deviations = (6.8)^2+(4.8)^2+(-17.2)^2+(-4.2)^2+(9.8)^2 = 478.80 (%^2).',
          formulaLatex: '\\text{Cov}(X,M)_{\\text{sum}} = 645.0, \\quad b_X = \\frac{645.0}{478.80} = 1.3471; \\quad b_Y = \\frac{311.6}{478.80} = 0.6508',
        },
        {
          label: 'Step 2: CAPM Returns & Portfolio Return',
          detail: 'Compute r_X and r_Y via SML, then weight 80%/20%.',
          formulaLatex: 'r_X = 6 + 5(1.3471) = 12.7355\\%, \\quad r_Y = 6 + 5(0.6508) = 9.254\\%, \\quad r_p = 0.8(12.7355) + 0.2(9.254) = 12.04\\%',
        },
      ],
    },
    {
      id: 'rr_p3',
      title: 'Problem 6-8 · SML Parallel vs. Risk-Aversion Shifts',
      sourceRef: '16e Problem 6-8',
      difficulty: 'Exam Level',
      marks: 9,
      prompt:
        'Suppose Universal Toddler has beta b_UT = 1.4, r_RF = 5%, and r_M = 12%.\n(a) What is the current required return r_UT?\n(b) Suppose r_RF rises to 6% while RP_M stays constant. What is the new r_UT?\n(c) Instead, suppose r_RF stays at 5% but r_M rises to 14% (risk aversion increases). What is the new r_UT?',
      parts: [
        { id: 'a', label: 'a. Initial r_UT (%)', unit: '%', expected: 14.8, tolerance: 0.05, decimals: 2 },
        { id: 'b', label: 'b. r_UT after +1% inflation shift (%)', unit: '%', expected: 15.8, tolerance: 0.05, decimals: 2 },
        { id: 'c', label: 'c. r_UT after risk-aversion shift (%)', unit: '%', expected: 17.6, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        'Initial RP_M = 12% - 5% = 7%.',
        'In (b), parallel shift adds +1% to r_UT. In (c), new RP_M = 14% - 5% = 9%.',
      ],
      solutionSteps: [
        {
          label: 'a. Current Required Return',
          detail: 'RP_M = 12% - 5% = 7%.',
          formulaLatex: 'r_{UT} = 5\\% + 7\\%(1.4) = 14.8\\%',
        },
        {
          label: 'b. Parallel Inflation Shift',
          detail: 'r_RF rises to 6% with RP_M constant at 7%.',
          formulaLatex: 'r_{UT} = 6\\% + 7\\%(1.4) = 15.8\\%',
        },
        {
          label: 'c. Steepening Risk-Aversion Shift',
          detail: 'r_RF = 5%, new RP_M = 14% - 5% = 9%.',
          formulaLatex: 'r_{UT} = 5\\% + 9\\%(1.4) = 17.6\\%',
        },
      ],
    },
  ],
};
