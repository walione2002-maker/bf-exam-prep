import type { ModuleSectionContent } from '../../types';

export const tvmData: ModuleSectionContent = {
  id: 'tvm',
  overview:
    'Time Value of Money (Syllabus Ch 5 · Brigham & Ehrhardt 16e Ch 4) is the mathematical backbone of every valuation, WACC, and capital budgeting problem on your 3-hour final. Master timelines, compounding vs. discounting, ordinary vs. due annuities, perpetuities, uneven cash flows, EAR vs. nominal APR, and loan amortization.',
  learningGoals: [
    'Construct exact cash flow timelines and convert annual rates/years into periodic rates (I_PER = I_NOM / M) and periods (N × M).',
    'Compute Future Value and Present Value for lump sums, ordinary annuities (END), annuities due (BGN), perpetuities, and uneven cash flow streams.',
    'Compare borrowing/investment offers fairly using Effective Annual Rate (EAR / EFF%) across semiannual, quarterly, monthly, and daily compounding.',
    'Build multi-year Loan Amortization Schedules separating interest expense from principal reduction, and handle growing annuities via real discount rates.',
  ],
  analogy: {
    title: 'A Dollar Today Is a Seed; A Dollar Tomorrow Is a Harvest',
    headline: 'Why $1,000 in your pocket today is always worth more than $1,000 five years from now.',
    paragraphs: [
      'Imagine two farmers: Sara gets 100 apple seeds today and plants them immediately at an 8% annual yield. Ali gets 100 identical seeds five years later. Even though both received "100 seeds," Sara already owns a growing orchard by Year 5 while Ali is just breaking soil.',
      'Finance works identically: cash today can be invested at an opportunity cost rate I to earn interest-on-interest (compounding). Moving cash forward in time multiplies by (1 + I)^N; pulling future cash backward to today divides by (1 + I)^N (discounting).',
    ],
    takeaway:
      'Never add or compare dollars located at different points on the timeline! Always translate every cash flow to the same point (usually t = 0 or t = N) using the periodic interest rate I_PER.',
  },
  keyFormulas: [
    {
      label: 'Lump-Sum FV & PV',
      latex: 'FV_N = PV(1 + I)^N \\qquad PV = \\frac{FV_N}{(1 + I)^N}',
      note: 'Core compounding and discounting identity',
    },
    {
      label: 'Ordinary Annuity PV & FV',
      latex: 'PVA_N = PMT\\left[\\frac{1}{I} - \\frac{1}{I(1+I)^N}\\right] \\qquad FVA_N = PMT\\left[\\frac{(1+I)^N - 1}{I}\\right]',
      note: 'Payments at END of each period (default END mode)',
    },
    {
      label: 'Annuity Due Conversion',
      latex: 'PVA_{\\text{Due}} = PVA_{\\text{Ord}}(1 + I) \\qquad FVA_{\\text{Due}} = FVA_{\\text{Ord}}(1 + I)',
      note: 'Payments at BEGINNING of each period (BGN mode)',
    },
    {
      label: 'Perpetuity & Effective Annual Rate',
      latex: 'PV_{\\text{Perp}} = \\frac{PMT}{I} \\qquad EAR = \\left(1 + \\frac{I_{\\text{NOM}}}{M}\\right)^M - 1',
      note: 'Infinite equal payments & true annualized rate',
    },
  ],
  mentalModelTitle: 'Core TVM Architecture & Compounding Mechanics',
  mentalModelPoints: [
    {
      title: 'Step 1 — Draw the Timeline First (t = 0 to t = N)',
      detail:
        'A timeline shows cash flow timing (tick marks = end of period t, where t = 0 is today) and the periodic discount rate. In deferred problems (like depositing at t = 1 instead of t = 0, or withdrawing at t = 1..4), counting tick marks prevents off-by-one N errors.',
      formulaLatex: 't=0 \\longrightarrow t=1 \\longrightarrow t=2 \\longrightarrow \\cdots \\longrightarrow t=N',
    },
    {
      title: 'Step 2 — Ordinary Annuity (END) vs. Annuity Due (BGN)',
      detail:
        'An ordinary annuity pays at the END of each period (t = 1..N). An annuity due pays at the BEGINNING of each period (t = 0..N-1), so every cash flow compounds one extra period and discounts one fewer period—making both PV and FV exactly (1 + I) times larger.',
      formulaLatex: 'PVA_{\\text{Due}} = PVA_{\\text{Ord}}(1+I), \\quad FVA_{\\text{Due}} = FVA_{\\text{Ord}}(1+I)',
    },
    {
      title: 'Step 3 — Non-Annual Compounding Rule (I_PER and N × M)',
      detail:
        'Never put a nominal annual rate I_NOM on a sub-annual timeline! Convert to the periodic rate I_PER = I_NOM / M and total periods N_total = N × M. Only when M = 1 (annual compounding) does I_NOM = I_PER = EAR.',
      formulaLatex: 'FV_N = PV\\left(1 + \\frac{I_{\\text{NOM}}}{M}\\right)^{MN}, \\quad EAR = \\left(1 + \\frac{I_{\\text{NOM}}}{M}\\right)^M - 1',
    },
    {
      title: 'Step 4 — Amortized Loans (Constant PMT, Falling Interest)',
      detail:
        'Each equal loan payment first covers Interest_t = BegBalance_t × I_PER, and the remainder reduces Principal: Principal_t = PMT - Interest_t. Over time, interest declines and principal repayment accelerates until EndBalance_N = 0.',
      formulaLatex: '\\text{Interest}_t = \\text{Balance}_{t-1} \\times I_{\\text{PER}}, \\quad \\text{Principal}_t = PMT - \\text{Interest}_t',
    },
    {
      title: 'Step 5 — Growing Annuities & Real Rates',
      detail:
        'When payments grow at constant rate g while earning nominal rate I, use the Fisher/real rate r_real = (1 + I)/(1 + g) - 1 to convert the growing stream into a constant real annuity.',
      formulaLatex: 'r_{\\text{real}} = \\frac{1 + I}{1 + g} - 1',
    },
  ],
  comparisonTable: {
    title: 'TVM Cash Flow Types & Exact Mode Mapping',
    headers: ['Stream Type', 'Timing', 'BA II Plus Mode', 'Formula Multiplier'],
    rows: [
      {
        feature: 'Lump Sum',
        columns: ['Single cash flow at t = N', 'N/A (PMT = 0)', '(1 + I)^N or (1 + I)^(-N)'],
      },
      {
        feature: 'Ordinary Annuity',
        columns: ['Equal PMT at t = 1, 2, ..., N', 'END (Default)', '[(1 - (1+I)^(-N)) / I]'],
      },
      {
        feature: 'Annuity Due',
        columns: ['Equal PMT at t = 0, 1, ..., N-1', 'BGN (2nd BGN -> SET)', 'Ordinary × (1 + I)'],
      },
      {
        feature: 'Perpetuity',
        columns: ['Equal PMT forever (t = 1..∞)', 'Limit as N → ∞', 'PMT / I'],
      },
      {
        feature: 'Uneven Stream',
        columns: ['Different CF_t each period', 'CF register + NPV', 'Sum of CF_t / (1 + I)^t'],
      },
    ],
  },
  traps: [
    {
      id: 'tvm-trap-bgn',
      title: 'Trap #1: Leaving Your Calculator in BGN Mode (or Forgetting BGN)',
      summary:
        'Students switch their BA II Plus to BGN for an annuity due and forget to switch back to END for the next ordinary annuity or bond question.',
      whyItFails:
        'Every subsequent PMT problem becomes inflated by (1 + I_PER), silently throwing off PV, FV, PMT, and bond YTM answers by several percent.',
      fixSummary:
        'Verify whether "BGN" appears on screen before EVERY calculation, or always solve in END mode and multiply PV/FV by (1 + I_PER) manually for an annuity due.',
      fixFormulaLatex: 'PVA_{\\text{Due}} = PVA_{\\text{Ord}} \\times (1 + I_{\\text{PER}})',
    },
    {
      id: 'tvm-trap-nom-vs-per',
      title: 'Trap #2: Using Nominal I_NOM Instead of Periodic I_PER on Sub-Annual Loans',
      summary:
        'Entering N = 5 and I/Y = 12 for a 5-year monthly car loan instead of N = 60 and I/Y = 1%.',
      whyItFails:
        'You discount 5 annual periods at 12% instead of 60 monthly periods at 1%, wildly mispricing the monthly payment and EAR.',
      fixSummary:
        'Multiply years by M (60 months) AND divide nominal annual rate by M (12% / 12 = 1% per month), OR set P/Y = 12 in BA II Plus.',
      fixFormulaLatex: 'N_{\\text{total}} = N \\times M, \\qquad I_{\\text{PER}} = \\frac{I_{\\text{NOM}}}{M}',
    },
    {
      id: 'tvm-trap-deferred-date',
      title: 'Trap #3: Comparing Dollars at Different Dates (Ch 4 ST-2c Trap)',
      summary:
        'Comparing a $735.03 PV at t = 0 directly against a $750 lump sum offered at t = 1.',
      whyItFails:
        '$735.03 today grows to $735.03 × 1.08 = $793.83 at t = 1—which actually BEATS $750 at t = 1!',
      fixSummary:
        'Always compound or discount all alternatives to the exact same reference date before picking the higher PV/FV.',
    },
  ],
  examples: [
    {
      id: 'tvm-ex-1',
      title: 'Deferred Deposit & Compounding Frequencies',
      sourceRef: 'Brigham & Ehrhardt 16e · Ch 4 ST-1',
      description:
        'Deposit $1,000 one year from now (t = 1) at 8% nominal. Find the balance at Year 4 under (a) annual compounding, (b) quarterly compounding, (c) four $250 EOY deposits, and (d) equal deposits needed to match part (a).',
      givenData: [
        'Deposit date = t = 1; Horizon = t = 4 → 3 compounding years',
        'I_NOM = 8% (annual M=1, quarterly M=4)',
      ],
      steps: [
        {
          label: 'Part (a): Annual compounding (t = 1 to t = 4)',
          detail: 'There are 4 - 1 = 3 compounding years at 8% per year.',
          formulaLatex: 'FV_4 = \\$1,000(1.08)^3 = \\$1,259.71',
        },
        {
          label: 'Part (b): Quarterly compounding (t = 1 to t = 4)',
          detail: '3 years × 4 quarters/yr = 12 quarters at I_PER = 8%/4 = 2% per quarter.',
          formulaLatex: 'FV_4 = \\$1,000(1.02)^{12} = \\$1,268.24',
        },
        {
          label: 'Part (c): 4 EOY deposits of $250 at 8% annual',
          detail: 'Ordinary annuity future value at t = 4.',
          formulaLatex: 'FVA_4 = \\$250 \\left[\\frac{1.08^4 - 1}{0.08}\\right] = \\$250(4.5061) = \\$1,126.53',
        },
        {
          label: 'Part (d): Required PMT to reach $1,259.71',
          detail: 'Divide target FV by the 4-year FVA factor 4.5061.',
          formulaLatex: 'PMT = \\frac{\\$1,259.71}{4.506112} = \\$279.56',
        },
      ],
      finalAnswer: '(a) $1,259.71 · (b) $1,268.24 · (c) $1,126.53 · (d) $279.56',
      calculatorKeystrokes: 'Part (b): N=12, I/Y=2, PV=-1000, PMT=0 → CPT FV = 1,268.24',
    },
    {
      id: 'tvm-ex-2',
      title: 'Matching Effective Annual Rates Across Banks',
      sourceRef: 'Brigham & Ehrhardt 16e · Ch 4 ST-3',
      description:
        'Bank A pays 8% compounded quarterly. Bank B compounds monthly. What nominal rate must Bank B quote to offer the exact same EAR?',
      givenData: ['Bank A: I_NOM = 8%, M = 4', 'Bank B: M = 12, EAR_B = EAR_A'],
      steps: [
        {
          label: 'Step 1: Compute Bank A Effective Annual Rate',
          detail: 'Convert 8% quarterly to EAR.',
          formulaLatex: 'EAR_A = \\left(1 + \\frac{0.08}{4}\\right)^4 - 1 = 1.02^4 - 1 = 8.2432\\%',
        },
        {
          label: 'Step 2: Solve Bank B Nominal Rate for M = 12',
          detail: 'Set (1 + I_B/12)^12 = 1.082432 and solve for I_B.',
          formulaLatex: 'I_{\\text{NOM},B} = 12\\left[(1.082432)^{1/12} - 1\\right] = 12(0.006623) = 7.947\\% \\approx 7.95\\%',
        },
      ],
      finalAnswer: 'EAR = 8.24% · Bank B Nominal Rate = 7.95%',
      calculatorKeystrokes: 'ICONV: NOM=8, C/Y=4 → CPT EFF=8.2432; set C/Y=12 → CPT NOM=7.947',
    },
    {
      id: 'tvm-ex-3',
      title: '5-Year Loan Amortization Schedule (First 2 Years)',
      sourceRef: 'Brigham & Ehrhardt 16e · Problem 4-20a',
      description:
        'A $25,000 loan is repaid in 5 equal annual year-end installments at 10% interest. Find the payment and Year 1 & Year 2 interest.',
      givenData: ['Principal PV = $25,000', 'N = 5 years', 'I = 10% annual'],
      steps: [
        {
          label: 'Step 1: Solve Annual Payment (PMT)',
          detail: 'Use ordinary annuity PV formula.',
          formulaLatex: 'PMT = \\frac{\\$25,000}{\\frac{1 - 1.10^{-5}}{0.10}} = \\frac{\\$25,000}{3.790787} = \\$6,594.94',
        },
        {
          label: 'Step 2: Year 1 Interest & Principal Split',
          detail: 'Interest_1 = 10% × $25,000 = $2,500.00; Principal_1 = $6,594.94 - $2,500 = $4,094.94; Ending Balance_1 = $20,905.06.',
          formulaLatex: '\\text{Int}_1 = \\$2,500.00, \\quad \\text{Bal}_1 = \\$25,000 - \\$4,094.94 = \\$20,905.06',
        },
        {
          label: 'Step 3: Year 2 Interest',
          detail: 'Interest_2 is 10% of the reduced balance $20,905.06.',
          formulaLatex: '\\text{Int}_2 = 0.10 \\times \\$20,905.06 = \\$2,090.51',
        },
      ],
      finalAnswer: 'PMT = $6,594.94 · Year 1 Int = $2,500.00 · Year 2 Int = $2,090.51',
      calculatorKeystrokes: 'N=5, I/Y=10, PV=25000, FV=0 → CPT PMT=-6594.94 → 2nd AMORT',
    },
  ],
  practiceProblems: [
    {
      id: 'tvm_p1',
      title: 'Problem 4-8 · Monthly Auto Loan & Effective Annual Rate',
      sourceRef: '16e Problem 4-8',
      difficulty: 'Core',
      marks: 8,
      prompt:
        'You want to buy a car, and a local bank will lend you $20,000. The loan would be fully amortized over 5 years (60 months), and the nominal interest rate would be 12%, with interest paid monthly. Compute the monthly loan payment (positive magnitude) and the loan’s effective annual rate (EAR / EFF%).',
      parts: [
        { id: 'pmt', label: 'a. Monthly loan payment ($)', unit: '$', expected: 444.89, tolerance: 0.1, decimals: 2 },
        { id: 'ear', label: 'b. Effective annual rate (EFF%)', unit: '%', expected: 12.68, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        'Monthly periodic rate I_PER = 12% / 12 = 1.0% per month, and N = 60 months.',
        'EAR = (1 + 0.12/12)^12 - 1 = (1.01)^12 - 1.',
      ],
      calculatorKeystrokes: 'N=60, I/Y=1, PV=20000, FV=0 → CPT PMT = -444.89',
      solutionSteps: [
        {
          label: 'a. Monthly Payment',
          detail: 'Convert nominal 12% monthly to I_PER = 1% and N = 60 periods.',
          formulaLatex: 'PMT = \\frac{\\$20,000}{\\frac{1 - 1.01^{-60}}{0.01}} = \\frac{\\$20,000}{44.955038} = \\$444.89',
        },
        {
          label: 'b. Effective Annual Rate',
          detail: 'Compound 1% monthly rate over 12 months.',
          formulaLatex: 'EAR = (1.01)^{12} - 1 = 0.126825 = 12.68\\%',
        },
      ],
    },
    {
      id: 'tvm_p2',
      title: 'Problem ST-2 · Target $1,000 Goal & Semiannual Top-Up',
      sourceRef: '16e Ch 4 ST-2',
      difficulty: 'Exam Level',
      marks: 12,
      prompt:
        'Assume 4 years from now (Year 4) you need $1,000. Your bank compounds interest at 8% annually.\n(a) How much lump sum must you deposit 1 year from now (at Year 1) to reach $1,000 at Year 4?\n(b) If instead you make 4 equal deposits at the end of Years 1 through 4, how large is each payment?\n(f) Suppose your father gives you $400 at Year 1, and you make 6 equal deposits every 6 months thereafter (t = 1.5 to t = 4.0) at 8% nominal compounded semiannually. How large is each of those 6 deposits?\n(g) What is the effective annual rate paid by the bank in part (f)?',
      parts: [
        { id: 'a', label: 'a. Lump sum deposited at Year 1 ($)', unit: '$', expected: 793.83, tolerance: 0.1, decimals: 2 },
        { id: 'b', label: 'b. Equal annual payment Years 1–4 ($)', unit: '$', expected: 221.92, tolerance: 0.1, decimals: 2 },
        { id: 'f', label: 'f. Each of 6 semiannual deposits ($)', unit: '$', expected: 74.46, tolerance: 0.1, decimals: 2 },
        { id: 'g', label: 'g. Semiannual bank EAR (%)', unit: '%', expected: 8.16, tolerance: 0.03, decimals: 2 },
      ],
      hints: [
        'In part (a), money deposited at Year 1 grows for 3 years (4 - 1 = 3) to reach Year 4.',
        'In part (f), the $400 at Year 1 compounds for 6 semiannual periods at 4% per 6 months ($506.13), leaving $493.87 to be funded by 6 annuity deposits.',
      ],
      calculatorKeystrokes: 'Part (f): 400*(1.04)^6 = 506.13; N=6, I/Y=4, PV=0, FV=493.87 → CPT PMT=-74.46',
      solutionSteps: [
        {
          label: 'a. Lump Sum at Year 1',
          detail: 'Discount $1,000 back 3 years from Year 4 to Year 1.',
          formulaLatex: 'PV_1 = \\frac{\\$1,000}{1.08^3} = \\$793.83',
        },
        {
          label: 'b. 4-Year Ordinary Annuity Payment',
          detail: 'Solve PMT with FV = $1,000, N = 4, I = 8%.',
          formulaLatex: 'PMT = \\frac{\\$1,000}{(1.08^4 - 1)/0.08} = \\frac{\\$1,000}{4.506112} = \\$221.92',
        },
        {
          label: 'f. Semiannual Top-Up Deposits',
          detail: 'Future value of $400 after 6 semiannual periods at 4% is $506.13. Remaining gap is $1,000 - $506.13 = $493.87.',
          formulaLatex: 'PMT = \\frac{\\$493.87}{(1.04^6 - 1)/0.04} = \\frac{\\$493.87}{6.632975} = \\$74.46',
        },
        {
          label: 'g. Bank Effective Annual Rate',
          detail: '8% compounded semiannually.',
          formulaLatex: 'EAR = (1 + 0.08/2)^2 - 1 = 1.04^2 - 1 = 8.16\\%',
        },
      ],
    },
    {
      id: 'tvm_p3',
      title: 'Problems 4-28 & 4-27 · EAR Valuation & Perpetuity Shock',
      sourceRef: '16e Problems 4-28 & 4-27',
      difficulty: 'Challenge',
      marks: 10,
      prompt:
        'Part A (4-28): A security pays $50 at the end of each of the next 4 years plus an extra $1,000 at the end of Year 4. Your alternative bank account pays 8% nominal with quarterly compounding, so your required EAR on the annual-pay security equals that bank EAR. What is the security’s present value?\nPart B (4-27): Compute the present value of a $100 annual perpetuity at a 7% discount rate, and if rates double to 14%.',
      parts: [
        { id: 'pv_sec', label: 'A. PV of security discounted at EAR ($)', unit: '$', expected: 893.26, tolerance: 0.25, decimals: 2 },
        { id: 'perp7', label: 'B1. Perpetuity PV at 7% ($)', unit: '$', expected: 1428.57, tolerance: 0.2, decimals: 2 },
        { id: 'perp14', label: 'B2. Perpetuity PV at 14% ($)', unit: '$', expected: 714.29, tolerance: 0.2, decimals: 2 },
      ],
      hints: [
        'Because the security pays annually, you MUST discount its cash flows at the bank’s EAR = (1.02)^4 - 1 = 8.243216%, NOT 8.0%!',
        'Perpetuity PV = PMT / I.',
      ],
      calculatorKeystrokes: 'N=4, I/Y=8.243216, PMT=50, FV=1000 → CPT PV = -893.26',
      solutionSteps: [
        {
          label: 'Part A: Convert Quarterly Bank Rate to EAR, Then Price Security',
          detail: 'EAR = (1 + 0.08/4)^4 - 1 = 8.243216%. Discount annual $50 annuity + $1,000 FV at 8.243216%.',
          formulaLatex: 'PV = \\$50\\left[\\frac{1 - 1.082432^{-4}}{0.082432}\\right] + \\frac{\\$1,000}{1.082432^4} = \\$893.26',
        },
        {
          label: 'Part B: Perpetuity Rate Doubling Effect',
          detail: 'Doubling the discount rate cuts perpetuity value exactly in half.',
          formulaLatex: 'PV_{7\\%} = \\frac{\\$100}{0.07} = \\$1,428.57, \\quad PV_{14\\%} = \\frac{\\$100}{0.14} = \\$714.29',
        },
      ],
    },
  ],
};
