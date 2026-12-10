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
