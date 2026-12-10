import type { MockExamSpec } from '../../types';

export const MOCK_EXAMS: MockExamSpec[] = [
  {
    id: 'mock-1-standard',
    number: 1,
    title: 'Mock Final 1: FAST-NUCES AF2004 Standard Comprehensive Final',
    domain: 'Balanced 5-Chapter Exam · TVM, CAPM, Stocks/FCF, WACC & Capital Budgeting',
    totalMarks: 100,
    durationMinutes: 180,
    difficulty: 'Exam Standard (3 Hours)',
    scenario:
      'Designed specifically for a 3-hour (180-minute) AF2004 Business Finance Final Examination covering all five syllabus chapters from your whiteboard (Ch 5 TVM, Ch 8 Risk & Return, Ch 9 Stocks & FCF, Ch 10 Cost of Capital, Ch 11 Capital Budgeting) under 2017 TCJA 21% tax rules.',
    topicsTested: [
      'TVM & Amortization (Ch 5)',
      'Discrete Risk & Portfolio CAPM (Ch 8)',
      'Multistage Stock & FCF Valuation (Ch 9)',
      'Target WACC @ 21% TCJA (Ch 10)',
      'Capital Budgeting Ranking Conflict (Ch 11)',
    ],
    pacingGuide: [
      { window: '0:00 – 0:35', target: 'Q1: TVM, Amortization & Retirement Goal (20 Marks)' },
      { window: '0:35 – 1:10', target: 'Q2: Discrete Risk, Portfolio Beta & CAPM (20 Marks)' },
      { window: '1:10 – 1:45', target: 'Q3: Multistage Dividend & FCF Valuation (20 Marks)' },
      { window: '1:45 – 2:20', target: 'Q4: Semiannual Bond YTM & Target WACC (20 Marks)' },
      { window: '2:20 – 2:50', target: 'Q5: NPV, IRR, MIRR, Crossover & Payback (20 Marks)' },
      { window: '2:50 – 3:00', target: 'Final Sign, Tax-Shield & D1/D0 Audit' },
    ],
    questions: [
      {
        id: 'm1-q1',
        number: 1,
        title: 'Question 1 · Mortgage Amortization, EAR & Retirement Planning',
        topicTag: 'Syllabus Ch 5 (16e Ch 4)',
        marks: 20,
        prompt:
          'Part A: You borrow $120,000 on a 15-year (180-month) fixed-rate mortgage at a 9.00% nominal APR compounded monthly.\nPart B: Separately, you want to accumulate $500,000 in 20 years in an account earning 8.00% compounded annually.\nSolve for: (a) monthly mortgage payment ($), (b) Month 1 interest expense ($), (c) mortgage EAR (%), (d) required equal END-of-year deposits for the $500,000 goal ($), and (e) required equal BEGINNING-of-year deposits ($).',
        parts: [
          { id: 'pmt', label: 'a. Monthly mortgage payment ($)', unit: '$', expected: 1217.12, tolerance: 0.2, decimals: 2 },
          { id: 'int1', label: 'b. Month 1 interest portion ($)', unit: '$', expected: 900.0, tolerance: 0.1, decimals: 2 },
          { id: 'ear', label: 'c. Mortgage Effective Annual Rate (%)', unit: '%', expected: 9.38, tolerance: 0.03, decimals: 2 },
          { id: 'retOrd', label: 'd. Annual EOY retirement deposit (End-of-Yr) ($)', unit: '$', expected: 10926.1, tolerance: 1.0, decimals: 2 },
          { id: 'retBgn', label: 'e. Annual BOY retirement deposit (Start-of-Yr) ($)', unit: '$', expected: 10116.76, tolerance: 1.0, decimals: 2 },
        ],
        hints: [
          'Monthly rate = 9%/12 = 0.75% (0.0075) per month for N = 180 months. Month 1 interest = $120,000 × 0.0075.',
          'Start-of-year (Annuity Due) PMT = Ordinary PMT / (1 + 0.08).',
        ],
        manualFormula: 'PMT = 120000 / [(1 - 1.0075^-180) / 0.0075] = $1,217.12',
        solutionSteps: [
          {
            label: 'a–c. Mortgage Payment, Month 1 Interest & EAR',
            detail: 'I_PER = 0.75%, N = 180. Month 1 interest = 120,000 × 0.0075 = $900.00.',
            formulaLatex: 'PMT = \\$1,217.12, \\quad \\text{Int}_1 = \\$900.00, \\quad EAR = (1.0075)^{12}-1 = 9.38\\%',
          },
          {
            label: 'd–e. Retirement Ordinary vs. Annuity Due Deposits',
            detail: 'Divide $500,000 by FVA(8%, 20) = 45.761964 for end-of-year; divide by 1.08 for start-of-year.',
            formulaLatex: 'PMT_{\\text{Ord}} = \\$10,926.10, \\quad PMT_{\\text{Due}} = \\frac{\\$10,926.10}{1.08} = \\$10,116.76',
          },
        ],
        rubricCriteria: [
          'Convert 15 yrs → 180 mos & 9% → 0.75% (6 pts)',
          'Amortization Month 1 interest + EAR (6 pts)',
          'Period-End vs. Period-Start retirement deposits (8 pts)',
        ],
      },
      {
        id: 'm1-q2',
        number: 2,
        title: 'Question 2 · Discrete State Risk & Portfolio CAPM',
        topicTag: 'Syllabus Ch 8 (16e Ch 6)',
        marks: 20,
        prompt:
          'Part A: Stock Z has 3 economic states: Recession (P = 0.20, return = -10%), Normal (P = 0.50, return = 12%), and Boom (P = 0.30, return = 28%).\nPart B: Your $100,000 portfolio holds $30,000 in Stock 1 (b = 0.80), $50,000 in Stock 2 (b = 1.25), and $20,000 in Stock 3 (b = 1.60). Given r_RF = 5.50% and Market Risk Premium RP_M = 6.00%.\nFind Stock Z’s (a) expected return (%), (b) standard deviation (%), (c) CV, plus the portfolio’s (d) beta and (e) CAPM required return (%).',
        parts: [
          { id: 'er', label: 'a. Stock Z expected return (%)', unit: '%', expected: 12.4, tolerance: 0.05, decimals: 2 },
          { id: 'sd', label: 'b. Stock Z standard deviation (%)', unit: '%', expected: 13.17, tolerance: 0.1, decimals: 2 },
          { id: 'cv', label: 'c. Stock Z coefficient of variation', unit: 'ratio', expected: 1.06, tolerance: 0.03, decimals: 2 },
          { id: 'bp', label: 'd. Portfolio beta (b_p)', unit: '', expected: 1.185, tolerance: 0.01, decimals: 3 },
          { id: 'rp', label: 'e. Portfolio CAPM required return (%)', unit: '%', expected: 12.61, tolerance: 0.05, decimals: 2 },
        ],
        hints: [
          'Expected return = 0.2(-10%) + 0.5(12%) + 0.3(28%).',
          'Do NOT subtract r_RF from RP_M—6.00% is ALREADY the market risk premium!',
        ],
        solutionSteps: [
          {
            label: 'a–c. Stock Z Discrete Return, SD & CV',
            detail: 'r_hat = 12.40%. Variance = 0.2(-22.4)^2 + 0.5(-0.4)^2 + 0.3(15.6)^2 = 173.44 (%^2).',
            formulaLatex: '\\sigma = \\sqrt{173.44} = 13.17\\%, \\quad CV = \\frac{13.17}{12.40} = 1.06',
          },
          {
            label: 'd–e. Portfolio Beta & CAPM Return',
            detail: 'b_p = 0.3(0.80) + 0.5(1.25) + 0.2(1.60) = 1.185.',
            formulaLatex: 'r_p = 5.50\\% + 1.185(6.00\\%) = 12.61\\%',
          },
        ],
        rubricCriteria: [
          'Discrete expected return & variance/SD (10 pts)',
          'CV calculation (2 pts)',
          'Portfolio beta & SML equation (8 pts)',
        ],
      },
      {
        id: 'm1-q3',
        number: 3,
        title: 'Question 3 · Multistage Dividend Stock & FCF Corporate Valuation',
        topicTag: 'Syllabus Ch 9 (16e Ch 7)',
        marks: 20,
        prompt:
          'Part A (Dividend Growth): NovaTech just paid D_0 = $1.80. Dividends will grow 20% per year in Years 1 and 2, 10% in Year 3, and 5% constantly thereafter; r_s = 11%.\nPart B (FCF Valuation): Zenith Corp. projects FCF_1 = $15M, FCF_2 = $22M, FCF_3 = $28M, and 5% constant growth thereafter at WACC = 10%. Zenith holds $12M in marketable securities, $90M in debt, $10M in preferred stock, and 8 million common shares.\nFind (a) NovaTech horizon price P_3 ($), (b) NovaTech intrinsic price P_0 ($), (c) Zenith horizon value HV_3 ($M), (d) Zenith Value of Operations V_op ($M), and (e) Zenith intrinsic price per share ($).',
        parts: [
          { id: 'p3', label: 'a. NovaTech horizon price P_3 ($)', unit: '$', expected: 49.9, tolerance: 0.15, decimals: 2 },
          { id: 'p0', label: 'b. NovaTech stock price P_0 ($)', unit: '$', expected: 42.62, tolerance: 0.15, decimals: 2 },
          { id: 'hv3', label: 'c. Zenith horizon value HV_3 ($M)', unit: '$', expected: 588.0, tolerance: 0.5, decimals: 2 },
          { id: 'vop', label: 'd. Zenith Value of Operations V_op ($M)', unit: '$', expected: 494.63, tolerance: 0.5, decimals: 2 },
          { id: 'zp0', label: 'e. Zenith intrinsic price per share ($)', unit: '$', expected: 50.83, tolerance: 0.15, decimals: 2 },
        ],
        hints: [
          'NovaTech: D_1 = 2.16, D_2 = 2.592, D_3 = 2.8512. P_3 = 2.8512(1.05)/(0.11 - 0.05).',
          'Zenith Equity = V_op + $12M (marketable securities) - $90M (debt) - $10M (preferred).',
        ],
        solutionSteps: [
          {
            label: 'a–b. NovaTech Multistage Dividend Model',
            detail: 'D_1 = $2.16, D_2 = $2.592, D_3 = $2.8512. P_3 = 2.8512(1.05)/0.06 = $49.896.',
            formulaLatex: '\\hat{P}_0 = \\frac{2.16}{1.11} + \\frac{2.592}{1.11^2} + \\frac{2.8512 + 49.896}{1.11^3} = \\$42.62',
          },
          {
            label: 'c–e. Zenith Corporate FCF Valuation',
            detail: 'HV_3 = 28(1.05)/(0.10 - 0.05) = $588.0M. V_op = 15/1.1 + 22/1.1^2 + (28+588)/1.1^3 = $494.63M.',
            formulaLatex: 'P_0 = \\frac{494.628 + 12 - 90 - 10}{8} = \\frac{406.628}{8} = \\$50.83',
          },
        ],
        rubricCriteria: [
          'D_1..D_3, P_3, and P_0 discounting (10 pts)',
          'HV_3, V_op, and Equity-to-share bridge (10 pts)',
        ],
      },
      {
        id: 'm1-q4',
        number: 4,
        title: 'Question 4 · Marginal WACC Under 2017 TCJA 21% Corporate Tax',
        topicTag: 'Syllabus Ch 10 (16e Ch 9)',
        marks: 20,
        prompt:
          'Atlas Manufacturing’s target capital structure is 30% debt, 10% preferred stock, and 60% common equity (reinvested earnings). Its 15-year, 7.0% semiannual coupon bonds ($1,000 par) currently sell for $913.50. Preferred stock has a $50 par, pays an 8.0% ($4.00) annual dividend, trades at $46.00, and incurs a 4.0% flotation cost on new issues. Common stock has b = 1.15, r_RF = 5.0%, and RP_M = 6.0%. Marginal federal tax rate is 21% (TCJA).\nFind (a) nominal pre-tax cost of debt r_d (%), (b) after-tax cost of debt r_d(1-T) (%), (c) cost of preferred r_ps (%), (d) CAPM cost of common equity r_s (%), and (e) Atlas’s WACC (%).',
        parts: [
          { id: 'rd', label: 'a. Pre-tax nominal bond YTM r_d (%)', unit: '%', expected: 8.0, tolerance: 0.08, decimals: 2 },
          { id: 'rdat', label: 'b. After-tax cost of debt (%)', unit: '%', expected: 6.32, tolerance: 0.08, decimals: 2 },
          { id: 'rps', label: 'c. Cost of preferred stock (%)', unit: '%', expected: 9.06, tolerance: 0.06, decimals: 2 },
          { id: 'rs', label: 'd. CAPM cost of equity r_s (%)', unit: '%', expected: 11.9, tolerance: 0.05, decimals: 2 },
          { id: 'wacc', label: 'e. Atlas Manufacturing WACC (%)', unit: '%', expected: 9.94, tolerance: 0.08, decimals: 2 },
        ],
        hints: [
          'Semiannual bond equation: $913.50 = $35×PVIFA(r_semi, 30) + $1,000/(1+r_semi)^30. Check r_semi = 4.00% → r_d = 8.00%.',
          'Preferred: $4.00 / [$46.00(1 - 0.04)] with NO tax deduction!',
        ],
        manualFormula: 'Approx YTM_semi = [35 + (1000-913.5)/30] / [(1000+2×913.5)/3] = 4.01% → verify 4.00% exactly → r_d = 8.00%',
        solutionSteps: [
          {
            label: 'a–b. Bond YTM & 21% Tax Shield',
            detail: 'N = 30 half-years gives 4.00%/period → r_d = 8.00%. After-tax = 8.00%(1 - 0.21) = 6.32%.',
            formulaLatex: 'r_d(1-T) = 8.00\\%(0.79) = 6.32\\%',
          },
          {
            label: 'c–e. Preferred, CAPM Equity & Target WACC',
            detail: 'r_ps = 4 / [46(0.96)] = 9.06%; r_s = 5% + 1.15(6%) = 11.90%.',
            formulaLatex: '\\text{WACC} = 0.30(6.32\\%) + 0.10(9.06\\%) + 0.60(11.90\\%) = 9.94\\%',
          },
        ],
        rubricCriteria: [
          'Semiannual bond YTM × 2 & 21% tax shield (8 pts)',
          'Preferred with flotation & CAPM equity (6 pts)',
          'Weighted average WACC (6 pts)',
        ],
      },
      {
        id: 'm1-q5',
        number: 5,
        title: 'Question 5 · Mutually Exclusive Capital Budgeting & Crossover Conflict',
        topicTag: 'Syllabus Ch 11 (16e Ch 10)',
        marks: 20,
        prompt:
          'You are evaluating two mutually exclusive $50,000 projects at WACC = 10%. Project Alpha (front-loaded) has Years 1–4 cash flows [$26,500, $21,500, $9,500, $7,500]. Project Beta (back-loaded) has Years 1–4 cash flows [$8,000, $12,000, $13,000, $42,000].\nCompute (a) NPV_Alpha ($), (b) NPV_Beta ($), (c) IRR_Alpha (%), (d) IRR_Beta (%), (e) MIRR_Beta at 10% (%), (f) Crossover Rate (%), and (g) Project Alpha Regular Payback (yrs).',
        parts: [
          { id: 'npva', label: 'a. NPV of Project Alpha ($)', unit: '$', expected: 4119.6, tolerance: 5, decimals: 2 },
          { id: 'npvb', label: 'b. NPV of Project Beta ($)', unit: '$', expected: 5643.74, tolerance: 5, decimals: 2 },
          { id: 'irra', label: 'c. IRR of Project Alpha (%)', unit: '%', expected: 14.79, tolerance: 0.15, decimals: 2 },
          { id: 'irrb', label: 'd. IRR of Project Beta (%)', unit: '%', expected: 13.92, tolerance: 0.15, decimals: 2 },
          { id: 'mirrb', label: 'e. MIRR of Project Beta (%)', unit: '%', expected: 12.98, tolerance: 0.1, decimals: 2 },
          { id: 'cross', label: 'f. Crossover rate (%)', unit: '%', expected: 12.58, tolerance: 0.15, decimals: 2 },
          { id: 'pba', label: 'g. Regular Payback of Alpha (yrs)', unit: 'yrs', expected: 2.21, tolerance: 0.03, decimals: 2 },
        ],
        hints: [
          'Notice at WACC = 10% (< Crossover 12.58%), NPV ranks Beta ($5,643.74) > Alpha ($4,119.60) while IRR ranks Alpha (14.79%) > Beta (13.92%)!',
          'Crossover rate: compute ΔCF = CF_Beta - CF_Alpha = [0, -18500, -9500, +3500, +34500], test 12% (+$325.41) & 13% (-$226.40) and linearly interpolate!',
        ],
        manualFormula: 'IRR_A: 14% (+$642.00) & 15% (−$164.88) → 14.80% | Cross: 12% (+$325.41) & 13% (−$226.40) → 12.59%',
        solutionSteps: [
          {
            label: 'a–b. Term-by-Term NPVs at 10% WACC',
            detail: 'NPV_Alpha = -50000 + 26500/1.1 + 21500/1.1^2 + 9500/1.1^3 + 7500/1.1^4 = $4,119.60. NPV_Beta = -50000 + 8000/1.1 + 12000/1.1^2 + 13000/1.1^3 + 42000/1.1^4 = $5,643.74. Choose Beta!',
            formulaLatex: 'NPV_B = \\$5,643.74 > NPV_A = \\$4,119.60',
          },
          {
            label: 'c–d. Manual IRR via Trial Rates & Linear Interpolation',
            detail: 'Alpha: NPV(14%) = +$642.00, NPV(15%) = -$164.88 → 14% + [642/(642+164.88)]×1% = 14.80% (exact 14.79%). Beta: NPV(13%) = +$1,246.44, NPV(14%) = -$106.84 → 13% + [1246.44/(1246.44+106.84)]×1% = 13.92%.',
            formulaLatex: 'IRR_A \\approx 14.79\\%, \\qquad IRR_B \\approx 13.92\\%',
          },
          {
            label: 'e–g. MIRR_Beta, Manual Crossover Rate & Payback_Alpha',
            detail: 'TV_Beta = 8000(1.1)^3 + 12000(1.1)^2 + 13000(1.1) + 42000 = $81,468.00 → MIRR_B = (81,468/50,000)^(1/4) - 1 = 12.98%. Crossover ΔCF = [0,-18500,-9500,3500,34500]: NPV_Δ(12%) = +$325.41, NPV_Δ(13%) = -$226.40 → 12% + [325.41/(325.41+226.40)]×1% = 12.59% (exact 12.58%). Payback_Alpha = 2 + 2000/9500 = 2.21 yrs.',
            formulaLatex: 'MIRR_B = 12.98\\%, \\quad r_{\\text{cross}} = 12.58\\%',
          },
        ],
        rubricCriteria: [
          'NPV_A and NPV_B + decision (6 pts)',
          'IRR_A, IRR_B, and Crossover Rate (8 pts)',
          'MIRR_B and Payback_A (6 pts)',
        ],
      },
    ],
  },
  {
    id: 'mock-2-microdrive',
    number: 2,
    title: 'Mock Final 2: MicroDrive Corporate Valuation & TCJA Capital Allocation',
    domain: 'Integrated Corporate Finance Case · TCJA Taxes, NOWC, FCF, WACC & Unequal Lives',
    totalMarks: 100,
    durationMinutes: 180,
    difficulty: 'Case Intensive (3 Hours)',
    scenario:
      'An integrated 3-hour case exam modeled on Brigham & Ehrhardt 16e’s MicroDrive running case: funding expansion via TVM, applying 2017 TCJA 21% tax / 80% NOL / 50% dividend exclusion / NOWC rules, valuing corporate FCF, deriving market-weight WACC, and selecting unequal-life machinery.',
    topicsTested: [
      'Semiannual Sinking Fund TVM (Ch 5)',
      'TCJA Taxes & NOWC (16e Ch 2 Bridge)',
      'Corporate FCF Entity Valuation (Ch 9)',
      'Market-Weight WACC (Ch 10)',
      'Replacement Chain & EAA (Ch 11)',
    ],
    pacingGuide: [
      { window: '0:00 – 0:30', target: 'Q1: Expansion Sinking Fund & Semiannual TVM (15 Marks)' },
      { window: '0:30 – 1:05', target: 'Q2: TCJA Taxes, 80% NOL, 50% Div Excl & NOWC (20 Marks)' },
      { window: '1:05 – 1:45', target: 'Q3: Corporate FCF Valuation to Share Price (20 Marks)' },
      { window: '1:45 – 2:20', target: 'Q4: Target Market-Weight WACC (AP Excluded) (25 Marks)' },
      { window: '2:20 – 2:50', target: 'Q5: Unequal-Life Machinery EAA & Replacement Chain (20 Marks)' },
      { window: '2:50 – 3:00', target: 'Final Formula & TCJA Compliance Check' },
    ],
    questions: [
      {
        id: 'm2-q1',
        number: 1,
        title: 'Question 1 · Expansion Fund & Semiannual Contributions',
        topicTag: 'Syllabus Ch 5 (16e Ch 4)',
        marks: 15,
        prompt:
          'MicroDrive needs $850,000 in 6 years to modernize a plant. It deposits $200,000 today into an account earning 7.50% nominal compounded semiannually, and plans to make 12 equal end-of-period deposits every 6 months.\nFind (a) the future value of the $200,000 lump sum at Year 6 ($), (b) each required semiannual deposit ($), and (c) the account’s EAR (%).',
        parts: [
          { id: 'fv200', label: 'a. FV of $200,000 after 6 years ($)', unit: '$', expected: 311090.87, tolerance: 5, decimals: 2 },
          { id: 'pmt', label: 'b. Required semiannual deposit ($)', unit: '$', expected: 36383.0, tolerance: 5, decimals: 2 },
          { id: 'ear', label: 'c. Account EAR (%)', unit: '%', expected: 7.64, tolerance: 0.03, decimals: 2 },
        ],
        hints: [
          'N = 12 semiannual periods, I_PER = 7.50% / 2 = 3.75%.',
          'Remaining goal after lump sum compounds = $850,000 - FV(200,000).',
        ],
        solutionSteps: [
          {
            label: 'a–c. Lump Sum FV, Top-Up Annuity PMT & EAR',
            detail: 'FV = 200,000(1.0375)^12 = $311,090.87. Remaining gap = $538,909.13 → PMT = $36,383.00.',
            formulaLatex: 'EAR = (1.0375)^2 - 1 = 7.64\\%',
          },
        ],
        rubricCriteria: ['Semiannual conversion N=12, I=3.75% (5 pts)', 'Gap annuity PMT (7 pts)', 'EAR (3 pts)'],
      },
      {
        id: 'm2-q2',
        number: 2,
        title: 'Question 2 · 2017 TCJA Corporate Tax, 80% NOL & NOWC',
        topicTag: '16e Ch 2 Tax & NOWC Bridge',
        marks: 20,
        prompt:
          'A firm enters the year with $45M in prior Net Operating Losses (NOLs). Current year EBIT = $50M, Interest Expense = $12M (check 30% EBIT cap!), and Dividends Received from a 10%-owned firm = $4M. Also, its Balance Sheet reports Cash $25M, AR $140M, Inventory $185M, Short-Term Investments $30M, Accounts Payable $95M, Accruals $55M, and Notes Payable $40M.\nUsing 2017 TCJA rules (21% flat tax, 30% EBIT interest cap, 80% NOL cap, 50% dividend exclusion), compute (a) maximum deductible interest allowed ($M), (b) corporate tax payable ($M), and (c) Net Operating Working Capital NOWC ($M).',
        parts: [
          { id: 'intcap', label: 'a. Max deductible interest (30% EBIT) ($M)', unit: '$', expected: 15.0, tolerance: 0.1, decimals: 2 },
          { id: 'tax', label: 'b. Corporate income tax payable ($M)', unit: '$', expected: 1.68, tolerance: 0.05, decimals: 2 },
          { id: 'nowc', label: 'c. Net Operating Working Capital NOWC ($M)', unit: '$', expected: 200.0, tolerance: 0.5, decimals: 2 },
        ],
        hints: [
          '30% × $50M EBIT = $15M max cap, so all $12M interest is deductible! Taxable dividends = 50% × $4M = $2M → Unadjusted taxable income = 50 - 12 + 2 = $40M.',
          'Exclude ST Investments ($30M) and Notes Payable ($40M) from NOWC!',
        ],
        solutionSteps: [
          {
            label: 'a–b. TCJA Interest Cap, 50% Exclusion & 80% NOL Cap',
            detail: '30% EBIT cap = $15M ≥ $12M (fully deductible). Unadjusted profit = 50 - 12 + 0.5(4) = $40M. Max NOL offset = 80%(40) = $32M → Taxable = $8M.',
            formulaLatex: '\\text{Tax} = 0.21 \\times (40 - 32) = \\$1.68\\text{M}',
          },
          {
            label: 'c. Net Operating Working Capital',
            detail: 'Operating CA = 25 + 140 + 185 = $350M. Operating CL = 95 + 55 = $150M.',
            formulaLatex: '\\text{NOWC} = \\$350\\text{M} - \\$150\\text{M} = \\$200\\text{M}',
          },
        ],
        rubricCriteria: ['30% EBIT cap & 50% div exclusion (7 pts)', '80% NOL cap & 21% tax (7 pts)', 'NOWC excluding ST Inv & NP (6 pts)'],
      },
      {
        id: 'm2-q3',
        number: 3,
        title: 'Question 3 · Corporate Free Cash Flow Entity Valuation',
        topicTag: 'Syllabus Ch 9 (16e Ch 7)',
        marks: 20,
        prompt:
          'MicroDrive projects FCF_1 = $45M, FCF_2 = $55M, FCF_3 = $65M, growing at 4.5% constantly thereafter. WACC = 10.5%. The firm holds $30M in nonoperating short-term investments, $210M in total debt, $0 preferred stock, and 20 million common shares.\nCompute (a) Horizon Value HV_3 ($M), (b) Value of Operations V_op ($M), and (c) Intrinsic Price per Share ($).',
        parts: [
          { id: 'hv3', label: 'a. Horizon value HV_3 ($M)', unit: '$', expected: 1132.08, tolerance: 1.0, decimals: 2 },
          { id: 'vop', label: 'b. Value of operations V_op ($M)', unit: '$', expected: 973.0, tolerance: 1.0, decimals: 2 },
          { id: 'p0', label: 'c. Intrinsic stock price per share ($)', unit: '$', expected: 39.65, tolerance: 0.15, decimals: 2 },
        ],
        hints: [
          'HV_3 = 65(1.045) / (0.105 - 0.045) = 67.925 / 0.06.',
          'Equity = V_op + $30M - $210M.',
        ],
        solutionSteps: [
          {
            label: 'a–c. Horizon Value, V_op & Stock Price',
            detail: 'HV_3 = $1,132.08M. V_op = 45/1.105 + 55/1.105^2 + (65+1132.0833)/1.105^3 = $973.00M.',
            formulaLatex: 'P_0 = \\frac{973.00 + 30 - 210}{20} = \\$39.65',
          },
        ],
        rubricCriteria: ['HV_3 calculation (6 pts)', 'V_op discounting (8 pts)', 'Intrinsic P_0 bridge (6 pts)'],
      },
      {
        id: 'm2-q4',
        number: 4,
        title: 'Question 4 · Target Market-Value WACC (Excluding Operating Liabilities)',
        topicTag: 'Syllabus Ch 10 (16e Ch 9)',
        marks: 25,
        prompt:
          'MicroDrive’s balance sheet shows Accounts Payable = $95M and Accruals = $55M. Its investor-supplied market values are: Notes Payable = $40M (pre-tax 7.5%), Long-Term Bonds = $160M (YTM 8.5%), Preferred Stock = $40M (price $50, dividend $4.25, flotation 5%), and Common Stock = $360M (r_RF = 4.5%, RP_M = 6.0%, beta = 1.25). Corporate tax rate T = 21%.\nCalculate (a) market weight of L-T Debt (%), (b) cost of preferred stock (%), (c) CAPM cost of common equity (%), and (d) overall WACC (%).',
        parts: [
          { id: 'wltd', label: 'a. Market weight of L-T debt (%)', unit: '%', expected: 26.67, tolerance: 0.1, decimals: 2 },
          { id: 'rps', label: 'b. Cost of preferred stock (%)', unit: '%', expected: 8.95, tolerance: 0.05, decimals: 2 },
          { id: 'rs', label: 'c. CAPM cost of common equity (%)', unit: '%', expected: 12.0, tolerance: 0.05, decimals: 2 },
          { id: 'wacc', label: 'd. Overall WACC (%)', unit: '%', expected: 9.98, tolerance: 0.08, decimals: 2 },
        ],
        hints: [
          'Total investor capital = 40 + 160 + 40 + 360 = $600M (ignore AP $95M & Accruals $55M!).',
          'Weights: w_std = 40/600 = 6.67%, w_d = 160/600 = 26.67%, w_ps = 40/600 = 6.67%, w_s = 360/600 = 60.0%.',
        ],
        solutionSteps: [
          {
            label: 'a–d. Investor Capital Weights & Component Costs',
            detail: 'Total = $600M. r_std(1-T) = 7.5%(0.79) = 5.925%; r_d(1-T) = 8.5%(0.79) = 6.715%; r_ps = 4.25/(50×0.95) = 8.947%; r_s = 4.5 + 1.25(6) = 12.0%.',
            formulaLatex: '\\text{WACC} = \\frac{40}{600}(5.925) + \\frac{160}{600}(6.715) + \\frac{40}{600}(8.947) + \\frac{360}{600}(12.0) = 9.98\\%',
          },
        ],
        rubricCriteria: ['Exclude AP/Accruals & compute weights (7 pts)', 'Preferred & CAPM (8 pts)', 'After-tax WACC (10 pts)'],
      },
      {
        id: 'm2-q5',
        number: 5,
        title: 'Question 5 · Unequal-Life Machinery: Replacement Chain vs. EAA',
        topicTag: 'Syllabus Ch 11 (16e Ch 10)',
        marks: 20,
        prompt:
          'MicroDrive must choose between two repeatable mutually exclusive robots at WACC = 11%: Robot M1 costs $80,000 and yields $42,000/yr for 3 years; Robot M2 costs $145,000 and yields $42,000/yr for 6 years.\nCompute (a) M1 single-cycle 3-yr NPV ($), (b) M1 extended 6-yr Replacement Chain NPV ($), (c) M2 6-yr NPV ($), (d) EAA of M1 ($), and (e) EAA of M2 ($).',
        parts: [
          { id: 'npv1', label: 'a. M1 single-cycle 3-yr NPV ($)', unit: '$', expected: 22636.02, tolerance: 25, decimals: 2 },
          { id: 'ext1', label: 'b. M1 extended 6-yr NPV ($)', unit: '$', expected: 39187.28, tolerance: 35, decimals: 2 },
          { id: 'npv2', label: 'c. M2 6-yr NPV ($)', unit: '$', expected: 32682.59, tolerance: 30, decimals: 2 },
          { id: 'eaa1', label: 'd. M1 Equivalent Annual Annuity ($)', unit: '$', expected: 9262.95, tolerance: 15, decimals: 2 },
          { id: 'eaa2', label: 'e. M2 Equivalent Annual Annuity ($)', unit: '$', expected: 7725.4, tolerance: 15, decimals: 2 },
        ],
        hints: [
          'Extended NPV of M1 = NPV_1 + NPV_1 / (1.11)^3.',
          'EAA_1 = NPV_1 / PVIFA(11%, 3) where PVIFA(11%, 3) = 2.443715.',
        ],
        solutionSteps: [
          {
            label: 'a–e. Replacement Chain & EAA Comparison',
            detail: 'Notice raw 6-yr M2 ($32,683) looked better than raw 3-yr M1 ($22,636), yet repeating M1 gives $39,187 extended NPV (EAA $9,263 vs $7,725)—M1 wins!',
            formulaLatex: '\\text{Ext NPV}_{M1} = 22,636.02 + \\frac{22,636.02}{1.11^3} = \\$39,187.28 > \\$32,682.59',
          },
        ],
        rubricCriteria: ['Single-cycle NPVs (6 pts)', 'Replacement chain at Year 3 (7 pts)', 'EAA & final choice M1 (7 pts)'],
      },
    ],
  },
  {
    id: 'mock-3-psx',
    number: 3,
    title: 'Mock Final 3: Emerging Market / PSX High-Rate Risk, Equity & WACC',
    domain: 'High-Interest Environment · Historical Regression Beta, Diversification, Equity Flotation & Capital Budgeting',
    totalMarks: 100,
    durationMinutes: 180,
    difficulty: 'Applied Finance (3 Hours)',
    scenario:
      'Modeled after high-interest emerging-market / Pakistan Stock Exchange (PSX) financial modeling parameters: 18% commercial borrowing rates, 11% T-bill risk-free yields, 5-year historical stock vs. market index regression Beta, diversification risk reduction, external equity flotation, and PI/MIRR capital allocation.',
    topicsTested: [
      'High-Rate Monthly Amortization (Ch 5)',
      'Historical Sample SD, Beta & Diversification (Ch 8)',
      'CAPM + Multistage Equity Valuation (Ch 9)',
      'External Equity Flotation WACC (Ch 10)',
      'NPV, IRR, MIRR, PI & Payback (Ch 11)',
    ],
    pacingGuide: [
      { window: '0:00 – 0:30', target: 'Q1: 36-Month Equipment Loan & Year-1 Interest (15 Marks)' },
      { window: '0:30 – 1:15', target: 'Q2: Historical Beta, CAPM & Diversification Benefit (25 Marks)' },
      { window: '1:15 – 1:50', target: 'Q3: CAPM-Linked Multistage Stock Price (20 Marks)' },
      { window: '1:50 – 2:25', target: 'Q4: New External Equity Flotation & WACC (20 Marks)' },
      { window: '2:25 – 2:50', target: 'Q5: NPV, IRR, MIRR, PI & Payback (20 Marks)' },
      { window: '2:50 – 3:00', target: 'Verify Sample (T-1) & Flotation Formula' },
    ],
    questions: [
      {
        id: 'm3-q1',
        number: 1,
        title: 'Question 1 · Commercial Equipment Loan & Year-1 Interest',
        topicTag: 'Syllabus Ch 5 (16e Ch 4)',
        marks: 15,
        prompt:
          'A textile mill finances a $50,000 generator via a 36-month loan at 18% nominal APR compounded monthly.\nFind (a) monthly payment ($), (b) loan Effective Annual Rate (%), (c) total interest paid during Year 1 (first 12 months) ($), and (d) unpaid principal balance at the end of Month 12 ($).',
        parts: [
          { id: 'pmt', label: 'a. Monthly loan payment ($)', unit: '$', expected: 1807.62, tolerance: 0.25, decimals: 2 },
          { id: 'ear', label: 'b. Loan EAR (%)', unit: '%', expected: 19.56, tolerance: 0.04, decimals: 2 },
          { id: 'yr1int', label: 'c. Total Year-1 interest paid ($)', unit: '$', expected: 7898.79, tolerance: 3.0, decimals: 2 },
          { id: 'm12bal', label: 'd. Loan balance at end of Month 12 ($)', unit: '$', expected: 36207.36, tolerance: 3.0, decimals: 2 },
        ],
        hints: [
          'N = 36, I_PER = 18%/12 = 1.50% per month.',
          'Remaining balance after 12 months = PMT × PVIFA(1.5%, 24 remaining months)!',
        ],
        manualFormula: 'PMT = 50000 / [(1 - 1.015^-36)/0.015] = $1,807.62 → Bal_12 = 1807.62×PVIFA(1.5%,24)',
        solutionSteps: [
          {
            label: 'a–d. Monthly Payment, Remaining Balance & Year-1 Interest',
            detail: 'PMT = $1,807.62. Balance after 12 mos = $1,807.62 × [(1 - 1.015^(-24))/0.015] = $36,207.36. Principal repaid = $50,000 - $36,207.36 = $13,792.64. Total paid = 12 × 1807.62 = $21,691.44 → Interest = $21,691.44 - $13,792.64 = $7,898.79.',
            formulaLatex: 'EAR = (1.015)^{12} - 1 = 19.56\\%, \\quad \\text{Int}_{\\text{Yr1}} = \\$7,898.79',
          },
        ],
        rubricCriteria: ['PMT & EAR (7 pts)', 'Month 12 balance & Year-1 interest shortcut (8 pts)'],
      },
      {
        id: 'm3-q2',
        number: 2,
        title: 'Question 2 · Historical Beta, Sample SD & Portfolio Diversification',
        topicTag: 'Syllabus Ch 8 (16e Ch 6)',
        marks: 25,
        prompt:
          'Part A: Given 5 historical annual returns for Stock P [28%, 12%, -14%, 22%, 32%] and Market Index [20%, 10%, -10%, 15%, 25%], with T-bill r_RF = 11% and E(r_M) = 18%.\nPart B: A 50/50 portfolio pairs Asset 1 (σ_1 = 24%) and Asset 2 (σ_2 = 20%) with correlation ρ = +0.20.\nCompute (a) Stock P sample SD S_P (%), (b) Stock P historical Beta, (c) Stock P CAPM required return (%), (d) 50/50 portfolio SD σ_p (%), and (e) percentage risk reduction vs. weighted-average SD (%).',
        parts: [
          { id: 'sdp', label: 'a. Stock P sample SD (%)', unit: '%', expected: 18.38, tolerance: 0.1, decimals: 2 },
          { id: 'beta', label: 'b. Stock P historical Beta', unit: '', expected: 1.356, tolerance: 0.015, decimals: 3 },
          { id: 'capm', label: 'c. Stock P CAPM required return (%)', unit: '%', expected: 20.49, tolerance: 0.1, decimals: 2 },
          { id: 'portsd', label: 'd. 50/50 portfolio SD σ_p (%)', unit: '%', expected: 17.09, tolerance: 0.1, decimals: 2 },
          { id: 'red', label: 'e. Diversification risk reduction (%)', unit: '%', expected: 22.33, tolerance: 0.15, decimals: 2 },
        ],
        hints: [
          'Means: Stock P = 16%, Market = 12%. Sum[(r_M - 12%)^2] = 730 (%^2); Sum[(r_P - 16%)(r_M - 12%)] = 990 (%^2).',
          'Weighted-avg SD = 0.5(24%) + 0.5(20%) = 22.0%. Risk reduction = (22.0 - σ_p) / 22.0.',
        ],
        solutionSteps: [
          {
            label: 'a–c. Sample SD (T-1), Beta & CAPM',
            detail: 'Var_P = 1352 / 4 = 338 (%^2) → S_P = 18.38%. Beta = 990 / 730 = 1.3562.',
            formulaLatex: 'r_P = 11\\% + 1.3562(18\\% - 11\\%) = 20.49\\%',
          },
          {
            label: 'd–e. Two-Asset Portfolio SD & Risk Reduction',
            detail: 'Var_p = 0.25(576) + 0.25(400) + 2(0.5)(0.5)(0.2)(24)(20) = 144 + 100 + 48 = 292 → σ_p = 17.09%.',
            formulaLatex: '\\text{Risk Reduction} = \\frac{22.00 - 17.09}{22.00} = 22.33\\%',
          },
        ],
        rubricCriteria: ['Sample SD & Beta (12 pts)', 'CAPM return (4 pts)', 'Portfolio SD & risk reduction (9 pts)'],
      },
      {
        id: 'm3-q3',
        number: 3,
        title: 'Question 3 · CAPM-Anchored Multistage Stock Valuation',
        topicTag: 'Syllabus Ch 9 (16e Ch 7)',
        marks: 20,
        prompt:
          'A blue-chip equity just paid D_0 = $4.00. Dividends are projected to grow 25% in Year 1, 20% in Year 2, and 8% constantly thereafter. The stock’s beta is 1.10, T-bill r_RF = 11.0%, and RP_M = 7.0%.\nFind (a) CAPM required return r_s (%), (b) Horizon price P_2 ($), and (c) Intrinsic stock price P_0 ($).',
        parts: [
          { id: 'rs', label: 'a. CAPM required return r_s (%)', unit: '%', expected: 18.7, tolerance: 0.05, decimals: 2 },
          { id: 'p2', label: 'b. Horizon price P_2 ($)', unit: '$', expected: 60.56, tolerance: 0.15, decimals: 2 },
          { id: 'p0', label: 'c. Intrinsic price today P_0 ($)', unit: '$', expected: 51.45, tolerance: 0.15, decimals: 2 },
        ],
        hints: [
          'D_1 = 4.00(1.25) = $5.00; D_2 = 5.00(1.20) = $6.00.',
          'P_2 = 6.00(1.08) / (0.187 - 0.08).',
        ],
        solutionSteps: [
          {
            label: 'a–c. CAPM Discount Rate & Multistage Valuation',
            detail: 'r_s = 11% + 1.1(7%) = 18.7%. D_1 = $5.00, D_2 = $6.00, P_2 = 6.48 / 0.107 = $60.56.',
            formulaLatex: '\\hat{P}_0 = \\frac{5.00}{1.187} + \\frac{6.00 + 60.5607}{1.187^2} = \\$51.45',
          },
        ],
        rubricCriteria: ['CAPM r_s (5 pts)', 'D_1, D_2, P_2 (7 pts)', 'Discounted P_0 (8 pts)'],
      },
      {
        id: 'm3-q4',
        number: 4,
        title: 'Question 4 · External Equity Flotation & Marginal WACC',
        topicTag: 'Syllabus Ch 10 (16e Ch 9)',
        marks: 20,
        prompt:
          'A firm finances new expansion using 40% debt (pre-tax r_d = 16%, TCJA tax rate T = 21%) and 60% NEW external common stock. Current stock price P_0 = $45, D_0 = $3.50, g = 8%, and new equity underwriting flotation cost F = 8%.\nCompute (a) after-tax cost of debt (%), (b) cost of new external equity r_e (%), and (c) WACC (%).',
        parts: [
          { id: 'rdat', label: 'a. After-tax cost of debt (%)', unit: '%', expected: 12.64, tolerance: 0.05, decimals: 2 },
          { id: 're', label: 'b. Cost of new external equity r_e (%)', unit: '%', expected: 17.13, tolerance: 0.06, decimals: 2 },
          { id: 'wacc', label: 'c. Marginal WACC (%)', unit: '%', expected: 15.33, tolerance: 0.06, decimals: 2 },
        ],
        hints: [
          'D_1 = 3.50(1.08) = $3.78. Net issue proceeds = $45(1 - 0.08) = $41.40.',
        ],
        solutionSteps: [
          {
            label: 'a–c. Component Costs & WACC',
            detail: 'r_d(1-T) = 16%(0.79) = 12.64%. r_e = 3.78 / 41.40 + 0.08 = 17.13%.',
            formulaLatex: '\\text{WACC} = 0.40(12.64\\%) + 0.60(17.1304\\%) = 15.33\\%',
          },
        ],
        rubricCriteria: ['21% debt tax shield (5 pts)', 'D_1 & flotation denominator (8 pts)', 'WACC (7 pts)'],
      },
      {
        id: 'm3-q5',
        number: 5,
        title: 'Question 5 · Project Appraisal: NPV, IRR, MIRR, PI & Payback',
        topicTag: 'Syllabus Ch 11 (16e Ch 10)',
        marks: 20,
        prompt:
          'Evaluate an expansion project costing $100,000 at t = 0 with Years 1–4 cash inflows [$40,000, $45,000, $35,000, $25,000] at WACC = 15%.\nCompute (a) NPV ($), (b) IRR (%), (c) MIRR (%), (d) Profitability Index, and (e) Regular Payback (yrs).',
        parts: [
          { id: 'npv', label: 'a. Project NPV ($)', unit: '$', expected: 6115.97, tolerance: 10, decimals: 2 },
          { id: 'irr', label: 'b. Project IRR (%)', unit: '%', expected: 18.23, tolerance: 0.15, decimals: 2 },
          { id: 'mirr', label: 'c. Project MIRR at 15% (%)', unit: '%', expected: 16.72, tolerance: 0.1, decimals: 2 },
          { id: 'pi', label: 'd. Profitability Index', unit: 'ratio', expected: 1.061, tolerance: 0.01, decimals: 3 },
          { id: 'pb', label: 'e. Regular Payback (yrs)', unit: 'yrs', expected: 2.43, tolerance: 0.03, decimals: 2 },
        ],
        hints: [
          'TV = 40000(1.15)^3 + 45000(1.15)^2 + 35000(1.15) + 25000 = $185,596.25.',
          'For IRR manually: test r = 18% (NPV = +$413.41) and r = 19% (NPV = -$1,372.87), then linearly interpolate!',
          'PI = (100,000 + NPV) / 100,000.',
        ],
        manualFormula: 'IRR: 18% (+$413.41) & 19% (−$1,372.87) → 18% + [413.41/(413.41+1372.87)]×1% = 18.23%',
        solutionSteps: [
          {
            label: 'a, c, d & e. NPV, MIRR, PI & Payback',
            detail: 'NPV = -100000 + 40000/1.15 + 45000/1.15^2 + 35000/1.15^3 + 25000/1.15^4 = $6,115.97 > 0 → Accept! MIRR = (185,596.25/100,000)^(1/4)-1 = 16.72%, PI = 106,115.97/100,000 = 1.061, Payback = 2 + 15,000/35,000 = 2.43 yrs.',
            formulaLatex: 'NPV = \\$6,115.97, \\quad MIRR = 16.72\\%, \\quad PI = 1.061',
          },
          {
            label: 'b. Manual IRR via Linear Interpolation',
            detail: 'Test r_1 = 18% → NPV_1 = +$413.41; test r_2 = 19% → NPV_2 = -$1,372.87.',
            formulaLatex: 'IRR \\approx 18\\% + \\frac{413.41}{413.41 + 1,372.87}(1\\%) = 18.23\\%',
          },
        ],
        rubricCriteria: ['NPV & PI (8 pts)', 'IRR & MIRR (8 pts)', 'Payback (4 pts)'],
      },
    ],
  },
  {
    id: 'mock-4-gauntlet',
    number: 4,
    title: 'Mock Final 4: Hardcore Appendix A/B Numerical Gauntlet',
    domain: 'Challenging Textbook Problems · Growing Annuities, Covariance Beta, Flotation Bonds & Cummings Products',
    totalMarks: 100,
    durationMinutes: 180,
    difficulty: 'Challenge Level (3 Hours)',
    scenario:
      'Built directly from Brigham & Ehrhardt 16e’s "Challenging" End-of-Chapter problems (Problems 4-34, 4-31, 7-18, 9-14, 9-12, and 10-13 Cummings Products) to ensure you can crush even the toughest curveball on exam day.',
    topicsTested: [
      'Growing Annuity & Delayed Semiannual TVM (Ch 4)',
      'Std-Dev & Correlation Beta Formula (Ch 6)',
      'Industry Yield Nonconstant Stock (Ch 7)',
      'De Minimis Debt Flotation & Retention Growth (Ch 9)',
      'Nonnormal Mutually Exclusive Crossover (Ch 10)',
    ],
    pacingGuide: [
      { window: '0:00 – 0:35', target: 'Q1: Growing Annuity & Delayed Compounding (20 Marks)' },
      { window: '0:35 – 1:10', target: 'Q2: Correlation-Based Beta & Portfolio CAPM (15 Marks)' },
      { window: '1:10 – 1:45', target: 'Q3: Industry Yield Bridge & Multistage Stock (20 Marks)' },
      { window: '1:45 – 2:20', target: 'Q4: 10% Debt Flotation & Retention EPS (20 Marks)' },
      { window: '2:20 – 2:55', target: 'Q5: Cummings Products Crossover & MIRR (25 Marks)' },
      { window: '2:55 – 3:00', target: 'Final Appendix Precision Verification' },
    ],
    questions: [
      {
        id: 'm4-q1',
        number: 1,
        title: 'Question 1 · Growing Retirement Annuity (4-34) & Semiannual Horizon (4-31)',
        topicTag: 'Syllabus Ch 5 (16e 4-34 & 4-31)',
        marks: 20,
        prompt:
          'Part A (4-34): You want $1,000,000 in 25 years by making 25 annual deposits starting TODAY (t = 0..24) into a bank paying 8% annually. Your deposits grow by 3% every year. What must your FIRST deposit be ($)?\nPart B (4-31a): On Jan 1 (today), you make 5 semiannual deposits of $100 each (t = 0, 0.5, 1.0, 1.5, 2.0) at 12% nominal compounded semiannually, then leave the account untouched until Year 10. What is the balance at Year 10 ($)?',
        parts: [
          { id: 'pmt1', label: 'a. First growing deposit at t = 0 ($)', unit: '$', expected: 9736.96, tolerance: 5, decimals: 2 },
          { id: 'fv10', label: 'b. Year-10 account balance ($)', unit: '$', expected: 1432.02, tolerance: 0.5, decimals: 2 },
        ],
        hints: [
          'For 4-34: Use real rate r_real = (1.08/1.03) - 1 = 4.854369%, real FV = $1,000,000 / 1.03^25 = $477,605.57, and multiply the 25-yr FVIFA factor by (1 + r_real) for start-of-year deposits!',
          'For 4-31a: 5 start-of-period deposits at 6% reach FVA_due(5) at t = 2.5 yrs (5th half-year) = $597.53, then compound for 15 more half-years at 6%!',
        ],
        solutionSteps: [
          {
            label: 'a. Growing Annuity First Deposit (4-34)',
            detail: 'Convert nominal FV and rate to real terms: r_real = 4.854369%, real FV = $477,605.57. Due factor = FVIFA(4.854369%, 25) × 1.0485437 = 49.0452 → PMT_1 = $9,736.96.',
            formulaLatex: 'PMT_1 = \\$9,736.96',
          },
          {
            label: 'b. Five Semiannual Deposits Held to Year 10 (4-31a)',
            detail: 'Deposits at periods 0, 1, 2, 3, 4 have FVA_due(5, 6%) = $597.5319 at period 5, then grow 15 periods to period 20.',
            formulaLatex: 'FV_{20} = \\$597.5319 \\times (1.06)^{15} = \\$1,432.02',
          },
        ],
        rubricCriteria: ['Real discount rate & Period-Start growing deposit (12 pts)', 'Semiannual timeline compounding (8 pts)'],
      },
      {
        id: 'm4-q2',
        number: 2,
        title: 'Question 2 · Correlation-Derived Beta & Portfolio Required Return',
        topicTag: 'Syllabus Ch 8 (16e Ch 6)',
        marks: 15,
        prompt:
          'The market portfolio has σ_M = 15%. Stock 1 has σ_1 = 25% and correlation with the market ρ_{1,M} = 0.60; Stock 2 has σ_2 = 18% and ρ_{2,M} = 0.40. Given r_RF = 5.0% and RP_M = 6.0%, form a portfolio with 65% in Stock 1 and 35% in Stock 2.\nCompute (a) Beta of Stock 1, (b) Beta of Stock 2, (c) Portfolio Beta, and (d) Portfolio Required Return (%).',
        parts: [
          { id: 'b1', label: 'a. Beta of Stock 1', unit: '', expected: 1.0, tolerance: 0.01, decimals: 2 },
          { id: 'b2', label: 'b. Beta of Stock 2', unit: '', expected: 0.48, tolerance: 0.01, decimals: 2 },
          { id: 'bp', label: 'c. Portfolio Beta', unit: '', expected: 0.818, tolerance: 0.01, decimals: 3 },
          { id: 'rp', label: 'd. Portfolio Required Return (%)', unit: '%', expected: 9.91, tolerance: 0.05, decimals: 2 },
        ],
        hints: [
          'Use Eq. 6-8: b_i = (σ_i / σ_M) × ρ_{i,M}.',
        ],
        solutionSteps: [
          {
            label: 'a–d. Beta Formula & CAPM',
            detail: 'b_1 = (25/15)(0.6) = 1.00; b_2 = (18/15)(0.4) = 0.48; b_p = 0.65(1.00) + 0.35(0.48) = 0.818.',
            formulaLatex: 'r_p = 5\\% + 0.818(6\\%) = 9.91\\%',
          },
        ],
        rubricCriteria: ['Individual betas via Eq. 6-8 (8 pts)', 'Portfolio beta & CAPM (7 pts)'],
      },
      {
        id: 'm4-q3',
        number: 3,
        title: 'Question 3 · Industry Yield Bridge & Nonconstant Growth (7-18)',
        topicTag: 'Syllabus Ch 9 (16e 7-18)',
        marks: 20,
        prompt:
          'The average firm in C&J Corp.’s industry grows at 6% constantly and has an expected dividend yield of 7%. C&J has the same risk as the industry average, just paid D_0 = $1.00, and expects dividends to grow 50% in Year 1 and 25% in Year 2 before stabilizing at 6% constantly thereafter.\nFind (a) required return r_s (%), (b) Horizon price P_2 ($), and (c) intrinsic share price P_0 ($).',
        parts: [
          { id: 'rs', label: 'a. Required return r_s (%)', unit: '%', expected: 13.0, tolerance: 0.05, decimals: 2 },
          { id: 'p2', label: 'b. Horizon price P_2 ($)', unit: '$', expected: 28.39, tolerance: 0.1, decimals: 2 },
          { id: 'p0', label: 'c. Intrinsic price today P_0 ($)', unit: '$', expected: 25.03, tolerance: 0.1, decimals: 2 },
        ],
        hints: [
          'Industry r_s = Dividend Yield (7%) + Growth (6%) = 13%.',
          'D_1 = $1.50, D_2 = $1.875 → P_2 = 1.875(1.06)/(0.13 - 0.06).',
        ],
        solutionSteps: [
          {
            label: 'a–c. Industry Required Return & C&J Valuation',
            detail: 'r_s = 7% + 6% = 13%. D_1 = $1.50, D_2 = $1.875, P_2 = $28.3929.',
            formulaLatex: '\\hat{P}_0 = \\frac{1.50}{1.13} + \\frac{1.875 + 28.3929}{1.13^2} = \\$25.03',
          },
        ],
        rubricCriteria: ['Infer r_s from industry yields (6 pts)', 'D_1, D_2, P_2 & P_0 (14 pts)'],
      },
      {
        id: 'm4-q4',
        number: 4,
        title: 'Question 4 · Bond Flotation Costs (9-14) & Retention Growth EPS (9-12)',
        topicTag: 'Syllabus Ch 10 (16e 9-14 & 9-12)',
        marks: 20,
        prompt:
          'Part A (9-14): A firm issues 20-year, 9% annual-coupon bonds ($1,000 par) at $1,000 issue price with 10% flotation costs (exceeds 0.25%×20 = 5% de minimis limit, so apply the constant-yield method: solve pre-tax YTM on $900 net proceeds manually via Approx YTM + linear interpolation, then multiply by (1 - T)). Tax rate T = 25%.\nPart B (9-12): Spencer Supply sells for $60, expects EPS_0 = $5.40, D_1 = $3.60, and investors require r_s = 9%. Assuming retained earnings earn r_s, find expected g_L (%) and next year’s EPS_1 ($).',
        parts: [
          { id: 'rdat', label: 'A. After-tax bond cost with 10% flotation (%)', unit: '%', expected: 7.64, tolerance: 0.06, decimals: 2 },
          { id: 'gl', label: 'B1. Implied constant growth g_L (%)', unit: '%', expected: 3.0, tolerance: 0.05, decimals: 2 },
          { id: 'eps1', label: 'B2. Next year’s expected EPS_1 ($)', unit: '$', expected: 5.562, tolerance: 0.02, decimals: 3 },
        ],
        hints: [
          'For 9-14: Set $900 = $90×PVIFA(r_d*, 20) + $1,000/(1+r_d*)^20 → Approx YTM = [90 + (1000-900)/20]/[(1000+900)/2] = 10.00%; test 10% ($914.86) & 10.5% ($876.54), interpolate r_d* = 10.19%, then × (1 - 0.25) = 7.64%.',
          'For 9-12: g_L = r_s - D_1/P_0 = 9% - 3.60/60 = 3%; EPS_1 = 5.40(1.03).',
        ],
        manualFormula: 'Approx r_d* = 10.00% → 10% ($914.86) & 10.5% ($876.54) → 10.19% × (1−0.25) = 7.64%',
        solutionSteps: [
          {
            label: 'Part A: Manual Bond YTM With 10% Flotation (9-14)',
            detail: 'Net proceeds = $1,000(1 - 0.10) = $900. Approx YTM = [90 + (1000-900)/20]/950 = 10.00%. Test r = 10% ($914.86) and r = 10.5% ($876.54) → 10% + [(914.86-900)/(914.86-876.54)]×0.5% = 10.19% (exact 10.187%).',
            formulaLatex: 'r_d(1-T) = 10.187\\%(1 - 0.25) = 7.64\\%',
          },
          {
            label: 'Part B: Growth Rate & EPS Projection (9-12)',
            detail: 'g_L = 9% - ($3.60/$60) = 3.00%. Since retention earnings earn ROE = r_s = 9% and payout = 2/3, g = (1/3)(9%) = 3%, so EPS_1 = 5.40(1.03) = $5.562.',
            formulaLatex: 'g_L = 3.0\\%, \\quad EPS_1 = \\$5.562',
          },
        ],
        rubricCriteria: ['Debt flotation YTM & tax shield (10 pts)', 'g_L & EPS_1 (10 pts)'],
      },
      {
        id: 'm4-q5',
        number: 5,
        title: 'Question 5 · Cummings Products Nonnormal Cash Flows & Crossover (10-13)',
        topicTag: 'Syllabus Ch 11 (16e 10-13)',
        marks: 25,
        prompt:
          'Cummings Products evaluates two mutually exclusive projects over Years 0–7: Project A = [-400, -528, -219, -150, +1100, +820, +990, -325]; Project B = [-650, +210, +210, +210, +210, +210, +210, +210].\nCompute (a) NPV_A at 10% ($), (b) NPV_B at 10% ($), (c) NPV_A at 17% ($), (d) NPV_B at 17% ($), (e) MIRR_A at 10% (%), (f) MIRR_B at 10% (%), and (g) Crossover Rate (%).',
        parts: [
          { id: 'npva10', label: 'a. NPV_A at 10% ($)', unit: '$', expected: 478.83, tolerance: 1.0, decimals: 2 },
          { id: 'npvb10', label: 'b. NPV_B at 10% ($)', unit: '$', expected: 372.37, tolerance: 1.0, decimals: 2 },
          { id: 'npva17', label: 'c. NPV_A at 17% ($)', unit: '$', expected: 133.76, tolerance: 1.0, decimals: 2 },
          { id: 'npvb17', label: 'd. NPV_B at 17% ($)', unit: '$', expected: 173.7, tolerance: 1.0, decimals: 2 },
          { id: 'mirra', label: 'e. MIRR_A at 10% (%)', unit: '%', expected: 14.91, tolerance: 0.1, decimals: 2 },
          { id: 'mirrb', label: 'f. MIRR_B at 10% (%)', unit: '%', expected: 17.35, tolerance: 0.1, decimals: 2 },
          { id: 'cross', label: 'g. Crossover rate (%)', unit: '%', expected: 14.76, tolerance: 0.15, decimals: 2 },
        ],
        hints: [
          'At 10% WACC, choose Project A ($478.83 > $372.37) EVEN THOUGH Project B has higher IRR (25.8% vs 20.7%) and higher MIRR (17.35% vs 14.91%)—because A has a larger scale of outflows ($1,263.76 PV of costs vs $650)!',
          'Crossover rate: ΔCF = CF_A - CF_B = [250, -738, -429, -360, 890, 610, 780, -535]; test r = 14% (+$14.86) & r = 15% (-$4.60) and linearly interpolate!',
        ],
        manualFormula: 'Crossover ΔCF: 14% (+$14.86) & 15% (−$4.60) → 14% + [14.86/(14.86+4.60)]×1% = 14.76%',
        solutionSteps: [
          {
            label: 'a–d & g. NPV Ranking Reversal & Manual Crossover Interpolation',
            detail: 'At 10%: NPV_A ($478.83) > NPV_B ($372.37). At 17%: NPV_B ($173.70) > NPV_A ($133.76). For ΔCF = CF_A - CF_B: NPV_Δ(14%) = +$14.86, NPV_Δ(15%) = -$4.60 → 14% + [14.86/(14.86+4.60)]×1% = 14.76%.',
            formulaLatex: 'r_{\\text{cross}} = 14\\% + \\frac{14.86}{14.86 + 4.60}(1\\%) = 14.76\\%',
          },
          {
            label: 'e–f. MIRR_A and MIRR_B (Scale Warning!)',
            detail: 'Project A has negative CFs in Years 0, 1, 2, 3, and 7 (PV of outflows = $1,263.76 at 10%), while TV of inflows = $3,341.00 → MIRR_A = 14.91%. Because scale differs ($1,263.76 vs $650), ONLY NPV picks correctly at 10%!',
            formulaLatex: 'MIRR_A = 14.91\\%, \\quad MIRR_B = 17.35\\%',
          },
        ],
        rubricCriteria: ['NPVs at 10% & 17% (10 pts)', 'MIRR_A separating negative CFs at Y0..3 & Y7 (8 pts)', 'Crossover rate & scale insight (7 pts)'],
      },
    ],
  },
];
