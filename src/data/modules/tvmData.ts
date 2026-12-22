import type { ModuleSectionContent } from '../../types';

export const tvmData: ModuleSectionContent = {
  id: 'tvm',
  overview:
    'Time Value of Money (Brigham & Houston 15e Chapter 5 · Whiteboard Ch 5) is the mathematical backbone of every valuation, WACC, and capital budgeting problem on your 3-hour final. Master timelines, compounding vs. discounting lump sums, ordinary vs. due annuities, perpetuities, uneven streams, EFF% (EAR) vs. nominal APR, fractional periods, loan amortization, and inflation-adjusted growing cash flows.',
  learningGoals: [
    'Construct cash flow timelines and convert stated annual rates (I_NOM) and years into periodic rates (I_PER = I_NOM / M) and total periods (NM).',
    'Compute Future Value and Present Value algebraically for lump sums, ordinary annuities (period-end), annuities due (period-start), perpetuities, and uneven cash flow streams.',
    'Compare borrowing or savings accounts fairly using the Effective Annual Rate (EFF% / EAR) across annual, semiannual, quarterly, monthly, and daily compounding.',
    'Build Loan Amortization Schedules (15e Sec. 5-18) separating declining interest from rising principal repayment, and solve fractional-period and growing/inflation annuities.',
  ],
  analogy: {
    title: 'A Dollar Today Is a Seed; A Dollar Tomorrow Is a Harvest',
    headline: 'Why $1,000 in your hand today is always worth more than $1,000 five years from now.',
    paragraphs: [
      'Imagine two farmers: Sara receives 100 apple seeds today and plants them immediately at an 8% annual return. Ali receives 100 identical seeds five years later. Even though both got "100 seeds," Sara already owns a compounding orchard by Year 5 while Ali is only beginning.',
      'Finance works the exact same way (Brigham & Houston 15e Sec. 5-1): cash in hand today earns interest-on-interest over time. Moving cash forward along the timeline multiplies by (1 + I)^N (compounding); bringing future cash backward to t = 0 divides by (1 + I)^N (discounting).',
    ],
    takeaway:
      'Never add or subtract dollars sitting at different dates on the timeline! Always translate cash flows to the same date using the periodic interest rate I_PER.',
  },
  keyFormulas: [
    {
      label: 'Lump-Sum FV & PV (Flip +N → −N)',
      latex: 'FV_N = PV(1 + I)^{+N} \\qquad PV = FV_N(1 + I)^{-N}',
      note: 'One formula: +N moves forward, −N moves backward',
    },
    {
      label: 'Ordinary Annuity FV & PV (−N Twin)',
      latex: 'FVA_N = PMT\\left[\\frac{(1+I)^{+N} - 1}{+I}\\right] \\qquad PVA_N = PMT\\left[\\frac{(1+I)^{-N} - 1}{-I}\\right]',
      note: 'Take FVA and just change +N → −N (and +I → −I); same answer as FVA / (1+I)^N',
    },
    {
      label: 'Annuity Due Multiplier (15e Eq. 5.4 / 5.5a)',
      latex: 'FVA_{\\text{due}} = FVA_{\\text{ordinary}}(1 + I) \\qquad PVA_{\\text{due}} = PVA_{\\text{ordinary}}(1 + I)',
      note: 'Same ordinary formula—just multiply by (1 + I) for start-of-period payments',
    },
    {
      label: 'Perpetuity & Effective Annual Rate (15e Eq. 5.6 / 5.10)',
      latex: 'PV_{\\text{Perp}} = \\frac{PMT}{I} \\qquad \\text{EFF\\%} = \\left(1 + \\frac{I_{\\text{NOM}}}{M}\\right)^{M} - 1',
      note: 'Setting N → ∞ kills (1+I)^−N → 0 leaving PMT / I; inverse is I_NOM = M[(1+EFF%)^(1/M) − 1]',
    },
  ],
  mentalModelTitle: 'Core 15e Chapter 5 Manual Solving Architecture',
  mentalModelPoints: [
    {
      title: 'Step 1 — Draw the Time Line First (Sec. 5-1)',
      detail:
        'A timeline places t = 0 (today) on the left and shows tick marks for the end of each period. Drawing tick marks reveals immediately whether payments start today (t = 0, Annuity Due) or one period from today (t = 1, Ordinary Annuity) and prevents off-by-one exponent errors.',
      formulaLatex: 't=0 \\longrightarrow t=1 \\longrightarrow t=2 \\longrightarrow \\cdots \\longrightarrow t=N',
    },
    {
      title: 'Step 2 — Ordinary (Period-End) vs. Due (Period-Start) Multiplier (1 + I)',
      detail:
        'Because every Annuity Due payment occurs one period earlier than an Ordinary Annuity payment, every dollar earns one extra period of compounding in FV and loses one period of discounting in PV. Compute the Ordinary factor first, then multiply PV or FV by (1 + I) (or divide required PMT by (1 + I)).',
      formulaLatex: 'PVA_{\\text{due}} = PVA_{\\text{ord}}(1+I), \\quad FVA_{\\text{due}} = FVA_{\\text{ord}}(1+I)',
    },
    {
      title: 'Step 3 — Nonannual Compounding: Always Convert to I_PER and MN (Sec. 5-15 & 5-16)',
      detail:
        'Never plug a nominal annual rate I_NOM directly into a semiannual, quarterly, or monthly timeline! Set periodic rate I_PER = I_NOM / M and total periods = N × M. Only when M = 1 (annual compounding) does I_NOM = I_PER = EFF%.',
      formulaLatex: 'FV_N = PV\\left(1 + \\frac{I_{\\text{NOM}}}{M}\\right)^{MN}, \\quad \\text{EFF\\%} = \\left(1 + \\frac{I_{\\text{NOM}}}{M}\\right)^M - 1',
    },
    {
      title: 'Step 4 — Amortized Loans: Constant PMT, Falling Interest (Sec. 5-18)',
      detail:
        'Each equal loan payment pays Interest_t = BegBalance_t × I_PER first; the remaining dollars reduce Principal: Prin_t = PMT - Int_t. Over the loan’s life, interest declines and principal repayment accelerates until EndingBalance_N = 0.',
      formulaLatex: '\\text{Int}_t = \\text{BegBal}_t \\times I_{\\text{PER}}, \\quad \\text{Prin}_t = PMT - \\text{Int}_t',
    },
    {
      title: 'Step 5 — Fractional Periods & Growing / Inflation Cash Flows (Sec. 5-17)',
      detail:
        'Notice fractional exponents work directly on lump sums (e.g., t = 0.75 yr). For multi-year inflation or growing-deposit problems (like 15e 5-33, 5-39, and 5-40), inflate each future flow cleanly or convert via the real rate r_real = (1 + I)/(1 + g) - 1.',
      formulaLatex: 'r_{\\text{real}} = \\frac{1 + I}{1 + g} - 1',
    },
  ],
  conceptSections: [
    {
      id: 'tvm-c1',
      number: '01',
      title: 'Timelines, Compounding & Discounting Lump Sums (Sec. 5-1 to 5-5)',
      subtitle: 'Moving single cash flows forward (FV) and backward (PV), plus solving I and N on paper.',
      intuition: [
        'Suppose you deposit $100 today at 5% annual interest. At Year 1 you have $105.00; in Year 2 you earn 5% not just on the original $100, but also on the $5 interest from Year 1—giving $110.25. That "interest earned on prior interest" is compound interest, causing wealth to curve upward rather than climb in a flat straight line.',
        'Discounting reverses the telescope: asking "What is $29,000 due 20 years from now worth today at 5%?" asks how much you would have to invest today at 5% so it compounds into $29,000 by Year 20. Higher discount rates I or longer horizons N dramatically shrink Present Value.',
        'Whenever solving for an unknown annual growth rate I (CAGR) or doubling time N manually without a financial calculator, rearrange FV_N = PV(1 + I)^N algebraically: I = (FV_N / PV)^(1/N) - 1 and N = ln(FV_N / PV) / ln(1 + I).',
      ],
      formulaLatex: 'FV_N = PV(1 + I)^N \\qquad PV = \\frac{FV_N}{(1 + I)^N} \\qquad I = \\left(\\frac{FV_N}{PV}\\right)^{1/N} - 1 \\qquad N = \\frac{\\ln(FV_N / PV)}{\\ln(1 + I)}',
      formulaNote: 'Brigham & Houston 15e Chapter 5 Appendix C equations and exact algebraic inverses',
      symbolLegend: [
        {
          symbol: 'PV',
          fullForm: 'Present Value',
          meaning: 'Dollar value today (at t = 0, or start of compounding window) of a future lump sum.',
          formula: 'PV = FV_N / (1 + I)^N',
        },
        {
          symbol: 'FV_N',
          fullForm: 'Future Value at Period N',
          meaning: 'Accumulated dollar amount at the end of N periods after earning compound interest.',
          formula: 'FV_N = PV(1 + I)^N',
        },
        {
          symbol: 'I',
          fullForm: 'Interest Rate per Period',
          meaning: 'Annual (or periodic) opportunity-cost / compound growth rate expressed as a decimal (e.g., 6% = 0.06).',
          formula: 'I = (FV_N / PV)^(1/N) − 1',
        },
        {
          symbol: 'N',
          fullForm: 'Number of Compounding Periods',
          meaning: 'Total periods elapsed between PV and FV_N; solved using natural logarithms (ln) when unknown.',
          formula: 'N = ln(FV_N / PV) / ln(1 + I)',
        },
        {
          symbol: 'ln',
          fullForm: 'Natural Logarithm',
          meaning: 'Scientific calculator function used to bring an unknown exponent N down from (1 + I)^N.',
        },
      ],
      deepExplanation: [
        'Look closely at 15e Problem 5-11 (Sawyer Corporation): sales grew from $2.5 million in 2012 to $5.0 million in 2017 over 5 years. A student might claim: "Sales doubled (+100%) in 5 years, so growth was 100% / 5 = 20% per year." Why is that dead wrong? Because at 20% compound annual growth, $2.5M × (1.20)^5 = $6.22M, not $5.0M!',
        'The true compound annual growth rate solves 2.5(1 + g)^5 = 5.0 → g = (5.0 / 2.5)^(1/5) - 1 = 2^0.20 - 1 = 14.87%. Whenever a multiple-choice question says "simple total % divided by years," mark it False immediately!',
      ],
      walkthroughs: [
        {
          title: 'Future Value (Prob 5-1)',
          patternTag: 'Lump-Sum FV',
          sourceRef: 'Brigham & Houston 15e · Problem 5-1',
          scenario:
            '5-1 FUTURE VALUE: If you deposit $2,000 in a bank account that pays 6% interest annually, how much will be in your account after 5 years?',
          steps: [
            {
              label: 'Step 1: Identify Timeline Inputs',
              detail: 'PV = $2,000 deposited today (t = 0), annual interest rate I = 6% (0.06), and compounding horizon N = 5 years.',
            },
            {
              label: 'Step 2: Compound $2,000 Forward 5 Years at 6%',
              detail: 'Evaluate (1 + 0.06)^5 = 1.338226 and multiply by $2,000.',
              formulaLatex: 'FV_5 = \\$2,000(1.06)^5 = \\$2,000(1.338226) = \\$2,676.45',
              result: '$2,676.45',
            },
          ],
          finalAnswer: '$2,676.45',
          manualFormula: 'FV_5 = 2,000 × (1.06)^5 = $2,676.45',
        },
        {
          title: 'U.S. Government Bond Present Value (Sec. 5-3 SelfTest)',
          patternTag: 'Lump-Sum PV',
          sourceRef: 'Brigham & Houston 15e · Sec. 5-3 SelfTest (p. 159)',
          scenario:
            'Suppose a U.S. government bond promises to pay $2,249.73 three years from now. If the going interest rate on 3-year government bonds is 4%, how much is the bond worth today? How much is it worth today if the bond matured in 5 years rather than 3? How much is it worth today if the interest rate on the 5-year bond was 6% rather than 4%?',
          steps: [
            {
              label: 'Step 1: Discount $2,249.73 Back 3 Years at 4%',
              detail: 'Compute (1.04)^3 = 1.124864 and divide $2,249.73 by 1.124864.',
              formulaLatex: 'PV = \\frac{\\$2,249.73}{(1.04)^3} = \\$2,000.00',
              result: '$2,000.00',
            },
            {
              label: 'Step 2: Extend Maturity to 5 Years at 4%',
              detail: 'Longer time to receipt lowers PV. Compute (1.04)^5 = 1.216653.',
              formulaLatex: 'PV = \\frac{\\$2,249.73}{(1.04)^5} = \\$1,849.11',
              result: '$1,849.11',
            },
            {
              label: 'Step 3: Raise Discount Rate to 6% (5 Years)',
              detail: 'A higher opportunity cost shrinks PV further. Compute (1.06)^5 = 1.338226.',
              formulaLatex: 'PV = \\frac{\\$2,249.73}{(1.06)^5} = \\$1,681.13',
              result: '$1,681.13',
            },
          ],
          finalAnswer: '$2,000.00 (3 yrs @ 4%) · $1,849.11 (5 yrs @ 4%) · $1,681.13 (5 yrs @ 6%)',
          manualFormula: 'PV = FV_N / (1 + I)^N',
        },
        {
          title: 'Finding the Required Interest Rate (Prob 5-3)',
          patternTag: 'Solving Rate I',
          sourceRef: 'Brigham & Houston 15e · Problem 5-3',
          scenario:
            '5-3 FINDING THE REQUIRED INTEREST RATE: Your parents will retire in 19 years. They currently have $350,000 saved, and they think they will need $800,000 at retirement. What annual interest rate must they earn to reach their goal, assuming they don’t save any additional funds?',
          steps: [
            {
              label: 'Step 1: Set Up the Lump-Sum Equation',
              detail: 'With PV = $350,000, FV = $800,000, and N = 19 years (PMT = 0), divide FV by PV.',
              formulaLatex: '\\frac{\\$800,000}{\\$350,000} = (1 + I)^{19} \\implies 2.285714 = (1 + I)^{19}',
            },
            {
              label: 'Step 2: Take the 19th Root and Subtract 1',
              detail: 'Raise 2.285714 to the power (1/19 = 0.052632) and subtract 1.',
              formulaLatex: 'I = (2.285714)^{1/19} - 1 = 1.044470 - 1 = 4.45\\%',
              result: '4.45%',
            },
          ],
          finalAnswer: '4.45% per year',
          manualFormula: 'I = (FV / PV)^(1/N) − 1 = (800,000 / 350,000)^(1/19) − 1 = 4.45%',
        },
        {
          title: 'Time to Double a Lump Sum (Sec. 5-5 SelfTest)',
          patternTag: 'Solving Periods N',
          sourceRef: 'Brigham & Houston 15e · Sec. 5-5 SelfTest (p. 161)',
          scenario:
            'How long would it take $1,000 to double if it was invested in a bank that paid 6% per year? How long would it take if the rate was 10%?',
          steps: [
            {
              label: 'Step 1: Solve for N at 6% Annual Interest',
              detail: 'Set FV/PV = $2,000 / $1,000 = 2 and apply natural logarithms.',
              formulaLatex: 'N_{6\\%} = \\frac{\\ln(2)}{\\ln(1.06)} = \\frac{0.693147}{0.058269} = 11.90\\text{ years}',
              result: '11.90 yrs',
            },
            {
              label: 'Step 2: Solve for N at 10% Annual Interest',
              detail: 'A higher interest rate speeds up compounding and cuts doubling time sharply.',
              formulaLatex: 'N_{10\\%} = \\frac{\\ln(2)}{\\ln(1.10)} = \\frac{0.693147}{0.095310} = 7.27\\text{ years}',
              result: '7.27 yrs',
            },
          ],
          finalAnswer: '11.90 years (at 6%) · 7.27 years (at 10%)',
          manualFormula: 'N = ln(FV / PV) / ln(1 + I)',
        },
      ],
      commonMistake: {
        trap: 'Dividing total percentage gain by N years (100% / 5 = 20%) instead of taking the N-th root',
        whyWrong: 'Simple division ignores interest compounding on top of earlier years’ growth, badly overstating the annual growth rate.',
        howToAvoid: 'Always compute I = (FV/PV)^(1/N) - 1 using the exponential power (1/N) or solve N = ln(FV/PV)/ln(1+I).',
      },
      practice: {
        mcq: {
          id: 'tvm_c1_mcq',
          question:
            'In Brigham & Houston 15e Problem 5-11, Sawyer Corp.’s sales doubled from $2.5M (2012) to $5.0M (2017) over 5 years. Someone claims the annual growth rate was 100% / 5 = 20%. Why is this wrong?',
          options: [
            'Dividing total growth by 5 ignores compounding; the exact compound rate is (5.0/2.5)^(1/5) - 1 = 14.87%',
            'Sales growth should be divided by (N - 1) = 4 to give 25%',
            'The growth rate is actually 41.42% because it compounded semiannually',
            'Compound annual growth always exceeds simple total percentage growth divided by N',
          ],
          correctIndex: 0,
          explanation:
            'Because each year’s growth builds on the previous year’s higher sales base, compounding requires only 14.87% per year to double in 5 years ((1.148698)^5 = 2.00).',
        },
        numericals: [
          {
            id: 'tvm_c1_num',
            title: 'Problem 5-2 · Present Value',
            sourceRef: '15e Problem 5-2 (App. B Verified)',
            difficulty: 'Core',
            marks: 4,
            patternTag: 'Lump-Sum PV',
            matchedExampleIndex: 1,
            prompt:
              '5-2 PRESENT VALUE: What is the present value of a security that will pay $29,000 in 20 years if securities of equal risk pay 5% annually?',
            parts: [
              { id: 'pv20', label: 'Present value of $29,000 in 20 yrs @ 5% ($)', unit: '$', expected: 10929.80, tolerance: 1.0, decimals: 2 },
            ],
            hints: [
              'Use the lump-sum discounting formula PV = FV_N / (1 + I)^N with N = 20 and I = 0.05.',
              '(1.05)^20 = 2.653298 → divide $29,000 by 2.653298.',
            ],
            manualFormula: 'PV = 29,000 / (1.05)^20 = $10,929.80',
            solutionSteps: [
              {
                label: 'Discount $29,000 Back 20 Years at 5%',
                detail: 'Compute (1.05)^20 = 2.6532977 and divide $29,000 by that compounding factor (matches Appendix B: $10,929.80).',
                formulaLatex: 'PV = \\frac{\\$29,000}{(1.05)^{20}} = \\frac{\\$29,000}{2.653298} = \\$10,929.80',
                result: '$10,929.80',
              },
            ],
          },
          {
            id: 'tvm_c1_num_2',
            title: 'Problem 5-4 · Time for a Lump Sum to Double',
            sourceRef: '15e Problem 5-4 (App. B Verified)',
            difficulty: 'Core',
            marks: 4,
            patternTag: 'Solving Periods N',
            matchedExampleIndex: 3,
            prompt:
              '5-4 TIME FOR A LUMP SUM TO DOUBLE: If you deposit money today in an account that pays 4% annual interest, how long will it take to double your money?',
            parts: [
              { id: 'n2', label: 'Years to double at 4% annual interest (yrs)', unit: 'yrs', expected: 17.67, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'Doubling means FV / PV = 2, regardless of the starting dollar amount.',
              'Solve N = ln(2) / ln(1.04) = 0.693147 / 0.039221.',
            ],
            manualFormula: 'N = ln(2) / ln(1.04) = 17.67 yrs',
            solutionSteps: [
              {
                label: 'Solve Exact Doubling Time Using Natural Logarithms',
                detail: 'Setting FV = 2 × PV gives (1.04)^N = 2. Taking ln of both sides yields 17.67 years (matches Appendix B: 17.67 yrs; Rule of 72 gives 72 / 4 = 18 yrs as an approximation).',
                formulaLatex: 'N = \\frac{\\ln(2)}{\\ln(1.04)} = \\frac{0.693147}{0.039221} = 17.67\\text{ years}',
                result: '17.67 yrs',
              },
            ],
          },
          {
            id: 'tvm_c1_num_3',
            title: 'Problem 5-9 · Present and Future Values for Different Periods',
            sourceRef: '15e Problem 5-9',
            difficulty: 'Core',
            marks: 6,
            patternTag: 'Lump-Sum FV',
            matchedExampleIndex: 0,
            prompt:
              '5-9 PRESENT AND FUTURE VALUES FOR DIFFERENT PERIODS: Find the following values using the equations and then a financial calculator. Compounding/discounting occurs annually.\na. An initial $600 compounded for 1 year at 6%\nb. An initial $600 compounded for 2 years at 6%\nc. The present value of $600 due in 1 year at a discount rate of 6%\nd. The present value of $600 due in 2 years at a discount rate of 6%',
            parts: [
              { id: 'a', label: 'a. $600 compounded 1 yr @ 6% ($)', unit: '$', expected: 636.00, tolerance: 0.5, decimals: 2 },
              { id: 'b', label: 'b. $600 compounded 2 yrs @ 6% ($)', unit: '$', expected: 674.16, tolerance: 0.5, decimals: 2 },
              { id: 'c', label: 'c. PV of $600 due in 1 yr @ 6% ($)', unit: '$', expected: 566.04, tolerance: 0.5, decimals: 2 },
              { id: 'd', label: 'd. PV of $600 due in 2 yrs @ 6% ($)', unit: '$', expected: 534.00, tolerance: 0.5, decimals: 2 },
            ],
            hints: [
              'Parts a–b multiply by (1.06)^1 and (1.06)^2.',
              'Parts c–d divide by (1.06)^1 and (1.06)^2.',
            ],
            manualFormula: 'FV_N = 600(1.06)^N  |  PV = 600 / (1.06)^N',
            solutionSteps: [
              {
                label: 'Part a: $600 Compounded for 1 Year at 6%',
                detail: 'Multiply $600 by 1.06 (earns $36.00 interest in Year 1).',
                formulaLatex: 'FV_1 = \\$600(1.06)^1 = \\$636.00',
                result: '$636.00',
              },
              {
                label: 'Part b: $600 Compounded for 2 Years at 6%',
                detail: 'Multiply $600 by (1.06)^2 = 1.1236 (earns $36.00 in Year 1 + $38.16 in Year 2, including $2.16 interest-on-interest).',
                formulaLatex: 'FV_2 = \\$600(1.06)^2 = \\$674.16',
                result: '$674.16',
              },
              {
                label: 'Part c: PV of $600 Due in 1 Year at 6%',
                detail: 'Divide $600 by 1.06.',
                formulaLatex: 'PV = \\frac{\\$600}{(1.06)^1} = \\$566.04',
                result: '$566.04',
              },
              {
                label: 'Part d: PV of $600 Due in 2 Years at 6%',
                detail: 'Divide $600 by (1.06)^2 = 1.1236.',
                formulaLatex: 'PV = \\frac{\\$600}{(1.06)^2} = \\$534.00',
                result: '$534.00',
              },
            ],
          },
          {
            id: 'tvm_c1_num_4',
            title: 'Problem 5-10 · Present and Future Values for Different Interest Rates',
            sourceRef: '15e Problem 5-10 (App. B Verified)',
            difficulty: 'Exam Level',
            marks: 8,
            patternTag: 'Lump-Sum PV',
            matchedExampleIndex: 1,
            prompt:
              '5-10 PRESENT AND FUTURE VALUES FOR DIFFERENT INTEREST RATES: Find the following values. Compounding/discounting occurs annually.\na. An initial $200 compounded for 10 years at 4%\nb. An initial $200 compounded for 10 years at 8%\nc. The present value of $200 due in 10 years at 4%\nd. The present value of $1,870 due in 10 years at 8% and at 4%\ne. Define present value and illustrate it using a time line with data from part d. How are present values affected by interest rates?',
            parts: [
              { id: 'a', label: 'a. $200 FV, 10 yrs @ 4% ($)', unit: '$', expected: 296.05, tolerance: 0.5, decimals: 2 },
              { id: 'b', label: 'b. $200 FV, 10 yrs @ 8% ($)', unit: '$', expected: 431.78, tolerance: 0.5, decimals: 2 },
              { id: 'c', label: 'c. $200 PV, 10 yrs @ 4% ($)', unit: '$', expected: 135.11, tolerance: 0.5, decimals: 2 },
              { id: 'd8', label: 'd1. $1,870 PV, 10 yrs @ 8% ($)', unit: '$', expected: 866.17, tolerance: 1.0, decimals: 2 },
              { id: 'd4', label: 'd2. $1,870 PV, 10 yrs @ 4% ($)', unit: '$', expected: 1263.30, tolerance: 1.0, decimals: 2 },
            ],
            hints: [
              'Compound factors: (1.04)^10 = 1.480244 and (1.08)^10 = 2.158925.',
              'Notice doubling the rate from 4% to 8% drops the PV of $1,870 from $1,263.30 down to $866.17.',
            ],
            manualFormula: 'FV_10 = PV(1 + I)^10  |  PV = FV_10 / (1 + I)^10',
            solutionSteps: [
              {
                label: 'Part a: $200 Compounded 10 Years at 4%',
                detail: '(1.04)^10 = 1.480244 → $200 × 1.480244 = $296.05 (Appendix B verified).',
                formulaLatex: 'FV_{10} = \\$200(1.04)^{10} = \\$296.05',
                result: '$296.05',
              },
              {
                label: 'Part b: $200 Compounded 10 Years at 8%',
                detail: '(1.08)^10 = 2.158925 → $200 × 2.158925 = $431.78 (Appendix B verified).',
                formulaLatex: 'FV_{10} = \\$200(1.08)^{10} = \\$431.78',
                result: '$431.78',
              },
              {
                label: 'Part c: PV of $200 Due in 10 Years at 4%',
                detail: 'Divide $200 by (1.04)^10 = 1.480244 (Appendix B verified).',
                formulaLatex: 'PV = \\frac{\\$200}{(1.04)^{10}} = \\$135.11',
                result: '$135.11',
              },
              {
                label: 'Part d: PV of $1,870 Due in 10 Years at 8% and at 4%',
                detail: 'At 8%: $1,870 / (1.08)^10 = $866.17. At 4%: $1,870 / (1.04)^10 = $1,263.30 (both Appendix B verified).',
                formulaLatex: 'PV_{8\\%} = \\frac{\\$1,870}{(1.08)^{10}} = \\$866.17, \\qquad PV_{4\\%} = \\frac{\\$1,870}{(1.04)^{10}} = \\$1,263.30',
                result: '$866.17 / $1,263.30',
              },
              {
                label: 'Part e (Qualitative): Definition, Time Line & Interest Rate Effect',
                detail: 'Present value is the dollar amount today (t = 0) that would grow to equal the given future payment ($1,870 at t = 10) at the given opportunity cost. Time line: t = 0 ($866.17 @ 8% or $1,263.30 @ 4%) → t = 1..9 ($0) → t = 10 ($1,870). Higher interest rates decrease present values (and vice versa) because each dollar invested today earns interest faster, so fewer dollars are needed upfront.',
              },
            ],
          },
          {
            id: 'tvm_c1_num_5',
            title: 'Problem 5-11 · Growth Rates (Sawyer Corporation)',
            sourceRef: '15e Problem 5-11',
            difficulty: 'Exam Level',
            marks: 6,
            patternTag: 'Solving Rate I',
            matchedExampleIndex: 2,
            prompt:
              '5-11 GROWTH RATES: Sawyer Corporation’s 2017 sales were $5 million. Its 2012 sales were $2.5 million.\na. At what rate have sales been growing?\nb. Suppose someone made this statement: “Sales doubled in 5 years. This represents a growth of 100% in 5 years; so dividing 100% by 5, we find the growth rate to be 20% per year.” Is the statement correct?',
            parts: [
              { id: 'g', label: 'a. Compound annual sales growth rate (%)', unit: '%', expected: 14.87, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'Count elapsed compounding years: 2017 − 2012 = 5 years.',
              'Compute g = ($5.0M / $2.5M)^(1/5) − 1 = 2^0.20 − 1.',
            ],
            manualFormula: 'g = (5.0 / 2.5)^(1/5) − 1 = 14.87%',
            solutionSteps: [
              {
                label: 'Part a: Compound Annual Growth Rate (2012 to 2017)',
                detail: 'Over N = 2017 − 2012 = 5 years, sales grew from $2.5M to $5.0M. Solve 2.5(1 + g)^5 = 5.0 by taking the 5th root of 2.',
                formulaLatex: 'g = \\left(\\frac{5.0}{2.5}\\right)^{1/5} - 1 = (2)^{0.20} - 1 = 1.148698 - 1 = 14.87\\%',
                result: '14.87%',
              },
              {
                label: 'Part b (Qualitative): Why the 20% Statement Is Incorrect',
                detail: 'Incorrect! Dividing 100% by 5 ignores compounding (growth on top of each prior year’s higher sales base). If sales truly grew at 20% per year compounded for 5 years, 2017 sales would be $2.5M × (1.20)^5 = $6.22 million — far above $5.0 million.',
              },
            ],
          },
        ],
      },
    },
    {
      id: 'tvm-c2',
      number: '02',
      title: 'Ordinary Annuities, Annuities Due & Deferred Streams (Sec. 5-6 to 5-11)',
      subtitle: 'Valuing equal periodic payments—and why period-start (due) multiplies every ordinary formula by (1 + I).',
      intuition: [
        'An annuity is simply a finite string of equal payments spaced evenly apart (car loans, tuition deposits, lease rent, retirement withdrawals). Instead of discounting or compounding every single payment one by one, closed-form geometric series give exact factors PVIFA and FVIFA in one shot.',
        'Check payment timing on your timeline before picking up your pen: if payments land at the END of each period (t = 1, 2, …, N — the word "one year from today" or default loans), you have an Ordinary Annuity. If the first payment arrives TODAY / at the BEGINNING of each period (t = 0, 1, …, N-1 — leases, scholarships, retirement start-of-year deposits), you have an Annuity Due!',
        'Watch the placement property: PVA_ordinary sits ONE period BEFORE the first payment (so if payments start at t = 4, PVA sits at t = 3 and must be discounted back 3 more years to t = 0!). Meanwhile, FVA_ordinary sits right ON the date of the last payment.',
      ],
      formulaLatex: '\\begin{gathered} FVA_{\\text{ord}} = PMT\\left[\\frac{(1+I)^{+N} - 1}{+I}\\right] \\qquad PVA_{\\text{ord}} = PMT\\left[\\frac{(1+I)^{-N} - 1}{-I}\\right] \\\\[6pt] FVA_{\\text{due}} = FVA_{\\text{ord}}(1 + I) \\qquad PVA_{\\text{due}} = PVA_{\\text{ord}}(1 + I) \\end{gathered}',
      formulaNote: 'One formula trick: change +N → −N and +I → −I in FVA to get PVA (exact same result as FVA / (1+I)^N)!',
      symbolLegend: [
        {
          symbol: 'PMT',
          fullForm: 'Periodic Payment',
          meaning: 'Equal dollar cash flow paid or received every period across the annuity stream.',
        },
        {
          symbol: 'N & I',
          fullForm: 'Number of Payments & Periodic Rate',
          meaning: 'N is the exact count of equal PMT payments (not calendar years if payments are skipped/deferred); I is the rate per period.',
        },
        {
          symbol: 'FVA_ord & PVA_ord',
          fullForm: 'Ordinary Annuity Future & Present Value',
          meaning: 'Value at end (FVA) or start (PVA) when equal payments arrive at the END of each period (t = 1..N).',
        },
        {
          symbol: 'FVA_due & PVA_due',
          fullForm: 'Annuity Due Future & Present Value',
          meaning: 'Value when equal payments arrive at the BEGINNING of each period (t = 0..N−1) — simply multiply ordinary annuity by (1 + I).',
          formula: 'Annuity Due = Ordinary × (1 + I)',
        },
        {
          symbol: 'FVIFA / PVIFA',
          fullForm: 'Annuity Future / Present Value Interest Factor',
          meaning: 'Bracketed multiplier [(1+I)^N − 1]/I (for FV) or [1 − (1+I)^−N]/I (for PV) per $1 of PMT.',
        },
        {
          symbol: 'Bal_t',
          fullForm: 'Remaining Account Balance at Date t',
          meaning: 'Account balance after compounding prior balance by (1 + I) and subtracting period-t withdrawal PMT.',
        },
      ],
      deepExplanation: [
        'Consider Problem 5-31 ("Required Lump Sum Payment"): starting next year (t = 1), you need $5,000 annually for 4 years (t = 1, 2, 3, 4) to finish college while earning 6%. Your uncle deposits a lump sum today (t = 0). That deposit equals PVA_ord = $5,000 × [(1 - 1.06^-4)/0.06] = $17,325.53.',
        'Now watch part (b): "How much remains immediately after you withdraw the first $5,000 at t = 1?" Students mistakenly subtract $5,000 from $17,325.53 to get $12,325.53—forgetting that the account EARNED 6% interest during Year 1! First compound: $17,325.53 × 1.06 = $18,365.06, THEN subtract the $5,000 withdrawal → $13,365.06 (which equals the exact PV of the remaining 3 payments!).',
        'Similarly, when solving for a BEGINNING-of-period deposit PMT to reach an FV goal, solve Ordinary PMT = Goal / FVIFA first, then DIVIDE by (1 + I) because each earlier deposit earns one extra period of interest.',
      ],
      walkthroughs: [
        {
          title: 'Future Value: Annuity Versus Annuity Due (Prob 5-6)',
          patternTag: 'Annuity FV (Ord vs. Due)',
          sourceRef: 'Brigham & Houston 15e · Problem 5-6 (App. B Verified)',
          scenario:
            '5-6 FUTURE VALUE: ANNUITY VERSUS ANNUITY DUE: What’s the future value of a 5%, 5-year ordinary annuity that pays $800 each year? If this was an annuity due, what would its future value be?',
          steps: [
            {
              label: 'Step 1: Compute 5-Year Ordinary Annuity FV at 5%',
              detail: 'FVIFA(5%, 5) = [(1.05)^5 − 1] / 0.05 = 5.52563125.',
              formulaLatex: 'FVA_{\\text{ord}} = \\$800 \\times 5.525631 = \\$4,420.51',
              result: '$4,420.51',
            },
            {
              label: 'Step 2: Multiply by (1 + 0.05) for Annuity Due',
              detail: 'Every payment shifts one period earlier and compounds one additional year at 5%.',
              formulaLatex: 'FVA_{\\text{due}} = \\$4,420.505 \\times 1.05 = \\$4,641.53',
              result: '$4,641.53',
            },
          ],
          finalAnswer: 'Ordinary FV = $4,420.51 · Annuity Due FV = $4,641.53',
          manualFormula: 'FVA_ord = 800[(1.05^5 − 1)/0.05] = $4,420.51 → × 1.05 = $4,641.53',
        },
        {
          title: 'Present Value: Ordinary Annuity vs. Annuity Due (Sec. 5-9 SelfTest)',
          patternTag: 'Annuity PV (Ord vs. Due)',
          sourceRef: 'Brigham & Houston 15e · Sec. 5-9 SelfTest (p. 168)',
          scenario:
            'Assume that you are offered an annuity that pays $100 at the end of each year for 10 years. You could earn 8% on your money in other investments with equal risk. What is the most you should pay for the annuity? If the payments began immediately, how much would the annuity be worth?',
          steps: [
            {
              label: 'Step 1: Ordinary Annuity PV (End-of-Year Payments)',
              detail: 'Compute PVIFA(8%, 10) = [1 − (1.08)^−10] / 0.08 = 6.710081.',
              formulaLatex: 'PVA_{\\text{ord}} = \\$100\\left[\\frac{1 - (1.08)^{-10}}{0.08}\\right] = \\$671.01',
              result: '$671.01',
            },
            {
              label: 'Step 2: Annuity Due PV (Payments Begin Immediately)',
              detail: 'Each payment is discounted one fewer period, so multiply Ordinary PV by (1 + 0.08) = 1.08.',
              formulaLatex: 'PVA_{\\text{due}} = \\$671.008 \\times 1.08 = \\$724.69',
              result: '$724.69',
            },
          ],
          finalAnswer: 'Ordinary PV = $671.01 · Annuity Due PV = $724.69',
          manualFormula: 'PVA_due = PVA_ord × (1 + I) = $671.01 × 1.08 = $724.69',
        },
        {
          title: 'Annuity Drawdown PMT & Year-1 Ending Balance (Sec. 5-10 SelfTest)',
          patternTag: 'Annuity Drawdown PMT',
          sourceRef: 'Brigham & Houston 15e · Sec. 5-10 SelfTest (p. 170)',
          scenario:
            'Suppose you inherited $100,000 and invested it at 7% per year. What is the most you could withdraw at the end of each of the next 10 years and have a zero balance at Year 10? How much could you withdraw if you made withdrawals at the beginning of each year?',
          steps: [
            {
              label: 'Step 1: End-of-Year (Ordinary) Withdrawal PMT',
              detail: 'Compute PVIFA(7%, 10) = [1 − (1.07)^−10] / 0.07 = 7.023582 and divide $100,000 by it.',
              formulaLatex: 'PMT_{\\text{ord}} = \\frac{\\$100,000}{7.023582} = \\$14,237.75',
              result: '$14,237.75',
            },
            {
              label: 'Step 2: Beginning-of-Year (Annuity Due) Withdrawal PMT',
              detail: 'Each withdrawal happens one year sooner (losing a year of interest), so divide Ordinary PMT by (1 + 0.07) = 1.07.',
              formulaLatex: 'PMT_{\\text{due}} = \\frac{\\$14,237.75}{1.07} = \\$13,306.31',
              result: '$13,306.31',
            },
            {
              label: 'Step 3: Remaining Balance Check After Year-1 Ordinary Withdrawal',
              detail: 'Compound $100,000 by 1.07 BEFORE subtracting the $14,237.75 withdrawal: $107,000 − $14,237.75 = $92,762.25 (equals the exact PV of the remaining 9 payments at 7%!).',
              formulaLatex: '\\text{Bal}_1 = \\$100,000(1.07) - \\$14,237.75 = \\$92,762.25',
              result: '$92,762.25',
            },
          ],
          finalAnswer: '$14,237.75 (end of year) · $13,306.31 (beginning of year)',
          manualFormula: 'PMT_ord = PV / PVIFA(I, N)  |  Bal_1 = PV(1 + I) − PMT',
        },
        {
          title: 'Time to Reach a Financial Goal With Existing PV (Prob 5-5)',
          patternTag: 'Solving Annuity N & PMT',
          sourceRef: 'Brigham & Houston 15e · Problem 5-5',
          scenario:
            '5-5 TIME TO REACH A FINANCIAL GOAL: You have $33,556.25 in a brokerage account, and you plan to deposit an additional $5,000 at the end of every future year until your account totals $220,000. You expect to earn 12% annually on the account. How many years will it take to reach your goal?',
          steps: [
            {
              label: 'Step 1: Set Up the TVM Log Formula (PV, PMT, FV Known)',
              detail: 'With r = 0.12, PV = $33,556.25, PMT = $5,000, and FV = $220,000 (all same sign for deposit/initial balance), use (1 + r)^N = (FV·r + PMT) / (PV·r + PMT).',
              formulaLatex: '(1.12)^N = \\frac{220,000(0.12) + 5,000}{33,556.25(0.12) + 5,000} = \\frac{31,400}{9,026.75} = 3.478550',
            },
            {
              label: 'Step 2: Take Natural Logs to Solve N',
              detail: 'Divide ln(3.478550) = 1.246615 by ln(1.12) = 0.113329.',
              formulaLatex: 'N = \\frac{\\ln(3.478550)}{\\ln(1.12)} = 11.00\\text{ years}',
              result: '11.00 yrs',
            },
          ],
          finalAnswer: '11.00 years',
          manualFormula: 'N = ln[(FV·r + PMT) / (PV·r + PMT)] / ln(1 + r)',
        },
      ],
      commonMistake: {
        trap: 'Subtracting a Year-1 withdrawal directly from PV_0 without first adding Year-1 interest',
        whyWrong: 'Money sitting in the bank between t = 0 and t = 1 earns I% interest before the t = 1 withdrawal happens.',
        howToAvoid: 'Always multiply prior balance by (1 + I) FIRST, then subtract the withdrawal (Bal_1 = PV_0(1 + I) - PMT)!',
      },
      practice: {
        mcq: {
          id: 'tvm_c2_mcq',
          question:
            'Your uncle deposits $17,325.53 today (t = 0) at 6% so you can withdraw $5,000 at t = 1, 2, 3, 4 (15e Problem 5-31). Immediately AFTER your first $5,000 withdrawal at t = 1, what is left in the bank?',
          options: [
            '$13,365.06 (compound $17,325.53 by 1.06 first, then subtract $5,000)',
            '$12,325.53 ($17,325.53 minus $5,000)',
            '$14,165.06',
            '$10,000.00',
          ],
          correctIndex: 0,
          explanation:
            '$17,325.53 × 1.06 = $18,365.06 earned by Year 1; subtracting $5,000 leaves $13,365.06 (which equals $5,000 × PVIFA(6%, 3) for the remaining 3 withdrawals!).',
        },
        numericals: [
          {
            id: 'tvm_c2_num',
            title: 'Problem 5-14 · Future Value of an Annuity',
            sourceRef: '15e Problem 5-14 (App. B Verified)',
            difficulty: 'Core',
            marks: 8,
            patternTag: 'Annuity FV (Ord vs. Due)',
            matchedExampleIndex: 0,
            prompt:
              '5-14 FUTURE VALUE OF AN ANNUITY: Find the future values of these ordinary annuities. Compounding occurs once a year.\na. $500 per year for 8 years at 14%\nb. $250 per year for 4 years at 7%\nc. $700 per year for 4 years at 0%\nd. Rework parts a, b, and c assuming they are annuities due.',
            parts: [
              { id: 'a', label: 'a. $500/yr, 8 yrs @ 14% (Ordinary) ($)', unit: '$', expected: 6616.38, tolerance: 1.0, decimals: 2 },
              { id: 'b', label: 'b. $250/yr, 4 yrs @ 7% (Ordinary) ($)', unit: '$', expected: 1109.99, tolerance: 0.5, decimals: 2 },
              { id: 'c', label: 'c. $700/yr, 4 yrs @ 0% (Ordinary) ($)', unit: '$', expected: 2800.00, tolerance: 0.5, decimals: 2 },
              { id: 'd1', label: 'd(1). $500/yr, 8 yrs @ 14% (Due) ($)', unit: '$', expected: 7542.67, tolerance: 1.0, decimals: 2 },
              { id: 'd2', label: 'd(2). $250/yr, 4 yrs @ 7% (Due) ($)', unit: '$', expected: 1187.68, tolerance: 0.5, decimals: 2 },
              { id: 'd3', label: 'd(3). $700/yr, 4 yrs @ 0% (Due) ($)', unit: '$', expected: 2800.00, tolerance: 0.5, decimals: 2 },
            ],
            hints: [
              'Ordinary FV = PMT × [(1 + I)^N − 1] / I. At I = 0%, simply multiply PMT × N.',
              'For part d (Annuity Due), multiply each ordinary FV by (1 + I).',
            ],
            manualFormula: 'FVA_ord = PMT[(1+I)^N − 1]/I  |  FVA_due = FVA_ord(1 + I)',
            solutionSteps: [
              {
                label: 'Part a: $500/yr for 8 Years at 14% (Ordinary)',
                detail: 'FVIFA(14%, 8) = [(1.14)^8 − 1] / 0.14 = 13.232760 (Appendix B verified).',
                formulaLatex: 'FVA_{\\text{ord}} = \\$500(13.232760) = \\$6,616.38',
                result: '$6,616.38',
              },
              {
                label: 'Part b: $250/yr for 4 Years at 7% (Ordinary)',
                detail: 'FVIFA(7%, 4) = [(1.07)^4 − 1] / 0.07 = 4.439943 (Appendix B verified).',
                formulaLatex: 'FVA_{\\text{ord}} = \\$250(4.439943) = \\$1,109.99',
                result: '$1,109.99',
              },
              {
                label: 'Part c: $700/yr for 4 Years at 0% (Ordinary)',
                detail: 'With zero interest, no compounding occurs: simply sum the four payments ($700 × 4).',
                formulaLatex: 'FVA_{\\text{ord}} = \\$700 \\times 4 = \\$2,800.00',
                result: '$2,800.00',
              },
              {
                label: 'Part d: Rework as Annuities Due (Multiply by 1 + I)',
                detail: 'd(1): $6,616.3802 × 1.14 = $7,542.67. d(2): $1,109.9858 × 1.07 = $1,187.68. d(3): $2,800 × 1.00 = $2,800.00 (all match Appendix B).',
                formulaLatex: 'd(1)=\\$7,542.67, \\quad d(2)=\\$1,187.68, \\quad d(3)=\\$2,800.00',
                result: '$7,542.67 / $1,187.68 / $2,800.00',
              },
            ],
          },
          {
            id: 'tvm_c2_num_2',
            title: 'Problem 5-15 · Present Value of an Annuity',
            sourceRef: '15e Problem 5-15',
            difficulty: 'Core',
            marks: 8,
            patternTag: 'Annuity PV (Ord vs. Due)',
            matchedExampleIndex: 1,
            prompt:
              '5-15 PRESENT VALUE OF AN ANNUITY: Find the present values of these ordinary annuities. Discounting occurs once a year.\na. $600 per year for 12 years at 8%\nb. $300 per year for 6 years at 4%\nc. $500 per year for 6 years at 0%\nd. Rework parts a, b, and c assuming they are annuities due.',
            parts: [
              { id: 'a', label: 'a. $600/yr, 12 yrs @ 8% (Ordinary) ($)', unit: '$', expected: 4521.65, tolerance: 1.0, decimals: 2 },
              { id: 'b', label: 'b. $300/yr, 6 yrs @ 4% (Ordinary) ($)', unit: '$', expected: 1572.64, tolerance: 0.5, decimals: 2 },
              { id: 'c', label: 'c. $500/yr, 6 yrs @ 0% (Ordinary) ($)', unit: '$', expected: 3000.00, tolerance: 0.5, decimals: 2 },
              { id: 'd1', label: 'd(1). $600/yr, 12 yrs @ 8% (Due) ($)', unit: '$', expected: 4883.38, tolerance: 1.0, decimals: 2 },
              { id: 'd2', label: 'd(2). $300/yr, 6 yrs @ 4% (Due) ($)', unit: '$', expected: 1635.55, tolerance: 0.5, decimals: 2 },
              { id: 'd3', label: 'd(3). $500/yr, 6 yrs @ 0% (Due) ($)', unit: '$', expected: 3000.00, tolerance: 0.5, decimals: 2 },
            ],
            hints: [
              'Ordinary PV = PMT × [1 − (1 + I)^−N] / I. At I = 0%, PV = PMT × N.',
              'For part d (Annuity Due), multiply each ordinary PV by (1 + I).',
            ],
            manualFormula: 'PVA_ord = PMT[1 − (1+I)^−N]/I  |  PVA_due = PVA_ord(1 + I)',
            solutionSteps: [
              {
                label: 'Part a: $600/yr for 12 Years at 8% (Ordinary)',
                detail: 'PVIFA(8%, 12) = [1 − (1.08)^−12] / 0.08 = 7.536078.',
                formulaLatex: 'PVA_{\\text{ord}} = \\$600(7.536078) = \\$4,521.65',
                result: '$4,521.65',
              },
              {
                label: 'Part b: $300/yr for 6 Years at 4% (Ordinary)',
                detail: 'PVIFA(4%, 6) = [1 − (1.04)^−6] / 0.04 = 5.242137.',
                formulaLatex: 'PVA_{\\text{ord}} = \\$300(5.242137) = \\$1,572.64',
                result: '$1,572.64',
              },
              {
                label: 'Part c: $500/yr for 6 Years at 0% (Ordinary)',
                detail: 'With zero discount rate, PV equals the undiscounted sum: $500 × 6 = $3,000.00.',
                formulaLatex: 'PVA_{\\text{ord}} = \\$500 \\times 6 = \\$3,000.00',
                result: '$3,000.00',
              },
              {
                label: 'Part d: Rework as Annuities Due (Multiply by 1 + I)',
                detail: 'd(1): $4,521.65 × 1.08 = $4,883.38. d(2): $1,572.64 × 1.04 = $1,635.55. d(3): $3,000.00 × 1.00 = $3,000.00.',
                formulaLatex: 'd(1)=\\$4,883.38, \\quad d(2)=\\$1,635.55, \\quad d(3)=\\$3,000.00',
                result: '$4,883.38 / $1,635.55 / $3,000.00',
              },
            ],
          },
          {
            id: 'tvm_c2_num_3',
            title: 'Problem 5-19 · Retirement Accumulation & Drawdown',
            sourceRef: '15e Problem 5-19',
            difficulty: 'Exam Level',
            marks: 8,
            patternTag: 'Annuity Drawdown PMT',
            matchedExampleIndex: 2,
            prompt:
              '5-19 FUTURE VALUE OF AN ANNUITY: Your client is 26 years old. She wants to begin saving for retirement, with the first payment to come one year from now. She can save $8,000 per year, and you advise her to invest it in the stock market, which you expect to provide an average return of 10% in the future.\na. If she follows your advice, how much money will she have at 65?\nb. How much will she have at 70?\nc. She expects to live for 20 years if she retires at 65 and for 15 years if she retires at 70. If her investments continue to earn the same rate, how much will she be able to withdraw at the end of each year after retirement at each retirement age?',
            parts: [
              { id: 'fv65', label: 'a. Balance at age 65 (N = 39 yrs) ($)', unit: '$', expected: 3211582.22, tolerance: 250, decimals: 2 },
              { id: 'fv70', label: 'b. Balance at age 70 (N = 44 yrs) ($)', unit: '$', expected: 5221126.09, tolerance: 350, decimals: 2 },
              { id: 'pmt65', label: 'c1. Annual 20-yr withdrawal retiring at 65 ($)', unit: '$', expected: 377231.24, tolerance: 100, decimals: 2 },
              { id: 'pmt70', label: 'c2. Annual 15-yr withdrawal retiring at 70 ($)', unit: '$', expected: 686441.17, tolerance: 150, decimals: 2 },
            ],
            hints: [
              'Accumulation periods: 65 − 26 = 39 yrs and 70 − 26 = 44 yrs (ordinary annuities since first payment is 1 yr from now).',
              'Drawdown PMT = Retirement Balance / PVIFA(10%, N_retire) for N_retire = 20 and 15.',
            ],
            manualFormula: 'FVA = 8,000[(1.10^N − 1)/0.10]  |  PMT = FVA / PVIFA(10%, N_retire)',
            solutionSteps: [
              {
                label: 'Part a: Retirement Balance at Age 65 (N = 39 Years)',
                detail: 'From age 26 to 65 gives 39 end-of-year deposits. FVIFA(10%, 39) = [(1.10)^39 − 1] / 0.10 = 401.447778.',
                formulaLatex: 'FV_{39} = \\$8,000(401.447778) = \\$3,211,582.22',
                result: '$3,211,582.22',
              },
              {
                label: 'Part b: Retirement Balance at Age 70 (N = 44 Years)',
                detail: 'Five extra years of deposits and compounding lift FVIFA(10%, 44) = 652.640761.',
                formulaLatex: 'FV_{44} = \\$8,000(652.640761) = \\$5,221,126.09',
                result: '$5,221,126.09',
              },
              {
                label: 'Part c: Annual End-of-Year Withdrawals at Each Retirement Age',
                detail: 'Retiring at 65 (20 yrs): PVIFA(10%, 20) = 8.513564 → $3,211,582.22 / 8.513564 = $377,231.24. Retiring at 70 (15 yrs): PVIFA(10%, 15) = 7.606080 → $5,221,126.09 / 7.606080 = $686,441.17.',
                formulaLatex: 'PMT_{65} = \\frac{\\$3,211,582.22}{8.513564} = \\$377,231.24, \\qquad PMT_{70} = \\frac{\\$5,221,126.09}{7.606080} = \\$686,441.17',
                result: '$377,231.24 / $686,441.17',
              },
            ],
          },
          {
            id: 'tvm_c2_num_4',
            title: 'Problem 5-31 · Required Lump Sum Payment & Remaining Balance',
            sourceRef: '15e Problem 5-31',
            difficulty: 'Challenge',
            marks: 6,
            patternTag: 'Annuity Drawdown PMT',
            matchedExampleIndex: 2,
            prompt:
              '5-31 REQUIRED LUMP SUM PAYMENT: Starting next year, you will need $5,000 annually for 4 years to complete your education. (One year from today you will withdraw the first $5,000.) Your uncle deposits an amount today in a bank paying 6% annual interest, which will provide the needed $5,000 payments.\na. How large must the deposit be?\nb. How much will be in the account immediately after you make the first withdrawal?',
            parts: [
              { id: 'pvdep', label: 'a. Required deposit today ($)', unit: '$', expected: 17325.53, tolerance: 1.0, decimals: 2 },
              { id: 'bal1', label: 'b. Balance immediately after first withdrawal ($)', unit: '$', expected: 13365.06, tolerance: 1.0, decimals: 2 },
            ],
            hints: [
              'Part a: Ordinary 4-year annuity PV at 6% using PVIFA(6%, 4) = 3.465106.',
              'Part b: Compound PV_0 by 1.06 FIRST to include Year-1 interest, then subtract $5,000 (cross-check: PV of remaining 3 withdrawals).',
            ],
            manualFormula: 'PV_0 = 5,000 × PVIFA(6%, 4)  |  Bal_1 = PV_0(1.06) − 5,000',
            solutionSteps: [
              {
                label: 'Part a: Required Lump-Sum Deposit Today (t = 0)',
                detail: 'Compute PVIFA(6%, 4) = [1 − (1.06)^−4] / 0.06 = 3.465106 and multiply by $5,000.',
                formulaLatex: 'PV_0 = \\$5,000(3.465106) = \\$17,325.53',
                result: '$17,325.53',
              },
              {
                label: 'Part b: Account Balance Immediately After First Withdrawal (t = 1)',
                detail: 'The deposit earns 6% interest during Year 1 ($17,325.53 × 1.06 = $18,365.06) before the $5,000 withdrawal. Subtracting $5,000 leaves $13,365.06 (identical to $5,000 × PVIFA(6%, 3) for the remaining 3 withdrawals!).',
                formulaLatex: '\\text{Bal}_1 = \\$17,325.53(1.06) - \\$5,000 = \\$18,365.06 - \\$5,000 = \\$13,365.06',
                result: '$13,365.06',
              },
            ],
          },
          {
            id: 'tvm_c2_num_5',
            title: 'Problem 5-30 · Reaching a Financial Goal (Twin Millionaires)',
            sourceRef: '15e Problem 5-30 (App. B Verified)',
            difficulty: 'Challenge',
            marks: 9,
            patternTag: 'Solving Annuity N & PMT',
            matchedExampleIndex: 3,
            prompt:
              '5-30 REACHING A FINANCIAL GOAL: Allison and Leslie, who are twins, just received $10,000 each for their 25th birthday. They both have aspirations to become millionaires. Each plans to make a $5,000 annual contribution to her “early retirement fund” on her birthday, beginning a year from today. Allison opened an account with the Safety First Bond Fund, a mutual fund that invests in high-quality bonds whose investors have earned 8% per year in the past. Leslie invested in the New Issue Bio-Tech Fund, which invests in small, newly issued bio-tech stocks and whose investors have earned an average of 13% per year in the fund’s relatively short history.\na. If the two women’s funds earn the same returns in the future as in the past, how old will each be when she becomes a millionaire?\nb. How large would Allison’s annual contributions have to be for her to become a millionaire at the same age as Leslie, assuming their expected returns are realized?\nc. Is it rational or irrational for Allison to invest in the bond fund rather than in stocks?',
            parts: [
              { id: 'ageA', label: 'a1. Allison’s age at $1,000,000 (yrs)', unit: 'yrs', expected: 59.89, tolerance: 0.05, decimals: 2 },
              { id: 'ageL', label: 'a2. Leslie’s age at $1,000,000 (yrs)', unit: 'yrs', expected: 50.08, tolerance: 0.05, decimals: 2 },
              { id: 'pmtA', label: 'b. Allison’s required annual contribution ($)', unit: '$', expected: 12649.64, tolerance: 15, decimals: 2 },
            ],
            hints: [
              'Use N = ln[(FV·r + PMT) / (PV·r + PMT)] / ln(1 + r), then add starting age 25.',
              'Part b: Set N = 25.075966 yrs at 8%: subtract $10,000(1.08)^N = $68,886.31 from $1,000,000, then divide by FVIFA(8%, N) = 73.607891.',
            ],
            manualFormula: 'N = ln[(FV·r + PMT)/(PV·r + PMT)]/ln(1+r)  |  PMT = (FV − PV(1+r)^N)/FVIFA(r,N)',
            solutionSteps: [
              {
                label: 'Part a1: Allison’s Age at $1,000,000 (8% Return)',
                detail: '(1.08)^N = (1,000,000×0.08 + 5,000) / (10,000×0.08 + 5,000) = 85,000 / 5,800 = 14.655172. Taking logs gives N = 34.8851 yrs → Age = 25 + 34.89 = 59.89 yrs (Appendix B verified).',
                formulaLatex: 'N_A = \\frac{\\ln(85,000 / 5,800)}{\\ln(1.08)} = 34.89\\text{ yrs} \\implies \\text{Age} = 59.89',
                result: '59.89 yrs',
              },
              {
                label: 'Part a2: Leslie’s Age at $1,000,000 (13% Return)',
                detail: '(1.13)^N = (1,000,000×0.13 + 5,000) / (10,000×0.13 + 5,000) = 135,000 / 6,300 = 21.428571. Taking logs gives N = 25.0760 yrs → Age = 25 + 25.08 = 50.08 yrs (Appendix B verified).',
                formulaLatex: 'N_L = \\frac{\\ln(135,000 / 6,300)}{\\ln(1.13)} = 25.08\\text{ yrs} \\implies \\text{Age} = 50.08',
                result: '50.08 yrs',
              },
              {
                label: 'Part b: Allison’s Annual Contribution to Tie Leslie (N = 25.0760 Yrs @ 8%)',
                detail: 'Allison’s initial $10,000 compounds to $10,000(1.08)^25.075966 = $68,886.31, leaving a $931,113.69 shortfall. Divide by FVIFA(8%, 25.075966) = [(1.08)^25.075966 − 1] / 0.08 = 73.607891 (Appendix B verified).',
                formulaLatex: 'PMT_A = \\frac{\\$1,000,000 - \\$68,886.31}{73.607891} = \\$12,649.64',
                result: '$12,649.64',
              },
              {
                label: 'Part c (Qualitative): Rationality of Choosing Bonds vs. Bio-Tech Stocks',
                detail: 'It is completely rational if Allison is more risk-averse! Leslie’s higher expected return (13% vs. 8%) comes with much greater volatility and risk of losing principal, especially in a fund of newly issued bio-tech stocks with a short track record.',
              },
            ],
          },
        ],
      },
    },
    {
      id: 'tvm-c3',
      number: '03',
      title: 'Perpetuities & Uneven Cash Flow Streams (Sec. 5-11 to 5-14)',
      subtitle: 'Pricing infinite consols cleanly with PMT / I and discounting mixed streams term-by-term.',
      intuition: [
        'A perpetuity (like UK Treasury consols or perpetual preferred shares in Ch 9) promises the exact same dollar PMT every period forever. Even though the sum of infinite dollars is infinity, present value converges to a crisp number because distant cash flows shrink toward zero: PV = PMT / I.',
        'Watch the inverse relationship: if interest rates double from 5% to 10%, the denominator doubles and the perpetuity’s Present Value gets cut exactly in HALF! Conversely, halving interest rates doubles the perpetuity’s value.',
        'Most real corporate investments aren’t flat annuities—they pay uneven cash flows CF_1, CF_2, …, CF_N (and sometimes $0 in middle years!). Always track each year’s exact exponent (1 + I)^t, and notice the Future Value shortcut: discount everything to PV at t = 0 first, then multiply that single PV by (1 + I)^N!',
      ],
      formulaLatex: 'PV_{\\text{Perp}} = \\frac{PMT}{I} \\qquad PV_{\\text{Uneven}} = \\sum_{t=1}^N \\frac{CF_t}{(1 + I)^t} \\qquad FV_{\\text{Uneven}} = PV_{\\text{Uneven}}(1 + I)^N',
      formulaNote: 'Brigham & Houston 15e Eq. 5.6, 5.7 & 5.8 (Appendix C)',
      symbolLegend: [
        {
          symbol: 'PV_Perp',
          fullForm: 'Present Value of a Perpetuity',
          meaning: 'Today’s value of an infinite series of equal payments starting one period later (at t = 1).',
          formula: 'PV_Perp = PMT / I',
        },
        {
          symbol: 'PMT & I',
          fullForm: 'Perpetual Payment & Discount Rate',
          meaning: 'Constant dollar cash flow paid forever (PMT) divided by the required periodic interest rate (I).',
        },
        {
          symbol: 'CF_t',
          fullForm: 'Cash Flow at Period t',
          meaning: 'Uneven dollar cash flow arriving at the end of specific year t (varies from year to year).',
        },
        {
          symbol: 'PV_Uneven',
          fullForm: 'Present Value of an Uneven Stream',
          meaning: 'Sum of each individual CF_t discounted separately by (1 + I)^t back to t = 0.',
        },
        {
          symbol: 'FV_Uneven',
          fullForm: 'Future Value of an Uneven Stream',
          meaning: 'Year-N accumulated value, computed in one step by compounding PV_Uneven forward N years: PV_Uneven × (1 + I)^N.',
        },
      ],
      deepExplanation: [
        'Examine 15e Question 5-5 carefully: "To find the PV of an uneven series, you must discount every flow separately—annuity shortcuts can never help." FALSE! Suppose Years 1–3 each pay $150, followed by $250, $300, $500 (like Problem 5-7!). You can group Years 1–3 as a 3-year ordinary annuity ($150 × PVIFA(11%, 3) = $366.56), OR simply sum all 6 discounted terms.',
        'If a perpetuity begins at a later date (e.g., first payment at t = 4), remember that PMT / I places the lump value at t = 3 (one period BEFORE the first payment). Discount that value back by (1 + I)^3 to bring it to t = 0!',
      ],
      walkthroughs: [
        {
          title: 'Present Value of a Perpetuity (Sec. 5-11 SelfTest)',
          patternTag: 'Perpetuity PV',
          sourceRef: 'Brigham & Houston 15e · Sec. 5-11 SelfTest (p. 171)',
          scenario:
            'What’s the present value of a perpetuity that pays $1,000 per year beginning 1 year from now, if the appropriate interest rate is 5%? What would the value be if payments on the annuity began immediately?',
          steps: [
            {
              label: 'Step 1: Ordinary Perpetuity PV (First Payment at t = 1)',
              detail: 'Divide constant payment PMT = $1,000 by interest rate I = 0.05.',
              formulaLatex: 'PV_{\\text{ord}} = \\frac{\\$1,000}{0.05} = \\$20,000',
              result: '$20,000',
            },
            {
              label: 'Step 2: Perpetuity Due PV (First Payment Today at t = 0)',
              detail: 'Add the immediate $1,000 payment at t = 0 to the PV of all future payments starting at t = 1.',
              formulaLatex: 'PV_{\\text{due}} = \\$1,000 + \\frac{\\$1,000}{0.05} = \\$21,000',
              result: '$21,000',
            },
          ],
          finalAnswer: '$20,000 (starts in 1 yr) · $21,000 (starts immediately)',
          manualFormula: 'PV_Perp = PMT / I',
        },
        {
          title: 'PV of an Uneven Stream With a Zero Year (Sec. 5-12 SelfTest)',
          patternTag: 'Uneven Stream PV',
          sourceRef: 'Brigham & Houston 15e · Sec. 5-12 SelfTest (p. 173)',
          scenario:
            'What’s the present value of the following uneven cash flow stream: $0 at Time 0, $100 in Year 1 (or at Time 1), $200 in Year 2, $0 in Year 3, and $400 in Year 4 if the interest rate is 8%?',
          steps: [
            {
              label: 'Step 1: Discount Each Cash Flow by Its Exact Period Index t',
              detail: 'Keep the Year-3 $0 placeholder so Year 4 is still discounted by (1.08)^4, NOT (1.08)^3! CF1: 100/1.08 = $92.59; CF2: 200/1.08^2 = $171.47; CF3: 0/1.08^3 = $0.00; CF4: 400/1.08^4 = $294.01.',
              formulaLatex: 'PV = \\frac{100}{1.08^1} + \\frac{200}{1.08^2} + \\frac{0}{1.08^3} + \\frac{400}{1.08^4}',
            },
            {
              label: 'Step 2: Sum Individual Present Values',
              detail: 'Add the discounted terms together.',
              formulaLatex: 'PV = \\$92.59 + \\$171.47 + \\$0.00 + \\$294.01 = \\$558.07',
              result: '$558.07',
            },
          ],
          finalAnswer: '$558.07',
          manualFormula: 'PV = Σ CF_t / (1 + I)^t',
        },
        {
          title: 'FV of an Uneven Cash Flow Stream (Sec. 5-13 / p. 174 SelfTest)',
          patternTag: 'Uneven Stream FV',
          sourceRef: 'Brigham & Houston 15e · SelfTest (p. 174)',
          scenario:
            'What is the future value of this cash flow stream: $100 at the end of 1 year, $150 due after 2 years, and $300 due after 3 years, if the appropriate interest rate is 15%?',
          steps: [
            {
              label: 'Step 1: Compound Each Cash Flow Forward to End of Year 3',
              detail: 'CF1 compounds (3 − 1) = 2 years: $100(1.15)^2 = $132.25. CF2 compounds (3 − 2) = 1 year: $150(1.15)^1 = $172.50. CF3 sits at Year 3 (0 compounding years): $300.00.',
              formulaLatex: 'FV_3 = \\$100(1.15)^2 + \\$150(1.15)^1 + \\$300(1.15)^0',
            },
            {
              label: 'Step 2: Sum Compounded Values',
              detail: 'Add all Year-3 values together.',
              formulaLatex: 'FV_3 = \\$132.25 + \\$172.50 + \\$300.00 = \\$604.75',
              result: '$604.75',
            },
          ],
          finalAnswer: '$604.75 at end of Year 3',
          manualFormula: 'FV_N = Σ CF_t(1 + I)^(N − t) = PV_Uneven(1 + I)^N',
        },
        {
          title: 'Comparing Two Cash Flow Streams by PV (Sec. 5-12 Fig. 5.3 Example)',
          patternTag: 'Comparing Streams (PV)',
          sourceRef: 'Brigham & Houston 15e · Sec. 5-12 & Figure 5.3 (pp. 171–172)',
          scenario:
            'Compare the present values of two 5-year cash flow streams at a 12% discount rate: Stream 1 (an annuity plus an additional final lump sum payment of $1,000) and Stream 2 (irregular cash flows).',
          givenTable: {
            headers: ['Stream', 'Yr 0', 'Yr 1', 'Yr 2', 'Yr 3', 'Yr 4', 'Yr 5'],
            rows: [
              ['Stream 1', '$0', '$100', '$100', '$100', '$100', '$1,100'],
              ['Stream 2', '$0', '$100', '$300', '$300', '$300', '$500'],
            ],
          },
          steps: [
            {
              label: 'Step 1: Value Stream 1 (5-Yr Ordinary Annuity + Final Lump Sum)',
              detail: 'Group the $100 payments (Years 1–5) as an ordinary annuity plus $1,000 lump sum at Year 5: $100 × PVIFA(12%, 5) + $1,000/(1.12)^5 = $360.48 + $567.43 = $927.90 (or discount term-by-term: $89.29 + $79.72 + $71.18 + $63.55 + $624.17).',
              formulaLatex: 'PV_{\\text{Stream 1}} = \\$100(3.604776) + \\frac{\\$1,000}{(1.12)^5} = \\$927.90',
              result: '$927.90',
            },
            {
              label: 'Step 2: Value Stream 2 (Term-by-Term Discounting)',
              detail: 'Discount each irregular flow at 12%: $100/1.12 = $89.29; $300/1.12^2 = $239.16; $300/1.12^3 = $213.53; $300/1.12^4 = $190.66; $500/1.12^5 = $283.71.',
              formulaLatex: 'PV_{\\text{Stream 2}} = 89.29 + 239.16 + 213.53 + 190.66 + 283.71 = \\$1,016.35',
              result: '$1,016.35',
            },
          ],
          finalAnswer: 'Stream 1 PV = $927.90 · Stream 2 PV = $1,016.35 (Stream 2 is worth more)',
          manualFormula: 'PV = Σ CF_t / (1 + I)^t  (compare streams at t = 0)',
        },
      ],
      commonMistake: {
        trap: 'Skipping a $0 cash-flow year in the denominator exponents when discounting an uneven stream',
        whyWrong: 'Treating a Year-4 payment as 1/(1+I)^3 just because Year 3 paid $0 shifts the entire timeline earlier and inflates PV.',
        howToAvoid: 'Write explicit time indices (t=1, 2, 3, 4...) above every cash flow before writing denominators!',
      },
      practice: {
        mcq: {
          id: 'tvm_c3_mcq',
          question:
            'In 15e Problem 5-18, Stream A pays [150, 450, 450, 450, 250] and Stream B pays [250, 450, 450, 450, 150] over Years 1–5 (both sum to $1,750 undiscounted). At any positive interest rate I > 0, why is Stream B worth more today?',
          options: [
            'Because Stream B delivers $100 more cash in Year 1 instead of Year 5, losing less to discounting',
            'Because Stream B has a higher Future Value at 0% interest',
            'Because Stream A is an annuity due',
            'Because the 5th cash flow in Stream B isn’t discounted',
          ],
          correctIndex: 0,
          explanation:
            'Receiving $100 at t = 1 instead of t = 5 earns 4 extra years of compounding (or avoids 4 extra years of discounting), giving Stream B $1,522.73 vs. $1,505.84 at 5%.',
        },
        numericals: [
          {
            id: 'tvm_c3_num',
            title: 'Problem 5-16 · Present Value of a Perpetuity',
            sourceRef: '15e Problem 5-16 (App. B Verified)',
            difficulty: 'Core',
            marks: 4,
            patternTag: 'Perpetuity PV',
            matchedExampleIndex: 0,
            prompt:
              '5-16 PRESENT VALUE OF A PERPETUITY: What is the present value of a $600 perpetuity if the interest rate is 5%? If interest rates doubled to 10%, what would its present value be?',
            parts: [
              { id: 'perp5', label: 'PV of $600 perpetuity at 5% ($)', unit: '$', expected: 12000, tolerance: 5, decimals: 0 },
              { id: 'perp10', label: 'PV of $600 perpetuity at 10% ($)', unit: '$', expected: 6000, tolerance: 5, decimals: 0 },
            ],
            hints: [
              'Apply PV_Perp = PMT / I with PMT = $600.',
              'Doubling the discount rate cuts a perpetuity’s PV exactly in half.',
            ],
            manualFormula: 'PV_Perp = PMT / I',
            solutionSteps: [
              {
                label: 'Perpetuity PV at 5%',
                detail: 'Divide $600 by 0.05 (Appendix B verified).',
                formulaLatex: 'PV_{5\\%} = \\frac{\\$600}{0.05} = \\$12,000',
                result: '$12,000',
              },
              {
                label: 'Perpetuity PV at 10%',
                detail: 'Doubling the rate from 5% to 10% doubles the denominator and halves PV (Appendix B verified).',
                formulaLatex: 'PV_{10\\%} = \\frac{\\$600}{0.10} = \\$6,000',
                result: '$6,000',
              },
            ],
          },
          {
            id: 'tvm_c3_num_2',
            title: 'Problem 5-7 · Present and Future Values of a Cash Flow Stream',
            sourceRef: '15e Problem 5-7',
            difficulty: 'Core',
            marks: 6,
            patternTag: 'Uneven Stream FV',
            matchedExampleIndex: 2,
            prompt:
              '5-7 PRESENT AND FUTURE VALUES OF A CASH FLOW STREAM: An investment will pay $150 at the end of each of the next 3 years, $250 at the end of Year 4, $300 at the end of Year 5, and $500 at the end of Year 6. If other investments of equal risk earn 11% annually, what is its present value? Its future value?',
            parts: [
              { id: 'pv57', label: 'Present value of the stream at 11% ($)', unit: '$', expected: 976.60, tolerance: 1.0, decimals: 2 },
              { id: 'fv57', label: 'Future value of the stream at Year 6 ($)', unit: '$', expected: 1826.64, tolerance: 1.5, decimals: 2 },
            ],
            hints: [
              'Discount each cash flow separately at 11% (Years 1–6) and sum.',
              'Shortcut for FV: multiply the total PV ($976.5958) by (1.11)^6 = 1.870415.',
            ],
            manualFormula: 'PV = Σ CF_t / (1.11)^t  |  FV_6 = PV × (1.11)^6',
            solutionSteps: [
              {
                label: 'Present Value of the 6-Year Uneven Stream at 11%',
                detail: 'Discount each flow: 150/1.11 = $135.14; 150/1.11^2 = $121.74; 150/1.11^3 = $109.68; 250/1.11^4 = $164.68; 300/1.11^5 = $178.04; 500/1.11^6 = $267.32. Sum = $976.60.',
                formulaLatex: 'PV = \\frac{150}{1.11} + \\frac{150}{1.11^2} + \\frac{150}{1.11^3} + \\frac{250}{1.11^4} + \\frac{300}{1.11^5} + \\frac{500}{1.11^6} = \\$976.60',
                result: '$976.60',
              },
              {
                label: 'Future Value at End of Year 6 (11%)',
                detail: 'Compound the total PV ($976.5958) forward 6 years using (1.11)^6 = 1.870415.',
                formulaLatex: 'FV_6 = \\$976.5958 \\times (1.11)^6 = \\$1,826.64',
                result: '$1,826.64',
              },
            ],
          },
          {
            id: 'tvm_c3_num_3',
            title: 'Problem 5-18 · Uneven Cash Flow Stream (A vs. B)',
            sourceRef: '15e Problem 5-18 (App. B Verified)',
            difficulty: 'Exam Level',
            marks: 6,
            patternTag: 'Uneven Stream PV',
            matchedExampleIndex: 1,
            prompt:
              '5-18 UNEVEN CASH FLOW STREAM:\na. Find the present values of the following cash flow streams at a 5% discount rate.\nb. What are the PVs of the streams at a 0% discount rate?',
            givenTable: {
              headers: ['Stream', 'Yr 0', 'Yr 1', 'Yr 2', 'Yr 3', 'Yr 4', 'Yr 5'],
              rows: [
                ['Stream A', '$0', '$150', '$450', '$450', '$450', '$250'],
                ['Stream B', '$0', '$250', '$450', '$450', '$450', '$150'],
              ],
            },
            parts: [
              { id: 'pvA5', label: 'a1. Stream A PV at 5% ($)', unit: '$', expected: 1505.84, tolerance: 1.0, decimals: 2 },
              { id: 'pvB5', label: 'a2. Stream B PV at 5% ($)', unit: '$', expected: 1522.73, tolerance: 1.0, decimals: 2 },
              { id: 'pv0', label: 'b. PV of Stream A & Stream B at 0% ($)', unit: '$', expected: 1750, tolerance: 1.0, decimals: 0 },
            ],
            hints: [
              'Discount each stream’s 5 cash flows by (1.05)^1 through (1.05)^5.',
              'At 0%, (1 + 0)^t = 1, so PV is just the raw sum of cash flows.',
            ],
            manualFormula: 'PV = Σ CF_t / (1 + I)^t',
            solutionSteps: [
              {
                label: 'Part a1: Stream A Present Value at 5%',
                detail: '150/1.05 = $142.86; 450/1.05^2 = $408.16; 450/1.05^3 = $388.73; 450/1.05^4 = $370.22; 250/1.05^5 = $195.88 (Appendix B verified).',
                formulaLatex: 'PV_A = 142.86 + 408.16 + 388.73 + 370.22 + 195.88 = \\$1,505.84',
                result: '$1,505.84',
              },
              {
                label: 'Part a2: Stream B Present Value at 5%',
                detail: '250/1.05 = $238.10; 450/1.05^2 = $408.16; 450/1.05^3 = $388.73; 450/1.05^4 = $370.22; 150/1.05^5 = $117.53. Shifting $100 earlier from Year 5 to Year 1 boosts PV by $16.89 (Appendix B verified).',
                formulaLatex: 'PV_B = 238.10 + 408.16 + 388.73 + 370.22 + 117.53 = \\$1,522.73',
                result: '$1,522.73',
              },
              {
                label: 'Part b: Present Value of Both Streams at 0%',
                detail: 'With zero discounting, every cash flow keeps full face value: $150 + $450 + $450 + $450 + $250 = $1,750 for both streams (Appendix B verified).',
                formulaLatex: 'PV_{A,0\\%} = PV_{B,0\\%} = \\$1,750',
                result: '$1,750',
              },
            ],
          },
          {
            id: 'tvm_c3_num_4',
            title: 'Problem 5-20 · PV of a Cash Flow Stream (NFL Rookie Contract)',
            sourceRef: '15e Problem 5-20 (App. B Verified)',
            difficulty: 'Exam Level',
            marks: 8,
            patternTag: 'Comparing Streams (PV)',
            matchedExampleIndex: 3,
            prompt:
              '5-20 PV OF A CASH FLOW STREAM: A rookie quarterback is negotiating his first NFL contract. His opportunity cost is 7%. He has been offered three possible 4-year contracts. Payments are guaranteed, and they would be made at the end of each year. Terms of each contract are as follows:\n\nAs his adviser, which contract would you recommend that he accept?',
            givenTable: {
              headers: ['Contract', 'Year 1', 'Year 2', 'Year 3', 'Year 4'],
              rows: [
                ['Contract 1', '$3,000,000', '$3,000,000', '$3,000,000', '$3,000,000'],
                ['Contract 2', '$2,000,000', '$3,000,000', '$4,500,000', '$5,500,000'],
                ['Contract 3', '$7,000,000', '$1,000,000', '$1,000,000', '$1,000,000'],
              ],
            },
            parts: [
              { id: 'c1', label: 'PV of Contract 1 at 7% ($)', unit: '$', expected: 10161633.77, tolerance: 500, decimals: 2 },
              { id: 'c2', label: 'PV of Contract 2 at 7% ($)', unit: '$', expected: 12358739.18, tolerance: 500, decimals: 2 },
              { id: 'c3', label: 'PV of Contract 3 at 7% ($)', unit: '$', expected: 8994687.89, tolerance: 500, decimals: 2 },
            ],
            hints: [
              'Discount each contract’s Year 1–4 payments at 7% back to t = 0.',
              'Contract 1 is a 4-year $3M ordinary annuity; Contracts 2 and 3 are uneven streams.',
            ],
            manualFormula: 'PV = Σ CF_t / (1.07)^t  (choose highest PV)',
            solutionSteps: [
              {
                label: 'Contract 1 Present Value at 7%',
                detail: '$3M/1.07 = $2,803,738.32; $3M/1.07^2 = $2,620,316.18; $3M/1.07^3 = $2,448,893.63; $3M/1.07^4 = $2,288,685.64.',
                formulaLatex: 'PV_1 = \\$3,000,000\\left[\\frac{1 - (1.07)^{-4}}{0.07}\\right] = \\$10,161,633.77',
                result: '$10,161,633.77',
              },
              {
                label: 'Contract 2 Present Value at 7% (Recommended)',
                detail: '$2M/1.07 = $1,869,158.88; $3M/1.07^2 = $2,620,316.18; $4.5M/1.07^3 = $3,673,340.45; $5.5M/1.07^4 = $4,195,923.67 (Appendix B verified).',
                formulaLatex: 'PV_2 = \\frac{2\\text{M}}{1.07} + \\frac{3\\text{M}}{1.07^2} + \\frac{4.5\\text{M}}{1.07^3} + \\frac{5.5\\text{M}}{1.07^4} = \\$12,358,739.18',
                result: '$12,358,739.18',
              },
              {
                label: 'Contract 3 Present Value at 7%',
                detail: '$7M/1.07 = $6,542,056.07; $1M/1.07^2 = $873,438.73; $1M/1.07^3 = $816,297.88; $1M/1.07^4 = $762,895.21.',
                formulaLatex: 'PV_3 = \\frac{7\\text{M}}{1.07} + \\frac{1\\text{M}}{1.07^2} + \\frac{1\\text{M}}{1.07^3} + \\frac{1\\text{M}}{1.07^4} = \\$8,994,687.89',
                result: '$8,994,687.89',
              },
              {
                label: 'Recommendation',
                detail: 'Recommend Contract 2! Even though Contract 2 is back-loaded, its $15M undiscounted total gives it the highest PV ($12,358,739.18) by over $2.19M ahead of Contract 1 and $3.36M ahead of Contract 3.',
              },
            ],
          },
          {
            id: 'tvm_c3_num_5',
            title: 'Problem 5-33 · FV of Uneven Cash Flow (Growing Deposits)',
            sourceRef: '15e Problem 5-33',
            difficulty: 'Challenge',
            marks: 6,
            patternTag: 'Uneven Stream FV',
            matchedExampleIndex: 2,
            prompt:
              '5-33 FV OF UNEVEN CASH FLOW: You want to buy a house within 3 years, and you are currently saving for the down payment. You plan to save $9,000 at the end of the first year, and you anticipate that your annual savings will increase by 5% annually thereafter. Your expected annual return is 8%. How much will you have for a down payment at the end of Year 3?',
            parts: [
              { id: 'fv33', label: 'Down payment accumulated at end of Year 3 ($)', unit: '$', expected: 30626.10, tolerance: 2.0, decimals: 2 },
            ],
            hints: [
              'List the three year-end deposits: CF1 = $9,000; CF2 = $9,000 × 1.05 = $9,450; CF3 = $9,450 × 1.05 = $9,922.50.',
              'Compound each deposit to Year 3 at 8%: CF1(1.08)^2 + CF2(1.08) + CF3.',
            ],
            manualFormula: 'FV_3 = 9,000(1.08)^2 + 9,450(1.08) + 9,922.50',
            solutionSteps: [
              {
                label: 'Step 1: Compute the Three Growing Year-End Deposits',
                detail: 'Year 1 = $9,000.00; Year 2 = $9,000(1.05) = $9,450.00; Year 3 = $9,450(1.05) = $9,922.50.',
                formulaLatex: 'CF_1 = \\$9,000.00, \\quad CF_2 = \\$9,450.00, \\quad CF_3 = \\$9,922.50',
              },
              {
                label: 'Step 2: Compound Each Deposit to End of Year 3 at 8%',
                detail: '$9,000(1.08)^2 = $10,497.60; $9,450(1.08) = $10,206.00; $9,922.50(1) = $9,922.50. Sum = $30,626.10 (also equals growing-annuity formula $9,000[(1.08^3 − 1.05^3)/(0.08 − 0.05)]).',
                formulaLatex: 'FV_3 = \\$10,497.60 + \\$10,206.00 + \\$9,922.50 = \\$30,626.10',
                result: '$30,626.10',
              },
            ],
          },
        ],
      },
    },
    {
      id: 'tvm-c4',
      number: '04',
      title: 'Nonannual Compounding & Effective Annual Rate (Sec. 5-15 to 5-16)',
      subtitle: 'Separating Quoted APR (I_NOM), Periodic Rate (I_PER), and Effective Annual Rate (EFF% / EAR).',
      intuition: [
        'Suppose Bank A charges "8% nominal (APR) compounded quarterly," while Bank B charges "8% nominal (APR) compounded monthly." Are they the same loan cost? Never! Quarterly compounding earns 2% every 3 months (compounding 4 times a year), producing an Effective Annual Rate EFF% = (1.02)^4 - 1 = 8.2432%. Monthly compounding compounds 12 times per year, giving EFF% = (1 + 0.08/12)^12 - 1 = 8.3000%!',
        'Why did Congress require APR disclosure yet finance professors demand EFF%? APR (Nominal Rate I_NOM = I_PER × M) completely ignores compounding-on-compounding within the year. Whenever two investments or loans differ in compounding frequency M, convert BOTH to EFF% before comparing!',
        'Equally vital: payment timing MUST match the periodic rate! On a monthly car loan (60 monthly payments), use I_PER = I_NOM/12 and N = 60. Conversely, if a bond/stock pays annual cash flows while the bank rate compounds semiannually, compound/discount annual flows using EFF%!',
      ],
      formulaLatex: '\\begin{gathered} I_{\\text{PER}} = \\frac{I_{\\text{NOM}}}{M} \\qquad N_{\\text{total}} = NM \\qquad FV_N = PV\\left(1 + \\frac{I_{\\text{NOM}}}{M}\\right)^{MN} \\\\[6pt] \\text{EFF\\%} = \\left(1 + \\frac{I_{\\text{NOM}}}{M}\\right)^M - 1.0 \\qquad I_{\\text{NOM}} = M\\left[(1 + \\text{EFF})^{1/M} - 1\\right] \\end{gathered}',
      formulaNote: 'Brigham & Houston 15e Eq. 5.9, Eq. 5.10 & Appendix C (EFF%)',
      symbolLegend: [
        {
          symbol: 'I_NOM (APR)',
          fullForm: 'Nominal Quoted Annual Rate (Annual Percentage Rate)',
          meaning: 'Stated annual rate before intra-year compounding (= I_PER × M). Never plug APR directly into monthly/quarterly formulas without dividing by M!',
        },
        {
          symbol: 'M',
          fullForm: 'Compounding Periods per Year',
          meaning: 'Frequency per year: 2 = semiannual, 4 = quarterly, 12 = monthly, 365 = daily.',
        },
        {
          symbol: 'I_PER',
          fullForm: 'Periodic Interest Rate',
          meaning: 'Actual interest rate applied in each single compounding period (= I_NOM / M).',
          formula: 'I_PER = I_NOM / M',
        },
        {
          symbol: 'N_total (MN)',
          fullForm: 'Total Compounding Periods',
          meaning: 'Total number of sub-annual periods over N years (= Years × M).',
        },
        {
          symbol: 'EFF% (EAR)',
          fullForm: 'Effective Annual Rate',
          meaning: 'True annual compound rate earned/paid after accounting for intra-year compounding — always compare loans using EFF%.',
          formula: 'EFF% = (1 + I_NOM / M)^M − 1',
        },
      ],
      deepExplanation: [
        'Study 15e Problem 5-28 ("Nominal Interest Rate and Extending Credit"): your jewelry store borrows from its bank at 9% nominal monthly (EFF% = (1 + 0.09/12)^12 - 1 = 9.38069%). You want to charge credit customers an EFF% that is 3 percentage points higher: EFF%_cust = 12.38069%. To quote customers a monthly APR, invert EFF% using I_NOM = 12 × [(1.1238069)^(1/12) - 1] = 11.73%!',
        'Why is the fair monthly APR (11.73%) LOWER than 12.38%? Because monthly compounding pushes a 11.73% APR up to 12.38% EFF% automatically. Whenever M > 1 and rates are positive, I_PER < I_NOM (APR) < EFF% holds universally.',
      ],
      walkthroughs: [
        {
          title: 'Annual vs. Monthly Compounding & Discounting (Sec. 5-15 SelfTest)',
          patternTag: 'Nonannual FV & PV',
          sourceRef: 'Brigham & Houston 15e · Sec. 5-15 SelfTest (p. 177)',
          scenario:
            'What’s the future value of $100 after 3 years if the appropriate interest rate is 8% compounded annually? Compounded monthly?\nWhat’s the present value of $100 due in 3 years if the appropriate interest rate is 8% compounded annually? Compounded monthly?',
          steps: [
            {
              label: 'Step 1: Future Value — Annual (M = 1) vs. Monthly (M = 12)',
              detail: 'Annual: N = 3, I = 8%. Monthly: N = 3 × 12 = 36 periods, I_PER = 8% / 12 = 0.666667% (0.00666667).',
              formulaLatex: 'FV_{\\text{ann}} = \\$100(1.08)^3 = \\$125.97, \\qquad FV_{\\text{mo}} = \\$100\\left(1 + \\frac{0.08}{12}\\right)^{36} = \\$127.02',
              result: '$125.97 / $127.02',
            },
            {
              label: 'Step 2: Present Value — Annual (M = 1) vs. Monthly (M = 12)',
              detail: 'More frequent compounding yields a larger FV and a smaller PV because interest accrues sooner.',
              formulaLatex: 'PV_{\\text{ann}} = \\frac{\\$100}{(1.08)^3} = \\$79.38, \\qquad PV_{\\text{mo}} = \\frac{\\$100}{(1 + 0.08/12)^{36}} = \\$78.73',
              result: '$79.38 / $78.73',
            },
          ],
          finalAnswer: 'FV: $125.97 (ann) vs. $127.02 (mo) · PV: $79.38 (ann) vs. $78.73 (mo)',
          manualFormula: 'FV = PV(1 + I_NOM/M)^(MN)  |  PV = FV / (1 + I_NOM/M)^(MN)',
        },
        {
          title: 'Effective Annual Rates Across Banks (Ch 5 ST-4)',
          patternTag: 'EFF% & Nominal APR',
          sourceRef: 'Brigham & Houston 15e · Chapter 5 ST-4 (App. A Verified)',
          scenario:
            'ST-4 EFFECTIVE ANNUAL RATES: Bank A offers loans at an 8% nominal rate (its APR) but requires that interest be paid quarterly; that is, it uses quarterly compounding. Bank B wants to charge the same effective rate on its loans, but it wants to collect interest on a monthly basis, that is, to use monthly compounding. What nominal rate must Bank B set?',
          steps: [
            {
              label: 'Step 1: Compute Bank A’s Effective Annual Rate (M = 4)',
              detail: 'Periodic quarterly rate = 8% / 4 = 2%. Compound 4 quarters: (1.02)^4 − 1 = 8.2432% ≈ 8.24%.',
              formulaLatex: '\\text{EFF\\%}_A = \\left(1 + \\frac{0.08}{4}\\right)^4 - 1 = (1.02)^4 - 1 = 8.24\\%',
              result: '8.24%',
            },
            {
              label: 'Step 2: Invert EFF% to Bank B’s Monthly APR (M = 12)',
              detail: 'Using Appendix A’s rounded EFF% = 8.24%: take the 12th root of 1.0824 (= 1.006620), subtract 1, and multiply by 12 → 7.9443% ≈ 7.94%. (Keeping unrounded 8.2432% gives 7.9473% ≈ 7.95%.)',
              formulaLatex: 'I_{\\text{NOM},B} = 12\\left[(1.0824)^{1/12} - 1\\right] = 12(0.006620) = 7.94\\%',
              result: '7.94%',
            },
          ],
          finalAnswer: 'Bank A EFF% = 8.24% · Bank B equivalent monthly APR = 7.94%',
          manualFormula: 'I_NOM = M × [(1 + EFF%)^(1/M) − 1]',
        },
        {
          title: 'Daily Compounding vs. Simple Interest Over 9 Months (Sec. 5-17 Example)',
          patternTag: 'Sub-Year Daily Compounding',
          sourceRef: 'Brigham & Houston 15e · Sec. 5-17 (p. 180)',
          scenario:
            'Suppose you deposited $100 in a bank that pays a nominal rate of 10% but adds interest daily, based on a 365-day year. How much would you have after 9 months? Now suppose you borrow $100 from a bank whose nominal rate is 10% per year simple interest. If the loan is outstanding for 274 days, how much interest would you have to pay?',
          steps: [
            {
              label: 'Step 1: Convert Stated Rate & 9 Months to Daily Units',
              detail: 'Daily periodic rate I_PER = 0.10 / 365 = 0.000273973 per day. Number of days = (9/12)(365) = 0.75(365) = 273.75, rounded to 274 days.',
              formulaLatex: 'I_{\\text{PER}} = \\frac{0.10}{365} = 0.000273973, \\qquad \\text{Days} = \\frac{9}{12}(365) \\approx 274',
            },
            {
              label: 'Step 2: Compound Daily for 274 Days vs. Simple Interest',
              detail: 'With daily compounding, raise (1 + I_PER) to the power 274 → $107.79. With simple interest, multiply I_PER by 274 (no compounding) → $7.51 interest ($107.51 total owed).',
              formulaLatex: 'FV_{\\text{cmp}} = \\$100(1.000273973)^{274} = \\$107.79, \\qquad INT_{\\text{simple}} = \\$100(0.000273973)(274) = \\$7.51',
              result: '$107.79 / $7.51',
            },
          ],
          finalAnswer: '$107.79 (daily compounding) · $7.51 interest / $107.51 total (simple interest)',
          manualFormula: 'FV = PV(1 + I_NOM / DaysPerYear)^Days',
        },
      ],
      commonMistake: {
        trap: 'Adding 3% directly to a nominal APR (9% + 3% = 12%) when the problem specifies 3% higher EFF%',
        whyWrong: 'A 12% nominal monthly APR actually gives EFF% = 12.68%, overcharging customers by 0.30% compared to 12.38% target EFF%.',
        howToAvoid: 'Convert base nominal rate → EFF% first, add/compare in EFF% space, then invert back to M-period APR!',
      },
      practice: {
        mcq: {
          id: 'tvm_c4_mcq',
          question:
            'Bank X offers 5.0% compounded semiannually, while Bank Y offers 5.0% compounded daily (Question 5-4 / Prob 5-23). Which statement is ALWAYS true when M > 1 and nominal rates are positive?',
          options: [
            'More frequent compounding produces a higher Effective Annual Rate (EFF% > I_NOM > I_PER), so Bank Y earns more',
            'Nominal APR equals EFF% regardless of M',
            'Semiannual compounding yields higher FV than daily compounding at the same APR',
            'Monthly compounding produces lower FV than annual compounding',
          ],
          correctIndex: 0,
          explanation:
            'Question 5-4: Daily compounding credits interest-on-interest 365 times per year, beating semiannual compounding whenever both quote the same nominal APR.',
        },
        numericals: [
          {
            id: 'tvm_c4_num',
            title: 'Problem 5-23 · Future Value for Various Compounding Periods',
            sourceRef: '15e Problem 5-23',
            difficulty: 'Core',
            marks: 7,
            patternTag: 'Nonannual FV & PV',
            matchedExampleIndex: 0,
            prompt:
              '5-23 FUTURE VALUE FOR VARIOUS COMPOUNDING PERIODS: Find the amount to which $500 will grow under each of these conditions:\na. 12% compounded annually for 5 years\nb. 12% compounded semiannually for 5 years\nc. 12% compounded quarterly for 5 years\nd. 12% compounded monthly for 5 years\ne. 12% compounded daily for 5 years\nf. Why does the observed pattern of FVs occur?',
            parts: [
              { id: 'a', label: 'a. Annual compounding (M = 1) ($)', unit: '$', expected: 881.17, tolerance: 0.5, decimals: 2 },
              { id: 'b', label: 'b. Semiannual compounding (M = 2) ($)', unit: '$', expected: 895.42, tolerance: 0.5, decimals: 2 },
              { id: 'c', label: 'c. Quarterly compounding (M = 4) ($)', unit: '$', expected: 903.06, tolerance: 0.5, decimals: 2 },
              { id: 'd', label: 'd. Monthly compounding (M = 12) ($)', unit: '$', expected: 908.35, tolerance: 0.5, decimals: 2 },
              { id: 'e', label: 'e. Daily compounding (M = 365) ($)', unit: '$', expected: 910.97, tolerance: 0.5, decimals: 2 },
            ],
            hints: [
              'Use FV = $500 × (1 + 0.12 / M)^(5 × M) with M = 1, 2, 4, 12, and 365.',
              'Both 365-day and 360-day daily compounding round to $910.97 here.',
            ],
            manualFormula: 'FV = 500 × (1 + 0.12 / M)^(5M)',
            solutionSteps: [
              {
                label: 'Parts a–e: Future Value Across Compounding Frequencies',
                detail: 'a. Annual (M=1): $500(1.12)^5 = $881.17. b. Semiannual (M=2): $500(1.06)^10 = $895.42. c. Quarterly (M=4): $500(1.03)^20 = $903.06. d. Monthly (M=12): $500(1.01)^60 = $908.35. e. Daily (M=365): $500(1 + 0.12/365)^1825 = $910.97.',
                formulaLatex: 'a=\\$881.17, \\; b=\\$895.42, \\; c=\\$903.06, \\; d=\\$908.35, \\; e=\\$910.97',
                result: '$881.17 → $910.97',
              },
              {
                label: 'Part f (Qualitative): Why Future Values Increase With M',
                detail: 'As compounding becomes more frequent, interest is credited sooner and begins earning interest-on-interest earlier during each year. Holding the nominal rate constant at 12%, a larger M raises the Effective Annual Rate (EFF%) and therefore produces a strictly larger FV.',
              },
            ],
          },
          {
            id: 'tvm_c4_num_2',
            title: 'Problem 5-24 · Present Value for Various Discounting Periods',
            sourceRef: '15e Problem 5-24 (App. B Verified)',
            difficulty: 'Core',
            marks: 6,
            patternTag: 'Nonannual FV & PV',
            matchedExampleIndex: 0,
            prompt:
              '5-24 PRESENT VALUE FOR VARIOUS DISCOUNTING PERIODS: Find the present value of $500 due in the future under each of these conditions:\na. 12% nominal rate, semiannual compounding, discounted back 5 years\nb. 12% nominal rate, quarterly compounding, discounted back 5 years\nc. 12% nominal rate, monthly compounding, discounted back 1 year\nd. Why do the differences in the PVs occur?',
            parts: [
              { id: 'a', label: 'a. 12% semiannual, 5 yrs ($)', unit: '$', expected: 279.20, tolerance: 0.5, decimals: 2 },
              { id: 'b', label: 'b. 12% quarterly, 5 yrs ($)', unit: '$', expected: 276.84, tolerance: 0.5, decimals: 2 },
              { id: 'c', label: 'c. 12% monthly, 1 yr ($)', unit: '$', expected: 443.72, tolerance: 0.5, decimals: 2 },
            ],
            hints: [
              'a. N = 10, I_PER = 6%  |  b. N = 20, I_PER = 3%  |  c. N = 12, I_PER = 1%.',
              'Discount $500 by (1 + I_PER)^N_total for each case.',
            ],
            manualFormula: 'PV = 500 / (1 + I_NOM / M)^(MN)',
            solutionSteps: [
              {
                label: 'Part a: 12% Semiannual Compounding, 5 Years',
                detail: 'N = 5 × 2 = 10 periods, I_PER = 12% / 2 = 6% (Appendix B verified).',
                formulaLatex: 'PV = \\frac{\\$500}{(1.06)^{10}} = \\$279.20',
                result: '$279.20',
              },
              {
                label: 'Part b: 12% Quarterly Compounding, 5 Years',
                detail: 'N = 5 × 4 = 20 periods, I_PER = 12% / 4 = 3% (Appendix B verified).',
                formulaLatex: 'PV = \\frac{\\$500}{(1.03)^{20}} = \\$276.84',
                result: '$276.84',
              },
              {
                label: 'Part c: 12% Monthly Compounding, 1 Year',
                detail: 'N = 1 × 12 = 12 periods, I_PER = 12% / 12 = 1% (Appendix B verified).',
                formulaLatex: 'PV = \\frac{\\$500}{(1.01)^{12}} = \\$443.72',
                result: '$443.72',
              },
              {
                label: 'Part d (Qualitative): Why the PVs Differ',
                detail: 'Comparing a vs. b (same 5-year horizon), quarterly compounding produces a higher effective annual rate than semiannual compounding (12.55% vs. 12.36%), so fewer dollars need to be invested today to grow to $500 in 5 years. Comparing c vs. a–b, discounting back only 1 year instead of 5 years dramatically reduces discounting and leaves a much higher PV ($443.72).',
              },
            ],
          },
          {
            id: 'tvm_c4_num_3',
            title: 'Problem 5-27 · Effective Versus Nominal Interest Rates',
            sourceRef: '15e Problem 5-27',
            difficulty: 'Exam Level',
            marks: 6,
            patternTag: 'EFF% & Nominal APR',
            matchedExampleIndex: 1,
            prompt:
              '5-27 EFFECTIVE VERSUS NOMINAL INTEREST RATES: Bank A pays 2% interest compounded annually on deposits, while Bank B pays 1.75% compounded daily.\na. Based on the EAR (or EFF%), which bank should you use?\nb. Could your choice of banks be influenced by the fact that you might want to withdraw your funds during the year as opposed to at the end of the year? Assume that your funds must be left on deposit during an entire compounding period in order to receive any interest.',
            parts: [
              { id: 'effA', label: 'a1. Bank A EFF% / EAR (%)', unit: '%', expected: 2.00, tolerance: 0.02, decimals: 2 },
              { id: 'effB', label: 'a2. Bank B EFF% / EAR (365-day yr) (%)', unit: '%', expected: 1.7654, tolerance: 0.01, decimals: 4 },
            ],
            hints: [
              'Bank A compounds annually (M = 1), so EFF% = nominal 2.00%.',
              'Bank B uses M = 365: EFF% = (1 + 0.0175 / 365)^365 − 1.',
            ],
            manualFormula: 'EFF% = (1 + I_NOM / M)^M − 1',
            solutionSteps: [
              {
                label: 'Part a: Compare Bank A vs. Bank B Using EFF% (EAR)',
                detail: 'Bank A (annual, M = 1): EFF% = 2.00%. Bank B (daily, M = 365): (1 + 0.0175/365)^365 − 1 = 1.7654%. Because 2.00% > 1.7654%, choose Bank A on the basis of EAR.',
                formulaLatex: '\\text{EFF\\%}_A = 2.00\\%, \\qquad \\text{EFF\\%}_B = \\left(1 + \\frac{0.0175}{365}\\right)^{365} - 1 = 1.7654\\%',
                result: 'Bank A (2.00% > 1.7654%)',
              },
              {
                label: 'Part b (Qualitative): Early Mid-Year Withdrawal Risk',
                detail: 'Yes! Because funds must stay on deposit for an entire compounding period to earn any interest, withdrawing before year-end from Bank A (annual compounding) earns 0% interest! At Bank B (daily compounding), you keep interest earned on every full day elapsed. Therefore, if you might withdraw before the end of the year, Bank B can be better.',
              },
            ],
          },
          {
            id: 'tvm_c4_num_4',
            title: 'Problem 5-28 · Nominal Interest Rate and Extending Credit',
            sourceRef: '15e Problem 5-28 (App. B Verified)',
            difficulty: 'Exam Level',
            marks: 6,
            patternTag: 'EFF% & Nominal APR',
            matchedExampleIndex: 1,
            prompt:
              '5-28 NOMINAL INTEREST RATE AND EXTENDING CREDIT: As a jewelry store manager, you want to offer credit, with interest on outstanding balances paid monthly. To carry receivables, you must borrow funds from your bank at a nominal 9%, monthly compounding. To offset your overhead, you want to charge your customers an EAR (or EFF%) that is 3% more than the bank is charging you. What APR rate should you charge your customers?',
            parts: [
              { id: 'apr28', label: 'Customer monthly APR to quote (%)', unit: '%', expected: 11.73, tolerance: 0.04, decimals: 2 },
            ],
            hints: [
              'First convert the bank’s 9% monthly APR to EFF%: (1 + 0.09/12)^12 − 1 = 9.3807%.',
              'Add 3 percentage points in EFF% space → 12.3807%, then invert to monthly APR: 12 × [(1.123807)^(1/12) − 1].',
            ],
            manualFormula: 'I_NOM = 12 × [(1 + EFF_bank + 0.03)^(1/12) − 1] = 11.73%',
            solutionSteps: [
              {
                label: 'Step 1: Find Bank EFF% and Add 3.00% Overhead Spread',
                detail: 'Bank EFF% = (1 + 0.09/12)^12 − 1 = (1.0075)^12 − 1 = 9.3807%. Target customer EFF% = 9.3807% + 3.00% = 12.3807%.',
                formulaLatex: '\\text{EFF}_{\\text{bank}} = (1.0075)^{12} - 1 = 9.3807\\% \\implies \\text{EFF}_{\\text{target}} = 12.3807\\%',
              },
              {
                label: 'Step 2: Invert Target EFF% Back to Monthly APR (M = 12)',
                detail: 'Take the 12th root of 1.123807 (= 1.009774), subtract 1, and multiply by 12 → 11.729145% ≈ 11.73% (exact Appendix B match).',
                formulaLatex: 'I_{\\text{NOM}} = 12\\left[(1.123807)^{1/12} - 1\\right] = 11.729145\\% \\approx 11.73\\%',
                result: '11.73%',
              },
            ],
          },
          {
            id: 'tvm_c4_num_5',
            title: 'Problem 5-29 · Building Credit Cost Into Prices',
            sourceRef: '15e Problem 5-29',
            difficulty: 'Challenge',
            marks: 6,
            patternTag: 'Sub-Year Daily Compounding',
            matchedExampleIndex: 2,
            prompt:
              '5-29 BUILDING CREDIT COST INTO PRICES: Your firm sells for cash only, but it is thinking of offering credit, allowing customers 90 days to pay. Customers understand the time value of money, so they would all wait and pay on the 90th day. To carry these receivables, you would have to borrow funds from your bank at a nominal 9%, daily compounding based on a 360-day year. You want to increase your base prices by exactly enough to offset your bank interest cost. To the closest whole percentage point, by how much should you raise your product prices?',
            parts: [
              { id: 'r90', label: 'Exact 90-day effective borrowing cost (%)', unit: '%', expected: 2.28, tolerance: 0.03, decimals: 2 },
              { id: 'pctRound', label: 'Price increase rounded to closest whole % (%)', unit: '%', expected: 2, tolerance: 0.05, decimals: 0 },
            ],
            hints: [
              'Daily periodic rate (360-day basis) = 0.09 / 360 = 0.00025 per day.',
              'Compound for 90 days: (1.00025)^90 − 1, then round to the closest whole percentage point.',
            ],
            manualFormula: 'r_90d = (1 + 0.09 / 360)^90 − 1 = 2.28% → 2%',
            solutionSteps: [
              {
                label: 'Step 1: Compute the 90-Day Daily-Compounded Interest Cost',
                detail: 'On a 360-day year, the daily periodic rate is 9% / 360 = 0.025% (0.00025). Compounding for 90 days gives 2.2752% ≈ 2.28%.',
                formulaLatex: 'r_{90\\text{d}} = \\left(1 + \\frac{0.09}{360}\\right)^{90} - 1 = (1.00025)^{90} - 1 = 2.2752\\% \\approx 2.28\\%',
                result: '2.28%',
              },
              {
                label: 'Step 2: Round to the Closest Whole Percentage Point',
                detail: '2.28% rounds to 2% to the nearest whole percentage point. (Check: charging $102.28 on day 90 has exact PV = $102.28 / (1.00025)^90 = $100.00 today.)',
                result: '2%',
              },
            ],
          },
        ],
      },
    },
    {
      id: 'tvm-c5',
      number: '05',
      title: 'Amortized Loans: Interest vs. Principal Split Over Time (Sec. 5-18)',
      subtitle: 'Building manual amortization tables row by row—and finding unpaid loan balances instantly.',
      intuition: [
        'Home mortgages, auto loans, and business term loans are almost always amortized loans: you pay an identical fixed dollar PMT every period until the debt reaches $0. At first glance, beginners think interest and principal stay constant too.',
        'Walk through Year 1 on Table 5.4 ($100,000 loan at 6% over 5 years → PMT = $23,739.64): Year 1 interest equals 6% × $100,000 = $6,000. The leftover $17,739.64 shrinks principal to $82,260.36. Therefore in Year 2, interest is charged on a SMALLER balance (6% × $82,260.36 = $4,935.62!), freeing $18,804.02 of the exact same PMT to attack principal!',
        'Need the remaining balance after k payments (or total Year-1 interest across 12 months without writing 12 rows)? Remember a classic identity: Remaining Balance at date t equals the Present Value of the remaining (N - t) payments! Then Total Principal Paid = Loan - Bal_t, and Total Interest Paid = (t × PMT) - Principal Paid.',
      ],
      formulaLatex: '\\begin{gathered} PMT = \\frac{\\text{Loan}}{\\left[\\frac{(1+I_{\\text{PER}})^{-N} - 1}{-I_{\\text{PER}}}\\right]} \\qquad \\text{Int}_t = \\text{BegBal}_t \\times I_{\\text{PER}} \\qquad \\text{Prin}_t = PMT - \\text{Int}_t \\\\[6pt] \\text{EndBal}_t = \\text{BegBal}_t - \\text{Prin}_t = PMT\\left[\\frac{(1+I_{\\text{PER}})^{-(N-t)} - 1}{-I_{\\text{PER}}}\\right] \\end{gathered}',
      formulaNote: 'Uses the exact same PVIFA (−N) factor twice: full N for PMT, remaining (N − t) for EndBal_t',
      symbolLegend: [
        {
          symbol: 'Loan',
          fullForm: 'Initial Loan Principal (PV_0)',
          meaning: 'Total amount borrowed at t = 0, equal to the PV of all N fixed payments.',
        },
        {
          symbol: 'PMT',
          fullForm: 'Fixed Amortized Loan Payment',
          meaning: 'Constant total payment (Interest + Principal) made each period until EndBal_N = $0.',
          formula: 'PMT = Loan / PVIFA(I_PER, N)',
        },
        {
          symbol: 'I_PER & N',
          fullForm: 'Periodic Rate & Total Payments',
          meaning: 'Rate per payment period (I_NOM / M) and total number of payments (Years × M).',
        },
        {
          symbol: 'BegBal_t',
          fullForm: 'Beginning Unpaid Balance in Period t',
          meaning: 'Remaining loan principal owed at the start of period t (equals prior period’s EndBal_{t−1}).',
        },
        {
          symbol: 'Int_t',
          fullForm: 'Interest Paid in Period t',
          meaning: 'Dollar interest charged on BegBal_t (= BegBal_t × I_PER); shrinks every period as principal is repaid.',
        },
        {
          symbol: 'Prin_t',
          fullForm: 'Principal Repaid in Period t',
          meaning: 'Portion of PMT reducing loan principal (= PMT − Int_t); grows larger every period.',
        },
        {
          symbol: 'EndBal_t',
          fullForm: 'Ending Unpaid Loan Balance After Period t',
          meaning: 'Remaining principal (= BegBal_t − Prin_t), also equal to PV of the remaining (N − t) payments.',
        },
      ],
      deepExplanation: [
        'Look at Problem 5-35 (Seller Take-Back Balloon Note): suppose you borrow $126,000 amortized on a 30-year schedule at 5% ($8,196.48/yr — affordable!), YET the loan includes a 3-year balloon requiring full payoff at the end of Year 3. What is the ending Year-3 loan balance? Simply compute the PV of the remaining 27 payments: $8,196.48 × PVIFA(5%, 27) = $120,021.34 (plus the Year-3 regular payment = $128,217.83 total due!).',
        'For IRS Form 1040 Schedule B questions like Problem 5-22 (10-year semiannual $10,000 mortgage at 10% APR), convert FIRST to N = 20 half-years and I_PER = 5%: Payment = $802.43 every 6 months. Payment 1 interest = $500.00 (principal $302.43 → balance $9,697.57). Payment 2 interest = 5% × $9,697.57 = $484.88 → Total Year-1 interest reported = $984.88!',
      ],
      walkthroughs: [
        {
          title: 'Student Loan Payment & Year-1 Split (Sec. 5-18 SelfTest)',
          patternTag: 'Basic Amortization & Yr-1 Split',
          sourceRef: 'Brigham & Houston 15e · Sec. 5-18 SelfTest (p. 182)',
          scenario:
            'Suppose you borrowed $30,000 on a student loan at a rate of 8% and must repay it in three equal installments at the end of each of the next 3 years. How large would your payments be; how much of the first payment would represent interest, how much would be principal; and what would your ending balance be after the first year?',
          steps: [
            {
              label: 'Step 1: Solve Fixed Annual Payment (N = 3, I = 8%)',
              detail: 'Compute PVIFA(8%, 3) = [1 − (1.08)^−3] / 0.08 = 2.577097 and divide $30,000 by it.',
              formulaLatex: 'PMT = \\frac{\\$30,000}{2.577097} = \\$11,641.01',
              result: '$11,641.01',
            },
            {
              label: 'Step 2: Split Payment 1 Into Interest, Principal & Ending Balance',
              detail: 'Year-1 Interest = $30,000 × 0.08 = $2,400.00. Principal repaid = $11,641.01 − $2,400.00 = $9,241.01. Ending Year-1 balance = $30,000.00 − $9,241.01 = $20,758.99.',
              formulaLatex: '\\text{Int}_1 = \\$2,400.00, \\quad \\text{Prin}_1 = \\$9,241.01, \\quad \\text{EndBal}_1 = \\$20,758.99',
              result: '$20,758.99 balance',
            },
          ],
          finalAnswer: 'PMT = $11,641.01 · Yr-1 Int = $2,400.00 · Prin = $9,241.01 · End Bal = $20,758.99',
          manualFormula: 'PMT = Loan / PVIFA(I, N)  |  Prin_t = PMT − BegBal_t × I',
        },
        {
          title: '5-Year Loan Amortization Schedule & Balance Shortcut (Table 5.4)',
          patternTag: 'Full Schedule & % Shares',
          sourceRef: 'Brigham & Houston 15e · Sec. 5-18, Table 5.4 (p. 181)',
          scenario:
            'A homeowner borrows $100,000 on a mortgage loan, and the loan is to be repaid in five equal payments at the end of each of the next 5 years. The lender charges 6% on the balance at the beginning of each year.',
          givenTable: {
            headers: ['Year', 'Beginning Amount (1)', 'Payment (2)', 'Interest (3)', 'Repayment of Principal (4)', 'Ending Balance (5)'],
            rows: [
              ['1', '$100,000.00', '$23,739.64', '$6,000.00', '$17,739.64', '$82,260.36'],
              ['2', '$82,260.36', '$23,739.64', '$4,935.62', '$18,804.02', '$63,456.34'],
              ['3', '$63,456.34', '$23,739.64', '$3,807.38', '$19,932.26', '$43,524.08'],
              ['4', '$43,524.08', '$23,739.64', '$2,611.44', '$21,128.20', '$22,395.89'],
              ['5', '$22,395.89', '$23,739.64', '$1,343.75', '$22,395.89', '$0.00'],
            ],
          },
          steps: [
            {
              label: 'Step 1: Fixed Annual Payment (N = 5, I = 6%)',
              detail: 'PVIFA(6%, 5) = [1 − (1.06)^−5] / 0.06 = 4.212364 → $100,000 / 4.212364 = $23,739.64.',
              formulaLatex: 'PMT = \\frac{\\$100,000}{4.212364} = \\$23,739.64',
              result: '$23,739.64',
            },
            {
              label: 'Step 2: Watch Interest % Fall & Principal % Rise Each Year',
              detail: 'Year 1: Int % = $6,000.00 / $23,739.64 = 25.27% (Prin % = 74.73%). By Year 5: Int % = $1,343.75 / $23,739.64 = 5.66% (Prin % = 94.34%). Every period, Int_t = BegBal_t × 0.06 shrinks because the balance drops.',
              formulaLatex: '\\text{Yr 1 Int\\%} = 25.27\\% \\longrightarrow \\text{Yr 5 Int\\%} = 5.66\\%',
            },
            {
              label: 'Step 3: Remaining Balance Shortcut (Example: End of Year 3)',
              detail: 'Instead of building every row, Ending Balance at t = 3 equals the PV of the remaining (N − t = 2) payments at 6%: $23,739.64 × PVIFA(6%, 2) = $23,739.64 × 1.833393 = $43,524.08 (matches row 3 exactly!).',
              formulaLatex: '\\text{EndBal}_3 = \\$23,739.64 \\times \\frac{1 - (1.06)^{-2}}{0.06} = \\$43,524.08',
              result: '$43,524.08',
            },
          ],
          finalAnswer: 'PMT = $23,739.64 · Yr-1 Int = 25.27% → Yr-5 Int = 5.66% · EndBal_3 = $43,524.08',
          manualFormula: 'EndBal_t = PMT × PVIFA(I_PER, N − t)',
        },
      ],
      commonMistake: {
        trap: 'Doubling Payment 1 interest ($500 × 2 = $1,000) for a semiannual mortgage’s Year-1 total interest',
        whyWrong: 'Payment 1 paid down $302.43 of principal, so Payment 2 charges interest on only $9,697.57—NOT $10,000!',
        howToAvoid: 'Step row-by-row (BegBal × I_PER → Prin = PMT - Int → NewBal = BegBal - Prin) or use the remaining-balance PV shortcut!',
      },
      practice: {
        mcq: {
          id: 'tvm_c5_mcq',
          question:
            'In 15e Table 5.4 and Problem 5-34, an amortized loan requires constant end-of-year payments. How do the dollar interest component and principal component behave across Years 1, 2, and 3?',
          options: [
            'Interest dollar share decreases while principal dollar share increases every year',
            'Both interest and principal dollars stay 50/50 every year',
            'Interest dollar share increases while principal dollar share decreases',
            'The final Year-3 payment consists 100% of interest',
          ],
          correctIndex: 0,
          explanation:
            'Each payment lowers the remaining principal balance, shrinking BegBalance × I each period and freeing a growing share of the fixed PMT to pay off remaining principal.',
        },
        numericals: [
          {
            id: 'tvm_c5_num',
            title: 'Problem 5-8 · Loan Amortization and EAR',
            sourceRef: '15e Problem 5-8 (App. B Verified)',
            difficulty: 'Core',
            marks: 5,
            patternTag: 'Basic Amortization & Yr-1 Split',
            matchedExampleIndex: 0,
            prompt:
              '5-8 LOAN AMORTIZATION AND EAR: You want to buy a car, and a local bank will lend you $40,000. The loan will be fully amortized over 5 years (60 months), and the nominal interest rate will be 8% with interest paid monthly. What will be the monthly loan payment? What will be the loan’s EAR?',
            parts: [
              { id: 'pmt', label: 'Monthly loan payment ($)', unit: '$', expected: 811.06, tolerance: 0.25, decimals: 2 },
              { id: 'ear', label: 'Loan EAR / EFF% (%)', unit: '%', expected: 8.30, tolerance: 0.04, decimals: 2 },
            ],
            hints: [
              'Convert to monthly inputs first: I_PER = 8% / 12 = 0.00666667 and N = 60 months.',
              'EAR = (1 + 0.08 / 12)^12 − 1.',
            ],
            manualFormula: 'PMT = 40,000 / PVIFA(0.08/12, 60)  |  EAR = (1 + 0.08/12)^12 − 1',
            solutionSteps: [
              {
                label: 'Step 1: Monthly Loan Payment (N = 60, I_PER = 0.6667%)',
                detail: 'Compute PVIFA(0.08/12, 60) = [1 − (1 + 0.08/12)^−60] / (0.08/12) = 49.318433 (Appendix B verified).',
                formulaLatex: 'PMT = \\frac{\\$40,000}{49.318433} = \\$811.06',
                result: '$811.06',
              },
              {
                label: 'Step 2: Loan Effective Annual Rate (EAR / EFF%)',
                detail: 'With monthly compounding (M = 12) at 8% nominal (Appendix B verified).',
                formulaLatex: '\\text{EAR} = \\left(1 + \\frac{0.08}{12}\\right)^{12} - 1 = 8.30\\%',
                result: '8.30%',
              },
            ],
          },
          {
            id: 'tvm_c5_num_2',
            title: 'Problem 5-26 · PV and Loan Eligibility',
            sourceRef: '15e Problem 5-26 (App. B Verified)',
            difficulty: 'Core',
            marks: 6,
            patternTag: 'Basic Amortization & Yr-1 Split',
            matchedExampleIndex: 0,
            prompt:
              '5-26 PV AND LOAN ELIGIBILITY: You have saved $4,000 for a down payment on a new car. The largest monthly payment you can afford is $350. The loan will have a 12% APR based on end-of-month payments. What is the most expensive car you can afford if you finance it for 48 months? For 60 months?',
            parts: [
              { id: 'car48', label: 'Max car price — 48-month loan ($)', unit: '$', expected: 17290.89, tolerance: 2.0, decimals: 2 },
              { id: 'car60', label: 'Max car price — 60-month loan ($)', unit: '$', expected: 19734.26, tolerance: 2.0, decimals: 2 },
            ],
            hints: [
              'Monthly periodic rate I_PER = 12% / 12 = 1% (0.01).',
              'Find max loan PV = $350 × PVIFA(1%, N), then ADD your $4,000 down payment!',
            ],
            manualFormula: 'Max Car Price = Down Payment + PMT × PVIFA(0.01, N)',
            solutionSteps: [
              {
                label: '48-Month Financing (N = 48, I_PER = 1%)',
                detail: 'PVIFA(1%, 48) = [1 − (1.01)^−48] / 0.01 = 37.973959 → max loan = $350 × 37.973959 = $13,290.89. Add $4,000 down payment (Appendix B verified).',
                formulaLatex: '\\text{Max Price}_{48} = \\$4,000 + \\$13,290.89 = \\$17,290.89',
                result: '$17,290.89',
              },
              {
                label: '60-Month Financing (N = 60, I_PER = 1%)',
                detail: 'PVIFA(1%, 60) = [1 − (1.01)^−60] / 0.01 = 44.955038 → max loan = $350 × 44.955038 = $15,734.26. Add $4,000 down payment (Appendix B verified).',
                formulaLatex: '\\text{Max Price}_{60} = \\$4,000 + \\$15,734.26 = \\$19,734.26',
                result: '$19,734.26',
              },
            ],
          },
          {
            id: 'tvm_c5_num_3',
            title: 'Problem 5-22 · Loan Amortization (Jan’s House Mortgage)',
            sourceRef: '15e Problem 5-22 (App. B Verified)',
            difficulty: 'Exam Level',
            marks: 8,
            patternTag: 'Full Schedule & % Shares',
            matchedExampleIndex: 1,
            prompt:
              '5-22 LOAN AMORTIZATION: Jan sold her house on December 31 and took a $10,000 mortgage as part of the payment. The 10-year mortgage has a 10% nominal interest rate, but it calls for semiannual payments beginning next June 30. Next year Jan must report on Schedule B of her IRS Form 1040 the amount of interest that was included in the two payments she received during the year.\na. What is the dollar amount of each payment Jan receives?\nb. How much interest was included in the first payment? How much repayment of principal was included? How do these values change for the second payment?\nc. How much interest must Jan report on Schedule B for the first year? Will her interest income be the same next year?\nd. If the payments are constant, why does the amount of interest income change over time?',
            parts: [
              { id: 'pmt22', label: 'a. Semiannual payment ($)', unit: '$', expected: 802.43, tolerance: 0.5, decimals: 2 },
              { id: 'int1', label: 'b1. Payment 1 interest ($)', unit: '$', expected: 500.00, tolerance: 0.5, decimals: 2 },
              { id: 'prin1', label: 'b2. Payment 1 principal ($)', unit: '$', expected: 302.43, tolerance: 0.5, decimals: 2 },
              { id: 'int2', label: 'b3. Payment 2 interest ($)', unit: '$', expected: 484.88, tolerance: 0.5, decimals: 2 },
              { id: 'prin2', label: 'b4. Payment 2 principal ($)', unit: '$', expected: 317.55, tolerance: 0.5, decimals: 2 },
              { id: 'yr1int', label: 'c. Total Year-1 interest reported ($)', unit: '$', expected: 984.88, tolerance: 0.5, decimals: 2 },
            ],
            hints: [
              'Convert 10 years semiannual at 10% APR to N = 20 half-years and I_PER = 5%.',
              'Do NOT double $500 for Year-1 interest! Payment 2 interest is 5% × ($10,000 − $302.43) = 5% × $9,697.57.',
            ],
            manualFormula: 'PMT = 10,000 / PVIFA(5%, 20)  |  Int_2 = 0.05(10,000 − Prin_1)',
            solutionSteps: [
              {
                label: 'Part a: Fixed Semiannual Payment (N = 20, I_PER = 5%)',
                detail: 'Compute PVIFA(5%, 20) = [1 − (1.05)^−20] / 0.05 = 12.462210 (Appendix B verified).',
                formulaLatex: 'PMT = \\frac{\\$10,000}{12.462210} = \\$802.43',
                result: '$802.43',
              },
              {
                label: 'Part b: Payment 1 & Payment 2 Breakdown',
                detail: 'Payment 1: Int = 5%($10,000) = $500.00; Prin = $802.43 − $500.00 = $302.43; EndBal_1 = $9,697.57. Payment 2: Int = 5%($9,697.57) = $484.88 (drops $15.12); Prin = $802.43 − $484.88 = $317.55 (rises $15.12). (All Appendix B verified.)',
                formulaLatex: 'P_1: \\$500.00\\text{ Int}, \\; \\$302.43\\text{ Prin} \\quad|\\quad P_2: \\$484.88\\text{ Int}, \\; \\$317.55\\text{ Prin}',
                result: '$484.88 Int / $317.55 Prin',
              },
              {
                label: 'Part c: Total Year-1 Schedule B Interest (and Next Year)',
                detail: 'Year-1 Interest = $500.00 + $484.88 = $984.88 (Appendix B verified). Next year’s interest income will NOT be the same — it will be lower ($921.33 in Year 2) because the unpaid balance keeps declining.',
                formulaLatex: '\\text{Int}_{\\text{Yr 1}} = \\$500.00 + \\$484.88 = \\$984.88',
                result: '$984.88',
              },
              {
                label: 'Part d (Qualitative): Why Interest Income Changes Over Time',
                detail: 'Each payment pays down part of the loan principal, so the remaining balance is smaller in every subsequent period. Interest is always computed as I_PER × Beginning Balance, so interest shrinks while principal repayment rises to keep the total payment constant at $802.43.',
              },
            ],
          },
          {
            id: 'tvm_c5_num_4',
            title: 'Problem 5-34 · 3-Year Loan Amortization Schedule & % Shares',
            sourceRef: '15e Problem 5-34 (App. B Verified)',
            difficulty: 'Exam Level',
            marks: 8,
            patternTag: 'Full Schedule & % Shares',
            matchedExampleIndex: 1,
            prompt:
              '5-34 AMORTIZATION SCHEDULE:\na. Set up an amortization schedule for a $19,000 loan to be repaid in equal installments at the end of each of the next 3 years. The interest rate is 8% compounded annually.\nb. What percentage of the payment represents interest and what percentage represents principal for each of the 3 years? Why do these percentages change over time?',
            parts: [
              { id: 'pmt34', label: 'a. Required annual loan payment ($)', unit: '$', expected: 7372.64, tolerance: 0.5, decimals: 2 },
              { id: 'int1pct', label: 'b1. Year-1 interest share (%)', unit: '%', expected: 20.62, tolerance: 0.08, decimals: 2 },
              { id: 'prin1pct', label: 'b2. Year-1 principal share (%)', unit: '%', expected: 79.38, tolerance: 0.08, decimals: 2 },
              { id: 'int2pct', label: 'b3. Year-2 interest share (%)', unit: '%', expected: 14.27, tolerance: 0.08, decimals: 2 },
              { id: 'prin2pct', label: 'b4. Year-2 principal share (%)', unit: '%', expected: 85.73, tolerance: 0.08, decimals: 2 },
              { id: 'int3pct', label: 'b5. Year-3 interest share (%)', unit: '%', expected: 7.41, tolerance: 0.08, decimals: 2 },
              { id: 'prin3pct', label: 'b6. Year-3 principal share (%)', unit: '%', expected: 92.59, tolerance: 0.08, decimals: 2 },
            ],
            hints: [
              'PVIFA(8%, 3) = [1 − (1.08)^−3] / 0.08 = 2.577097 → PMT = $19,000 / 2.577097.',
              'Each year: Interest share % + Principal share % must equal 100.00%.',
            ],
            manualFormula: 'Int_t% = (BegBal_t × 0.08) / PMT  |  Prin_t% = 100% − Int_t%',
            solutionSteps: [
              {
                label: 'Part a: Complete 3-Year Amortization Schedule ($19,000 @ 8%)',
                detail: 'PMT = $19,000 / 2.577097 = $7,372.64.\n• Yr 1: Beg $19,000.00 | PMT $7,372.64 | Int $1,520.00 | Prin $5,852.64 | End $13,147.36\n• Yr 2: Beg $13,147.36 | PMT $7,372.64 | Int $1,051.79 | Prin $6,320.85 | End $6,826.52\n• Yr 3: Beg $6,826.52 | PMT $7,372.64 | Int $546.12 | Prin $6,826.52 | End $0.00 (Appendix B verified).',
                formulaLatex: 'PMT = \\frac{\\$19,000}{2.577097} = \\$7,372.64',
                result: '$7,372.64',
              },
              {
                label: 'Part b: Interest & Principal Share Percentages (Years 1–3)',
                detail: 'Yr 1: $1,520.00 / $7,372.64 = 20.62% Int, 79.38% Prin. Yr 2: $1,051.79 / $7,372.64 = 14.27% Int, 85.73% Prin. Yr 3: $546.12 / $7,372.64 = 7.41% Int, 92.59% Prin. (All Appendix B verified.) Why they change: Because each payment reduces principal owed, interest charges fall each year, leaving a larger share of the fixed $7,372.64 payment to repay principal.',
                formulaLatex: '\\text{Yr 1: }20.62\\%/79.38\\%, \\quad \\text{Yr 2: }14.27\\%/85.73\\%, \\quad \\text{Yr 3: }7.41\\%/92.59\\%',
                result: '20.62% → 14.27% → 7.41% Int',
              },
            ],
          },
          {
            id: 'tvm_c5_num_5',
            title: 'Problem 5-35 · Amortization Schedule With a Balloon Payment',
            sourceRef: '15e Problem 5-35',
            difficulty: 'Challenge',
            marks: 9,
            patternTag: 'Full Schedule & % Shares',
            matchedExampleIndex: 1,
            prompt:
              '5-35 AMORTIZATION SCHEDULE WITH A BALLOON PAYMENT: You want to buy a house that costs $140,000. You have $14,000 for a down payment, but your credit is such that mortgage companies will not lend you the required $126,000. However, the realtor persuades the seller to take a $126,000 mortgage (called a seller take-back mortgage) at a rate of 5%, provided the loan is paid off in full in 3 years. You expect to inherit $140,000 in 3 years, but right now all you have is $14,000, and you can afford to make payments of no more than $22,000 per year given your salary. (The loan would call for monthly payments, but assume end-of-year annual payments to simplify things.)\na. If the loan was amortized over 3 years, how large would each annual payment be? Could you afford those payments?\nb. If the loan was amortized over 30 years, what would each payment be? Could you afford those payments?\nc. To satisfy the seller, the 30-year mortgage loan would be written as a balloon note, which means that at the end of the third year, you would have to make the regular payment plus the remaining balance on the loan. What would the loan balance be at the end of Year 3, and what would the balloon payment be?',
            parts: [
              { id: 'pmt3', label: 'a. 3-year amortized annual PMT ($)', unit: '$', expected: 46268.28, tolerance: 10, decimals: 2 },
              { id: 'pmt30', label: 'b. 30-year amortized annual PMT ($)', unit: '$', expected: 8196.48, tolerance: 5, decimals: 2 },
              { id: 'bal3', label: 'c1. Loan balance at end of Year 3 ($)', unit: '$', expected: 120021.34, tolerance: 25, decimals: 2 },
              { id: 'balloon', label: 'c2. Total Year-3 balloon payment ($)', unit: '$', expected: 128217.83, tolerance: 25, decimals: 2 },
            ],
            hints: [
              'Loan = $126,000 at 5% annual rate. Compare each PMT against your $22,000/yr budget.',
              'Part c: Remaining balance after 3 of 30 payments equals PV of the remaining 27 payments: PMT_30 × PVIFA(5%, 27). Then add the regular Year-3 PMT!',
            ],
            manualFormula: 'Bal_3 = PMT_30 × PVIFA(5%, 27)  |  Balloon = Bal_3 + PMT_30',
            solutionSteps: [
              {
                label: 'Part a: 3-Year Amortized Payment ($126,000 @ 5%)',
                detail: 'PVIFA(5%, 3) = 2.723248 → $126,000 / 2.723248 = $46,268.28. This exceeds your $22,000/yr maximum salary budget, so NO, you could NOT afford those payments.',
                formulaLatex: 'PMT_3 = \\frac{\\$126,000}{2.723248} = \\$46,268.28 > \\$22,000',
                result: '$46,268.28 (No)',
              },
              {
                label: 'Part b: 30-Year Amortized Payment ($126,000 @ 5%)',
                detail: 'PVIFA(5%, 30) = 15.372451 → $126,000 / 15.372451 = $8,196.48. This is well below $22,000/yr, so YES, you CAN afford those payments.',
                formulaLatex: 'PMT_{30} = \\frac{\\$126,000}{15.372451} = \\$8,196.48 \\le \\$22,000',
                result: '$8,196.48 (Yes)',
              },
              {
                label: 'Part c: Year-3 Remaining Balance & Total Balloon Payment',
                detail: 'After 3 regular payments, 27 payments remain: PVIFA(5%, 27) = 14.643034 → Ending Balance = $8,196.48 × 14.643034 = $120,021.34. Total Year-3 balloon payment = regular PMT + ending balance = $8,196.48 + $120,021.34 = $128,217.83 (easily covered by your $140,000 inheritance!).',
                formulaLatex: '\\text{Bal}_3 = \\$120,021.34 \\implies \\text{Balloon}_3 = \\$8,196.48 + \\$120,021.34 = \\$128,217.83',
                result: '$120,021.34 / $128,217.83',
              },
            ],
          },
        ],
      },
    },
    {
      id: 'tvm-c6',
      number: '06',
      title: 'Fractional Periods, Inflation & Growing Streams (Sec. 5-17, 5-33, 5-39, 5-40)',
      subtitle: 'Solving growing savings/inflation deposits, partial years, and college/retirement funding goals on paper.',
      intuition: [
        'Two advanced TVM patterns appear in Brigham & Houston 15e Chapter 5: (1) fractional time periods (Sec. 5-17, such as earning 10% annually for 9 months → PV(1.10)^0.75), and (2) cash flows that step up every year by a growth or inflation rate g (Problems 5-33, 5-39, and 5-40).',
        'Whenever cash flows grow for only 3–4 years (like Problem 5-33’s $9,000 savings growing 5%/yr for 3 years), writing out each year explicitly and compounding at I is crystal clear and error-proof. When growth spans 10–25 years (or when tuition/retirement expenses inflate at rate g before you stop saving), move every real cost/goal onto ONE anchor date (like retirement day or college enrollment day) using (1 + I)/(1 + g) or direct discounting!',
        'Also watch exact timeline placement in Problems 5-39 and 5-40: if deposits start TODAY (t = 0) and finish ON enrollment day (t = 5) — 6 deposits in total — notice the 6th deposit earns zero interest at t = 5, which behaves algebraically just like an ordinary 6-period FVA landing at t = 5!',
      ],
      formulaLatex: '\\begin{gathered} FVA_{\\text{Grow}} = PMT_1\\left[\\frac{(1+I)^N - (1+g)^N}{I - g}\\right] \\qquad PVA_{\\text{Grow}} = \\frac{FVA_{\\text{Grow}}}{(1+I)^N} \\\\[6pt] r_{\\text{real}} = \\frac{1+I}{1+g} - 1 \\qquad FV_t = PV(1 + I)^{t} \\quad (e.g.\\; t = 0.75\\text{ yr}) \\end{gathered}',
      formulaNote: 'Just divide Growing FVA by (1+I)^N to get Growing PVA!',
      symbolLegend: [
        {
          symbol: 'PMT_1',
          fullForm: 'First Payment in a Growing Annuity',
          meaning: 'Initial dollar deposit or cash flow at t = 1 before annual step-ups at rate g begin.',
        },
        {
          symbol: 'g',
          fullForm: 'Annual Growth / Inflation Rate',
          meaning: 'Constant annual rate at which deposits or living/college costs inflate each year.',
        },
        {
          symbol: 'I',
          fullForm: 'Nominal Annual Investment / Discount Rate',
          meaning: 'Annual nominal return earned on invested savings or used to discount future costs.',
        },
        {
          symbol: 'FVA_Grow & PVA_Grow',
          fullForm: 'Growing Annuity Future & Present Value',
          meaning: 'Accumulated value (FVA_Grow) and today’s value (PVA_Grow = FVA_Grow / (1+I)^N) of N payments growing at rate g.',
        },
        {
          symbol: 'r_real',
          fullForm: 'Exact Real (Inflation-Adjusted) Return',
          meaning: 'True purchasing-power rate after removing inflation g via Fisher’s exact formula (never approximate as I − g!).',
          formula: 'r_real = (1 + I) / (1 + g) − 1',
        },
        {
          symbol: 't (Fractional)',
          fullForm: 'Fractional Time Period (e.g., 0.75 yr)',
          meaning: 'Partial year elapsed (such as 9 months = 9/12 = 0.75 yr) raised as a fractional exponent in (1 + I)^t.',
        },
      ],
      deepExplanation: [
        'Walk carefully through 15e Problem 5-40 ("Required Annuity Payments" for College): Daughter is 13, enters college at t = 5 for 4 years (tuition due at START of college years: t = 5, 6, 7, 8). Current annual cost = $12,000 growing 6%/yr, bank pays 9%. Cost at t = 5 is 12,000(1.06)^5 = $16,058.71; at t = 6 is $17,022.23; at t = 7 is $18,043.56; at t = 8 is $19,126.18. Discounted back to enrollment day t = 5 at 9%, PV_college@5 = 16,058.71 + 17,022.23/1.09 + 18,043.56/1.09^2 + 19,126.18/1.09^3 = $61,631.26!',
        'Her existing $10,000 account compounds 5 years to t = 5: $10,000(1.09)^5 = $15,386.24. The remaining shortfall at t = 5 is $61,631.26 - $15,386.24 = $46,245.02. Because the father makes 6 equal deposits at t = 0, 1, 2, 3, 4, 5 ending ON t = 5, simply divide $46,245.02 by FVIFA(9%, 6) = 7.5233345 → $6,146.88 ≈ $6,147/yr (Appendix B exact match!).',
      ],
      walkthroughs: [
        {
          title: 'Fractional Time Periods & Daily EFF% (Sec. 5-17 SelfTest)',
          patternTag: 'Fractional Time Periods',
          sourceRef: 'Brigham & Houston 15e · Sec. 5-17 SelfTest (p. 180)',
          scenario:
            'Suppose you deposited $1,000 in a credit union account that pays 7% with daily compounding and a 365-day year. What is the EFF%, and how much could you withdraw after 7 months, assuming this is seven-twelfths of a year?',
          steps: [
            {
              label: 'Step 1: Compute the Account’s Effective Annual Rate (M = 365)',
              detail: 'Raise (1 + 0.07/365) to the 365th power and subtract 1.',
              formulaLatex: '\\text{EFF\\%} = \\left(1 + \\frac{0.07}{365}\\right)^{365} - 1 = 0.07250098 = 7.250098\\%',
              result: '7.250098%',
            },
            {
              label: 'Step 2: Compound $1,000 for the Fractional Year t = 7/12',
              detail: 'Convert 7 months to 7/12 = 0.583333 years and apply (1 + EFF%)^t.',
              formulaLatex: 'FV_{7/12} = \\$1,000(1.07250098)^{0.583333} = \\$1,041.67',
              result: '$1,041.67',
            },
          ],
          finalAnswer: 'EFF% = 7.250098% · Withdrawable after 7 months = $1,041.67',
          manualFormula: 'FV_t = PV × (1 + EFF%)^(months / 12)',
        },
        {
          title: 'Multi-Stage Goal, Unknown Rate & Semiannual Top-Up (Ch 5 ST-3)',
          patternTag: 'Multi-Stage Goal & Nonannual Top-Up',
          sourceRef: 'Brigham & Houston 15e · Chapter 5 ST-3 (App. A Verified)',
          scenario:
            'ST-3 TIME VALUE OF MONEY: It is now January 1, 2018, and you will need $1,000 on January 1, 2022, in 4 years. Your bank compounds interest at an 8% annual rate.\na. How much must you deposit today to have a balance of $1,000 on January 1, 2022?\nb. If you want to make four equal payments on each January 1 from 2019 through 2022 to accumulate the $1,000, how large must each payment be? (Note that the payments begin a year from today.)\nc. If your father offers to make the payments calculated in part b ($221.92) or to give you $750 on January 1, 2019 (a year from today), which would you choose? Explain.\nd. If you have only $750 on January 1, 2019, what interest rate, compounded annually for 3 years, must you earn to have $1,000 on January 1, 2022?\ne. Suppose you can deposit only $200 each January 1 from 2019 through 2022 (4 years). What interest rate, with annual compounding, must you earn to end up with $1,000 on January 1, 2022?\nf. Your father offers to give you $400 on January 1, 2019. You will then make six additional equal payments each 6 months from July 2019 through January 2022. If your bank pays 8% compounded semiannually, how large must each payment be for you to end up with $1,000 on January 1, 2022?\ng. What is the EAR, or EFF%, earned on the bank account in part f? What is the APR earned on the account?',
          steps: [
            {
              label: 'Parts a–c: Aligning Cash Flows to a Single Anchor Date',
              detail: 'a. PV = $1,000 / (1.08)^4 = $735.03. b. PMT = $1,000 / FVIFA(8%, 4) = $1,000 / 4.506112 = $221.92. c. $750 on 1/1/19 grows only 3 yrs to $750(1.08)^3 = $944.78 < $1,000 (equivalently, at 1/1/19 the 4 payments are worth $735.03 × 1.08 = $793.83 > $750) — choose the four $221.92 payments.',
              result: 'a. $735.03 · b. $221.92 · c. 4 × $221.92',
            },
            {
              label: 'Parts d–e: Required Interest Rates (Lump Sum & Annuity)',
              detail: 'd. I = (1,000 / 750)^(1/3) − 1 = 10.0642%. e. Target FVIFA(I, 4) = 1,000 / 200 = 5.0000; bracket 15% (4.9934 → $998.67) and 16% (5.0665 → $1,013.30) to solve I = 15.09%.',
              result: 'd. 10.0642% · e. 15.09%',
            },
            {
              label: 'Parts f–g: Semiannual Top-Up After $400 Gift & EFF%',
              detail: 'f. At I_PER = 8% / 2 = 4%, father’s $400 at 1/1/19 compounds 6 half-years to $400(1.04)^6 = $506.13. Shortfall = $1,000.00 − $506.13 = $493.87. Divide by FVIFA(4%, 6) = 6.632975 → $74.46. g. EFF% = (1.04)^2 − 1 = 8.16%; APR = 4% × 2 = 8%.',
              formulaLatex: 'PMT_{\\text{semi}} = \\frac{\\$1,000 - \\$400(1.04)^6}{6.632975} = \\$74.46, \\qquad \\text{EFF\\%} = (1.04)^2 - 1 = 8.16\\%',
              result: 'f. $74.46 · g. 8.16% EFF% / 8% APR',
            },
          ],
          finalAnswer: 'a. $735.03 · b. $221.92 · d. 10.0642% · e. 15.09% · f. $74.46 · g. 8.16% EFF%',
          manualFormula: 'Shortfall = Target − Gift(1 + I_PER)^K  |  PMT = Shortfall / FVIFA(I_PER, N)',
        },
        {
          title: 'Credit Card Minimum Payment Payoff Horizon (Sec. 5-16 Quick Question)',
          patternTag: 'Credit Card Fractional Payoff N',
          sourceRef: 'Brigham & Houston 15e · Sec. 5-16 Quick Question (p. 179)',
          scenario:
            'You just received your first credit card and decided to purchase a new Apple iPad. You charged the iPad’s $500 purchase price on your new credit card. Assume that the nominal interest rate on the credit card is 18% and that interest is compounded monthly. The minimum payment on the credit card is only $10 a month. If you pay the minimum and make no other charges, how long will it take you to fully pay off the credit card?',
          steps: [
            {
              label: 'Step 1: Convert Stated APR to Monthly Periodic Rate',
              detail: 'Nominal 18% compounded monthly gives I_PER = 18% / 12 = 1.5% (0.015) per month, PV = $500, PMT = −$10, FV = 0.',
              formulaLatex: 'I_{\\text{PER}} = \\frac{18\\%}{12} = 1.5\\%\\text{ per month}',
            },
            {
              label: 'Step 2: Solve Exact Fractional Months N via Logarithms',
              detail: 'Apply N = −ln(1 − PV·r / PMT) / ln(1 + r). Note the final month requires only a fractional payment.',
              formulaLatex: 'N = \\frac{-\\ln\\left(1 - \\frac{500(0.015)}{10}\\right)}{\\ln(1.015)} = \\frac{-\\ln(0.25)}{0.014889} = 93.11\\text{ months}',
              result: '93.11 mos',
            },
          ],
          finalAnswer: '93.11 months (almost 8 years!)',
          manualFormula: 'N = −ln(1 − PV·r / PMT) / ln(1 + r)',
        },
        {
          title: 'Inflation-Adjusted Retirement Funding Goal (Prob 5-39)',
          patternTag: 'Inflation & Growing Cash Flow Goal',
          sourceRef: 'Brigham & Houston 15e · Problem 5-39',
          scenario:
            '5-39 REQUIRED ANNUITY PAYMENTS: Your father is 50 years old and will retire in 10 years. He expects to live for 25 years after he retires, until he is 85. He wants a fixed retirement income that has the same purchasing power at the time he retires as $50,000 has today. (The real value of his retirement income will decline annually after he retires.) His retirement income will begin the day he retires, 10 years from today, at which time he will receive 24 additional annual payments. Annual inflation is expected to be 4%. He currently has $90,000 saved, and he expects to earn 8% annually on his savings. How much must he save during each of the next 10 years (end-of-year deposits) to meet his retirement goal?',
          steps: [
            {
              label: 'Step 1: Inflate Today’s $50,000 Income to Retirement Day (t = 10)',
              detail: 'Compound $50,000 at 4% inflation for 10 years.',
              formulaLatex: 'PMT_{\\text{retire}} = \\$50,000(1.04)^{10} = \\$74,012.21\\text{ per year}',
              result: '$74,012.21/yr',
            },
            {
              label: 'Step 2: Find Nest Egg Needed at Age 60 (25-Yr Annuity Due @ 8%)',
              detail: 'First payment is ON retirement day + 24 more = 25 payments total (Annuity Due!). PVIFA(8%, 25) = 10.674776; multiply by 1.08.',
              formulaLatex: 'PV_{t=10} = \\$74,012.21(10.674776)(1.08) = \\$853,268.93',
              result: '$853,268.93',
            },
            {
              label: 'Step 3: Subtract Compounded Existing Savings & Solve 10 Annual Deposits',
              detail: 'Existing $90,000 compounds 10 yrs at 8%: $90,000(1.08)^10 = $90,000(2.158925) = $194,303.25. Shortfall = $853,268.93 − $194,303.25 = $658,965.68. Divide by FVIFA(8%, 10) = 14.486562.',
              formulaLatex: 'PMT_{\\text{save}} = \\frac{\\$853,268.93 - \\$194,303.25}{14.486562} = \\$45,488.06',
              result: '$45,488.06',
            },
          ],
          finalAnswer: '$45,488.06 per year (end-of-year deposits for 10 years)',
          manualFormula: 'PMT = [PV_anchor − PV_0(1 + I)^N] / FVIFA(I, N)',
        },
      ],
      commonMistake: {
        trap: 'Treating 6 college-funding deposits from t = 0 to t = 5 as an annuity due landing at t = 6 instead of ending ON t = 5',
        whyWrong: 'A deposit at t = 5 coincides with the first college tuition bill at t = 5, so that final deposit earns 0 extra years of interest before t = 5!',
        howToAvoid: 'Draw the timeline t = 0..5: 6 points ending at valuation date t = 5 ALWAYS follow ordinary FVIFA(I, 6) = $46,245.02 / 7.52333 = $6,147!',
      },
      practice: {
        mcq: {
          id: 'tvm_c6_mcq',
          question:
            'In 15e Problem 5-40, a father makes 6 equal annual deposits starting today (t = 0, 1, 2, 3, 4, 5) so his daughter can pay 4 annual college bills starting at t = 5. Viewed from enrollment day (t = 5), which factor prices his 6 deposits?',
          options: [
            'Ordinary FVIFA(9%, 6) because the 6th deposit lands AT t = 5 and earns 0 further periods before t = 5',
            'Annuity Due FVIFA(9%, 6) × 1.09, compounding past t = 5',
            'Ordinary PVIFA(9%, 6)',
            '5 deposits instead of 6',
          ],
          correctIndex: 0,
          explanation:
            'Deposits at t = 0, 1, 2, 3, 4, 5 accumulate over 5, 4, 3, 2, 1, and 0 periods respectively by date t = 5—whose sum is identically 1 + 1.09 + ... + 1.09^5 = Ordinary FVIFA(9%, 6)!',
        },
        numericals: [
          {
            id: 'tvm_c6_num',
            title: 'Problem 5-32 · Reaching a Financial Goal (Final Deposit)',
            sourceRef: '15e Problem 5-32 (App. B Verified)',
            difficulty: 'Core',
            marks: 6,
            patternTag: 'Multi-Stage Goal & Nonannual Top-Up',
            matchedExampleIndex: 1,
            prompt:
              '5-32 REACHING A FINANCIAL GOAL: Six years from today you need $10,000. You plan to deposit $1,500 annually, with the first payment to be made a year from today, in an account that pays a 5% effective annual rate. Your last deposit, which will occur at the end of Year 6, will be for less than $1,500 if less is needed to reach $10,000. How large will your last payment be?',
            parts: [
              { id: 'dep6', label: 'Required final deposit at end of Year 6 ($)', unit: '$', expected: 1297.13, tolerance: 2.0, decimals: 2 },
            ],
            hints: [
              'Find the FV of the first 5 deposits ($1,500 at t = 1..5) at t = 5: FVIFA(5%, 5) = 5.525631.',
              'Compound that balance 1 more year to t = 6 (× 1.05), then subtract from $10,000.',
            ],
            manualFormula: 'Deposit_6 = 10,000 − [1,500 × FVIFA(5%, 5)] × 1.05',
            solutionSteps: [
              {
                label: 'Step 1: Accumulate the First Five $1,500 Deposits to Year 6',
                detail: 'At Year 5: $1,500 × FVIFA(5%, 5) = $1,500 × 5.525631 = $8,288.45. Compound one more year at 5% to Year 6: $8,288.447 × 1.05 = $8,702.87.',
                formulaLatex: 'FV_6(\\text{first 5}) = \\$1,500(5.525631)(1.05) = \\$8,702.87',
                result: '$8,702.87',
              },
              {
                label: 'Step 2: Subtract From the $10,000 Target',
                detail: 'Because the final deposit occurs ON Year 6, it earns 0 extra periods of interest (Appendix B verified).',
                formulaLatex: '\\text{Deposit}_6 = \\$10,000.00 - \\$8,702.87 = \\$1,297.13',
                result: '$1,297.13',
              },
            ],
          },
          {
            id: 'tvm_c6_num_2',
            title: 'Problem 5-36 · Delayed Nonannual Compounding Streams',
            sourceRef: '15e Problem 5-36 (App. B Verified)',
            difficulty: 'Exam Level',
            marks: 8,
            patternTag: 'Multi-Stage Goal & Nonannual Top-Up',
            matchedExampleIndex: 1,
            prompt:
              '5-36 NONANNUAL COMPOUNDING:\na. You plan to make five deposits of $1,000 each, one every 6 months, with the first payment being made in 6 months. You will then make no more deposits. If the bank pays 6% nominal interest, compounded semiannually, how much will be in your account after 3 years?\nb. One year from today you must make a payment of $4,000. To prepare for this payment, you plan to make two equal quarterly deposits (at the end of Quarters 1 and 2) in a bank that pays 6% nominal interest compounded quarterly. How large must each of the two payments be?',
            parts: [
              { id: 'fv36a', label: 'a. Account balance after 3 years ($)', unit: '$', expected: 5468.41, tolerance: 2.0, decimals: 2 },
              { id: 'pmt36b', label: 'b. Each quarterly deposit at Q1 & Q2 ($)', unit: '$', expected: 1926.87, tolerance: 1.0, decimals: 2 },
            ],
            hints: [
              'Part a: I_PER = 3% semiannual. FVA of 5 deposits sits at Period 5 — compound 1 extra half-year to Period 6 (Year 3)!',
              'Part b: I_PER = 1.5% quarterly. Discount $4,000 from Q4 back 2 quarters to Q2 ($3,882.65), then divide by FVIFA(1.5%, 2) = 2.015.',
            ],
            manualFormula: 'a. FV_6 = 1,000·FVIFA(3%,5)·(1.03)  |  b. PMT = [4,000 / 1.015^2] / 2.015',
            solutionSteps: [
              {
                label: 'Part a: Five Semiannual Deposits Held Until End of Year 3 (Period 6)',
                detail: 'Use I_PER = 6% / 2 = 3%. Deposits at Periods 1–5 accumulate to $1,000 × FVIFA(3%, 5) = $1,000 × 5.309136 = $5,309.14 at Period 5. Compound 1 more half-year with no deposit at Period 6 (Appendix B verified).',
                formulaLatex: 'FV_6 = \\$5,309.136 \\times 1.03 = \\$5,468.41',
                result: '$5,468.41',
              },
              {
                label: 'Part b: Two Quarterly Deposits (Q1 & Q2) to Fund $4,000 at Q4',
                detail: 'Use I_PER = 6% / 4 = 1.5%. Bring the $4,000 goal back 2 quarters from Q4 to Q2: $4,000 / (1.015)^2 = $3,882.65. Divide by FVIFA(1.5%, 2) = 1.015 + 1 = 2.015 (Appendix B verified).',
                formulaLatex: 'PMT = \\frac{\\$4,000 / (1.015)^2}{2.015} = \\frac{\\$3,882.647}{2.015} = \\$1,926.87',
                result: '$1,926.87',
              },
            ],
          },
          {
            id: 'tvm_c6_num_3',
            title: 'Problem 5-37 · Paying Off Credit Cards',
            sourceRef: '15e Problem 5-37',
            difficulty: 'Exam Level',
            marks: 8,
            patternTag: 'Credit Card Fractional Payoff N',
            matchedExampleIndex: 2,
            prompt:
              '5-37 PAYING OFF CREDIT CARDS: Simon recently received a credit card with an 18% nominal interest rate. With the card, he purchased an Apple iPhone 7 for $372.71. The minimum payment on the card is only $10 per month.\na. If Simon makes the minimum monthly payment and makes no other charges, how many months will it be before he pays off the card? Round to the nearest month.\nb. If Simon makes monthly payments of $35, how many months will it be before he pays off the debt? Round to the nearest month.\nc. How much more in total payments will Simon make under the $10-a-month plan than under the $35-a-month plan? Make sure you use three decimal places for N.',
            parts: [
              { id: 'n10', label: 'a. Months at $10/mo (nearest month)', unit: 'mos', expected: 55, tolerance: 0.4, decimals: 0 },
              { id: 'n35', label: 'b. Months at $35/mo (nearest month)', unit: 'mos', expected: 12, tolerance: 0.4, decimals: 0 },
              { id: 'extra', label: 'c. Extra total payments ($10 vs. $35 plan) ($)', unit: '$', expected: 140.88, tolerance: 0.5, decimals: 2 },
            ],
            hints: [
              'Monthly periodic rate r = 18% / 12 = 1.5% (0.015). Apply N = −ln(1 − PV·r / PMT) / ln(1 + r).',
              'For part c, keep 3 decimals for N: N_10 = 54.999 and N_35 = 11.689.',
            ],
            manualFormula: 'N = −ln(1 − 372.71(0.015) / PMT) / ln(1.015)',
            solutionSteps: [
              {
                label: 'Part a: Payoff Time at $10/Month Minimum Payment',
                detail: 'With r = 0.015: N = −ln(1 − 372.71×0.015 / 10) / ln(1.015) = 54.9989 months ≈ 55 months.',
                formulaLatex: 'N_{10} = \\frac{-\\ln(0.440935)}{\\ln(1.015)} = 54.999 \\approx 55\\text{ mos}',
                result: '55 mos',
              },
              {
                label: 'Part b: Payoff Time at $35/Month Payment',
                detail: 'With r = 0.015: N = −ln(1 − 372.71×0.015 / 35) / ln(1.015) = 11.6892 months ≈ 12 months.',
                formulaLatex: 'N_{35} = \\frac{-\\ln(0.840267)}{\\ln(1.015)} = 11.689 \\approx 12\\text{ mos}',
                result: '12 mos',
              },
              {
                label: 'Part c: Extra Total Payments Using 3 Decimals for N',
                detail: '$10 plan total = 54.999 × $10 = $549.99. $35 plan total = 11.689 × $35 = $409.115. Difference = $549.99 − $409.115 = $140.875 ≈ $140.88.',
                formulaLatex: '\\Delta\\text{Paid} = (54.999 \\times \\$10) - (11.689 \\times \\$35) = \\$140.88',
                result: '$140.88',
              },
            ],
          },
          {
            id: 'tvm_c6_num_4',
            title: 'Problem 5-38 · PV and a Lawsuit Settlement (Escalating Wages)',
            sourceRef: '15e Problem 5-38 (App. B Verified)',
            difficulty: 'Challenge',
            marks: 9,
            patternTag: 'Inflation & Growing Cash Flow Goal',
            matchedExampleIndex: 3,
            prompt:
              '5-38 PV AND A LAWSUIT SETTLEMENT: It is now December 31, 2017 (t = 0), and a jury just found in favor of a woman who sued the city for injuries sustained in a January 2016 accident. She requested recovery of lost wages plus $300,000 for pain and suffering plus $60,000 for legal expenses. Her doctor testified that she has been unable to work since the accident and that she will not be able to work in the future. She is now 62, and the jury decided that she would have worked for another 3 years. She was scheduled to have earned $36,000 in 2016. (To simplify this problem, assume that the entire annual salary amount would have been received on December 31, 2016.) Her employer testified that she probably would have received raises of 3% per year. The actual payment for the jury award will be made on December 31, 2018. The judge stipulated that all dollar amounts are to be adjusted to a present value basis on December 31, 2018, using an 8% annual interest rate and using compound, not simple, interest. Furthermore, he stipulated that the pain and suffering and legal expenses should be based on a December 31, 2017, date. How large a check must the city write on December 31, 2018?',
            parts: [
              { id: 'wages', label: 'Dec 31, 2018 value of 5 yrs lost wages ($)', unit: '$', expected: 191391.36, tolerance: 50, decimals: 2 },
              { id: 'pain', label: 'Dec 31, 2018 value of pain & legal ($360k) ($)', unit: '$', expected: 388800.00, tolerance: 10, decimals: 2 },
              { id: 'total', label: 'Total city check on Dec 31, 2018 ($)', unit: '$', expected: 580191.36, tolerance: 60, decimals: 2 },
            ],
            hints: [
              'Anchor EVERY cash flow to Dec 31, 2018 at 8%: 2016 ($36k) × 1.08^2; 2017 ($37,080) × 1.08; 2018 ($38,192.40) × 1; 2019 ($39,338.17) / 1.08; 2020 ($40,518.32) / 1.08^2.',
              'Compound $300,000 + $60,000 = $360,000 from Dec 31, 2017 forward 1 year at 8%.',
            ],
            manualFormula: 'Check = Σ W_t(1.08)^(2018 − t) + $360,000(1.08)',
            solutionSteps: [
              {
                label: 'Step 1: Shift All 5 Years of 3%-Escalating Wages to Dec 31, 2018',
                detail: '2016: $36,000(1.08)^2 = $41,990.40; 2017: $37,080(1.08) = $40,046.40; 2018: $38,192.40; 2019: $39,338.17/1.08 = $36,424.23; 2020: $40,518.32/1.08^2 = $34,737.93.',
                formulaLatex: 'V_{2018}(\\text{Wages}) = 41,990.40 + 40,046.40 + 38,192.40 + 36,424.23 + 34,737.93 = \\$191,391.36',
                result: '$191,391.36',
              },
              {
                label: 'Step 2: Compound Pain/Suffering + Legal Fees Forward 1 Year',
                detail: 'Dated Dec 31, 2017, paid Dec 31, 2018: ($300,000 + $60,000) × 1.08 = $388,800.00.',
                formulaLatex: 'V_{2018}(\\text{Pain + Legal}) = \\$360,000(1.08) = \\$388,800.00',
                result: '$388,800.00',
              },
              {
                label: 'Step 3: Total Jury Award Check on Dec 31, 2018',
                detail: 'Sum both Dec 31, 2018 anchored amounts (matches Appendix B: $580,191).',
                formulaLatex: '\\text{Total Check} = \\$191,391.36 + \\$388,800.00 = \\$580,191.36 \\approx \\$580,191',
                result: '$580,191.36',
              },
            ],
          },
          {
            id: 'tvm_c6_num_5',
            title: 'Problem 5-40 · Required Annuity Payments (College Inflation)',
            sourceRef: '15e Problem 5-40 (App. B Verified)',
            difficulty: 'Challenge',
            marks: 9,
            patternTag: 'Inflation & Growing Cash Flow Goal',
            matchedExampleIndex: 3,
            prompt:
              '5-40 REQUIRED ANNUITY PAYMENTS: A father is now planning a savings program to put his daughter through college. She is 13, plans to enroll at the university in 5 years, and should graduate 4 years later. Currently, the annual cost (for everything—food, clothing, tuition, books, transportation, and so forth) is $12,000, but these costs are expected to increase by 6% annually. The college requires total payment at the start of the year. She now has $10,000 in a college savings account that pays 9% annually. Her father will make six equal annual deposits into her account; the first deposit today and the sixth on the day she starts college. How large must each of the six payments be? (Hint: Calculate the cost (inflated at 6%) for each year of college and find the total present value of those costs, discounted at 9%, as of the day she enters college. Then find the compounded value of her initial $10,000 on that same day. The difference between the PV of costs and the amount that would be in the savings account must be made up by the father’s deposits, so find the six equal payments that will compound to the required amount.)',
            parts: [
              { id: 'pvcol', label: 'a. PV of 4 college bills on enrollment day t = 5 ($)', unit: '$', expected: 61631.26, tolerance: 20.0, decimals: 2 },
              { id: 'pmtcol', label: 'b. Required equal deposit (t = 0..5) ($)', unit: '$', expected: 6146.88, tolerance: 5.0, decimals: 2 },
            ],
            hints: [
              'Inflated tuition at t = 5..8: $16,058.71, $17,022.23, $18,043.56, $19,126.18. Discount back 0, 1, 2, 3 yrs at 9% to t = 5.',
              'Shortfall at t = 5 = PV_5 − $10,000(1.09)^5 ($15,386.24). Six deposits at t = 0..5 act as an ordinary FVIFA(9%, 6) = 7.523335 at t = 5!',
            ],
            manualFormula: 'PMT = [PV_{t=5} − 10,000(1.09)^5] / FVIFA(9%, 6)',
            solutionSteps: [
              {
                label: 'Part a: Discount Inflated College Bills to Enrollment Day (t = 5)',
                detail: 't = 5: $12,000(1.06)^5 = $16,058.71; t = 6: $17,022.23/1.09 = $15,616.72; t = 7: $18,043.56/1.09^2 = $15,186.91; t = 8: $19,126.18/1.09^3 = $14,768.92. Sum = $61,631.26.',
                formulaLatex: 'PV_{t=5} = 16,058.71 + \\frac{17,022.23}{1.09} + \\frac{18,043.56}{1.09^2} + \\frac{19,126.18}{1.09^3} = \\$61,631.26',
                result: '$61,631.26',
              },
              {
                label: 'Part b: Subtract Compounded $10,000 & Solve 6 Equal Deposits',
                detail: 'Existing $10,000 grows to $10,000(1.09)^5 = $15,386.24. Shortfall at t = 5 = $61,631.26 − $15,386.24 = $46,245.02. Because the 6th deposit lands ON t = 5, divide by ordinary FVIFA(9%, 6) = 7.523335 (matches Appendix B: $6,147).',
                formulaLatex: 'PMT = \\frac{\\$46,245.02}{7.523335} = \\$6,146.88 \\approx \\$6,147',
                result: '$6,146.88',
              },
            ],
          },
        ],
      },
    },
  ],
  comparisonTable: {
    title: 'Brigham & Houston 15e Chapter 5 · Cash Flow Timing & Rate Rules',
    headers: ['TVM Structure', 'Cash Flow Timing', 'Manual Formula Shortcut'],
    rows: [
      {
        feature: 'Lump Sum',
        columns: ['Single cash flow at 0 or N', 'FV = PV(1+I)^N  |  I = (FV/PV)^(1/N) - 1'],
      },
      {
        feature: 'Ordinary Annuity',
        columns: ['Period-END (t = 1..N)', 'PV = PMT[1-(1+I)^(-N)]/I;  FV = PMT[(1+I)^N - 1]/I'],
      },
      {
        feature: 'Annuity Due',
        columns: ['Period-START (t = 0..N-1)', 'Compute Ordinary factor FIRST, then multiply by (1 + I)'],
      },
      {
        feature: 'Perpetuity',
        columns: ['Infinite level payments (t = 1..∞)', 'PV = PMT / I (never has a finite Future Value)'],
      },
      {
        feature: 'Nonannual Rate (M > 1)',
        columns: ['Semiannual / Quarterly / Monthly', 'Use I_PER = I_NOM/M & NM; EFF% = (1+I_NOM/M)^M - 1'],
      },
    ],
  },
  traps: [
    {
      id: 'tvm-trap-bgn',
      title: 'Trap #1: Treating Start-of-Period (Annuity Due) Payments as Period-End',
      summary:
        'Using ordinary PVIFA or FVIFA directly on lease, tuition, or annuity due cash flows starting today (t = 0).',
      whyItFails:
        'Every cash flow in an annuity due shifts 1 period earlier, making BOTH its PV and FV larger by (1 + I) — and required deposit PMT smaller by 1/(1 + I).',
      fixSummary: 'Always solve Ordinary Annuity first, then multiply PV/FV by (1 + I).',
      fixFormulaLatex: 'PVA_{\\text{due}} = PVA_{\\text{ord}}(1 + I) \\qquad FVA_{\\text{due}} = FVA_{\\text{ord}}(1 + I)',
    },
    {
      id: 'tvm-trap-nom-vs-per',
      title: 'Trap #2: Putting Annual Nominal I_NOM & Years N Into Monthly/Semiannual Loans',
      summary:
        'Solving a monthly loan with N = 5 and I = 8% and dividing the annual payment by 12 ($819.77/mo instead of $811.06/mo).',
      whyItFails:
        'Monthly amortization cuts principal every month rather than once per year, lowering the true monthly payment.',
      fixSummary: 'Convert BOTH before applying any formula: N_total = Years × M and I_PER = I_NOM / M.',
      fixFormulaLatex: 'I_{\\text{PER}} = \\frac{I_{\\text{NOM}}}{M}, \\qquad N_{\\text{total}} = NM',
    },
    {
      id: 'tvm-trap-deferred-date',
      title: 'Trap #3: Forgetting Where PVA Lands on a Deferred Annuity',
      summary:
        'Thinking that computing PVA of payments occurring at t = 4..8 already sits at t = 0.',
      whyItFails:
        'The ordinary annuity factor ALWAYS deposits its lumped value ONE period BEFORE the first payment (at t = 3 here!).',
      fixSummary: 'Discount that lump sum 3 more periods by (1 + I)^3 to bring it from t = 3 to t = 0.',
    },
  ],
  examples: [
    {
      id: 'tvm-ex-1',
      title: 'Subannual Compounding & Annuity Comparison (Ch 5 ST-2)',
      sourceRef: 'Brigham & Houston 15e · Chapter 5 ST-2 (App. A Verified)',
      description:
        'On Jan 1, 2018 you have 3 years until Jan 1, 2021. Test (a) $1,000 at 8% annually, (b) $1,000 at 8% quarterly, (c) $333.333/yr ordinary annuity at 8%, (d) same annuity as an annuity due, and (e) required end-of-year PMT to reach $1,259.71.',
      givenData: ['PV = $1,000', 'I_NOM = 8%', 'Horizon = 3 years'],
      steps: [
        {
          label: 'Part (a): Annual Compounding ($1,000, 3 Yrs @ 8%)',
          detail: 'Set N = 3 and I = 8%. Multiply $1,000 by (1.08)^3 = 1.259712.',
          formulaLatex: 'FV_a = \\$1,000(1.08)^3 = \\$1,259.71',
          result: '$1,259.71',
        },
        {
          label: 'Part (b): Quarterly Compounding ($1,000, 3 Yrs @ 8% APR)',
          detail: 'Convert to quarterly periods: M = 4, N_total = 3 × 4 = 12 quarters, and periodic rate I_PER = 8% / 4 = 2%. Multiply $1,000 by (1.02)^12 = 1.268242.',
          formulaLatex: 'FV_b = \\$1,000\\left(1 + \\frac{0.08}{4}\\right)^{3 \\times 4} = \\$1,000(1.02)^{12} = \\$1,268.24',
          result: '$1,268.24',
        },
        {
          label: 'Part (c): 3-Year Ordinary Annuity FV ($333.333/yr @ 8%)',
          detail: 'Payments occur at year-end (t = 1, 2, 3). Compute FVIFA(8%, 3) = [(1.08)^3 − 1] / 0.08 = 3.2464 and multiply by $333.3333.',
          formulaLatex: 'FVA_{\\text{ord}} = \\$333.3333\\left[\\frac{(1.08)^3 - 1}{0.08}\\right] = \\$333.3333(3.2464) = \\$1,082.13',
          result: '$1,082.13',
        },
        {
          label: 'Part (d): 3-Year Annuity Due FV ($333.333/yr @ 8%)',
          detail: 'Payments occur at year-start (t = 0, 1, 2), earning one extra year of 8% interest. Multiply Ordinary FV by (1 + 0.08) = 1.08.',
          formulaLatex: 'FVA_{\\text{due}} = \\$1,082.133 \\times 1.08 = \\$1,168.70',
          result: '$1,168.70',
        },
        {
          label: 'Part (e): Solve End-of-Year PMT to Reach $1,259.71 in 3 Yrs @ 8%',
          detail: 'Divide the $1,259.71 target by the 3-year ordinary annuity factor FVIFA(8%, 3) = 3.2464.',
          formulaLatex: 'PMT = \\frac{\\$1,259.71}{3.2464} = \\$388.03',
          result: '$388.03',
        },
      ],
      finalAnswer: '(a) $1,259.71 · (b) $1,268.24 · (c) $1,082.13 · (d) $1,168.70 · (e) $388.03',
    },
    {
      id: 'tvm-ex-2',
      title: 'Delayed Payment Offer Valuation Comparison (Ch 5 ST-3)',
      sourceRef: 'Brigham & Houston 15e · Chapter 5 ST-3 (App. A Verified)',
      description:
        'You need $1,000 in 4 years at 8% annually (requiring $735.03 today or $221.92 at end of Years 1–4). Your father offers either to make those four $221.92 payments OR give you $750 in 1 year (Jan 1, 2019). Which is better?',
      givenData: ['Rate = 8%', 'Goal = $1,000 at t = 4', 'Father Lump Sum = $750 at t = 1'],
      steps: [
        {
          label: 'Step 1: Find the Value of Your Own Plan at t = 0 and t = 1',
          detail: 'Present Value at t = 0 to reach $1,000 at t = 4 is $1,000 / (1.08)^4 = $735.03 (which equals the PV of four $221.92 deposits). Compound $735.03 one year forward to t = 1: $735.03 × 1.08 = $793.83.',
          formulaLatex: 'PV_0 = \\frac{\\$1,000}{(1.08)^4} = \\$735.03 \\implies V_{t=1} = \\$735.03(1.08) = \\$793.83',
          result: '$793.83 at t = 1',
        },
        {
          label: 'Step 2: Compare Both Offers on the SAME Timeline Date (t = 1 or t = 4)',
          detail: 'Never compare $735.03 (at t = 0) with $750 (at t = 1)! At t = 1, the 4-payment stream is worth $793.83 > $750.00. Equivalently at t = 4, $750 compounds only 3 years to $750(1.08)^3 = $944.78 < $1,000.',
          formulaLatex: 'FV_4(\\$750_{t=1}) = \\$750(1.08)^3 = \\$944.78 < \\$1,000',
          result: 'Choose 4 × $221.92',
        },
      ],
      finalAnswer: 'Take the 4 payments of $221.92 (worth $793.83 at t = 1 vs. $750)',
    },
  ],
  practiceProblems: [
    {
      id: 'tvm_p1',
      title: 'Problem 5-8 · Auto Loan Monthly Amortization & EFF%',
      sourceRef: '15e Problem 5-8 (App. B Verified)',
      difficulty: 'Core',
      marks: 8,
      prompt:
        '5-8 LOAN AMORTIZATION AND EAR: You want to buy a car, and a local bank will lend you $40,000. The loan will be fully amortized over 5 years (60 months), and the nominal interest rate will be 8% with interest paid monthly. What will be the monthly loan payment? What will be the loan’s EAR?\n\n(Also verify the Month-1 amortization breakdown: Month-1 interest portion and ending loan balance after Month 1.)',
      parts: [
        { id: 'pmt', label: 'a. Monthly loan payment ($)', unit: '$', expected: 811.06, tolerance: 0.25, decimals: 2 },
        { id: 'ear', label: 'b. Loan EFF% / EAR (%)', unit: '%', expected: 8.30, tolerance: 0.04, decimals: 2 },
        { id: 'int1', label: 'c. Month-1 interest portion ($)', unit: '$', expected: 266.67, tolerance: 0.25, decimals: 2 },
        { id: 'bal1', label: 'd. Loan balance after Month 1 ($)', unit: '$', expected: 39455.61, tolerance: 1.0, decimals: 2 },
      ],
      hints: [
        'Monthly I_PER = 8% / 12 = 0.00666667 (0.6667%); N = 60 months.',
        'Month-1 interest = $40,000 × (0.08/12) = $266.67 → Principal repaid = PMT - $266.67.',
      ],
      manualFormula: 'PMT = 40,000 / [(1 - (1 + 0.08/12)^(-60)) / (0.08/12)] = $811.06',
      solutionSteps: [
        {
          label: 'Part a: Monthly Loan Payment ($40,000, 60 mos @ 8% APR)',
          detail: 'Convert to monthly periodic inputs: I_PER = 8% / 12 = 0.00666667 (0.6667%/mo) and N = 5 × 12 = 60 months. Compute PVIFA(0.6667%, 60) = [1 − (1.0066667)^−60] / 0.0066667 = 49.318433. Divide $40,000 by 49.318433.',
          formulaLatex: 'PMT = \\frac{\\$40,000}{49.318433} = \\$811.06',
          result: '$811.06',
        },
        {
          label: 'Part b: Effective Annual Rate (EFF% / EAR)',
          detail: 'Apply EFF% = (1 + I_NOM/M)^M − 1 with I_NOM = 0.08 and M = 12: (1 + 0.08/12)^12 − 1 = (1.0066667)^12 − 1 = 0.083000 = 8.30%.',
          formulaLatex: '\\text{EFF\\%} = \\left(1 + \\frac{0.08}{12}\\right)^{12} - 1 = 8.30\\%',
          result: '8.30%',
        },
        {
          label: 'Part c: Month-1 Interest Portion',
          detail: 'Multiply the beginning Month-1 balance ($40,000) by the monthly periodic rate I_PER = 0.08 / 12.',
          formulaLatex: '\\text{Int}_1 = \\$40,000 \\times \\frac{0.08}{12} = \\$266.67',
          result: '$266.67',
        },
        {
          label: 'Part d: Ending Loan Balance After Month 1',
          detail: 'Month-1 principal repayment = PMT − Int_1 = $811.06 − $266.67 = $544.39. Subtract principal repaid from $40,000.',
          formulaLatex: '\\text{EndBal}_1 = \\$40,000 - (\\$811.06 - \\$266.67) = \\$40,000 - \\$544.39 = \\$39,455.61',
          result: '$39,455.61',
        },
      ],
    },
    {
      id: 'tvm_p2',
      title: 'Ch 5 ST-3 · Target $1,000 Goal, Unknown Rate & Semiannual Top-Up',
      sourceRef: '15e Chapter 5 ST-3 (App. A Verified)',
      difficulty: 'Exam Level',
      marks: 10,
      prompt:
        'ST-3 TIME VALUE OF MONEY: It is now January 1, 2018, and you will need $1,000 on January 1, 2022, in 4 years. Your bank compounds interest at an 8% annual rate.\na. How much must you deposit today to have a balance of $1,000 on January 1, 2022?\nb. If you want to make four equal payments on each January 1 from 2019 through 2022 to accumulate the $1,000, how large must each payment be? (Note that the payments begin a year from today.)\nc. If your father offers to make the payments calculated in part b ($221.92) or to give you $750 on January 1, 2019 (a year from today), which would you choose? Explain.\nd. If you have only $750 on January 1, 2019, what interest rate, compounded annually for 3 years, must you earn to have $1,000 on January 1, 2022?\ne. Suppose you can deposit only $200 each January 1 from 2019 through 2022 (4 years). What interest rate, with annual compounding, must you earn to end up with $1,000 on January 1, 2022?\nf. Your father offers to give you $400 on January 1, 2019. You will then make six additional equal payments each 6 months from July 2019 through January 2022. If your bank pays 8% compounded semiannually, how large must each payment be for you to end up with $1,000 on January 1, 2022?\ng. What is the EAR, or EFF%, earned on the bank account in part f? What is the APR earned on the account?',
      parts: [
        { id: 'pv_a', label: 'a. Lump sum today ($)', unit: '$', expected: 735.03, tolerance: 0.5, decimals: 2 },
        { id: 'pmt_b', label: 'b. 4 end-of-year deposits ($)', unit: '$', expected: 221.92, tolerance: 0.5, decimals: 2 },
        { id: 'rate_d', label: 'd. Annual rate to grow $750 → $1,000 in 3 yrs (%)', unit: '%', expected: 10.06, tolerance: 0.05, decimals: 2 },
        { id: 'rate_e', label: 'e. Annual rate for four $200 deposits to reach $1,000 (%)', unit: '%', expected: 15.09, tolerance: 0.1, decimals: 2 },
        { id: 'pmt_f', label: 'f. Each of 6 semiannual deposits ($)', unit: '$', expected: 74.46, tolerance: 0.5, decimals: 2 },
        { id: 'eff_g', label: 'g. Semiannual account EFF% / EAR (%)', unit: '%', expected: 8.16, tolerance: 0.03, decimals: 2 },
      ],
      hints: [
        'For part d: (1,000 / 750)^(1/3) - 1 = 10.0642%. For part e: solve 200 × [(1+I)^4 - 1]/I = 1,000 by bracketing 15% (FV = $998.70) and 15.1%.',
        'For part f: $400 compounds 6 half-years at 4% to $400(1.04)^6 = $506.13 → gap = $493.87 → divide by FVIFA(4%, 6) = 6.632975.',
      ],
      solutionSteps: [
        {
          label: 'Part a: Lump-Sum Deposit Needed Today (1/1/2018)',
          detail: 'Discount the $1,000 goal due on 1/1/2022 back 4 years at 8%: (1.08)^4 = 1.360489.',
          formulaLatex: 'PV = \\frac{\\$1,000}{(1.08)^4} = \\frac{\\$1,000}{1.360489} = \\$735.03',
          result: '$735.03',
        },
        {
          label: 'Part b: Four Equal End-of-Year Deposits (1/1/2019–1/1/2022)',
          detail: 'Compute FVIFA(8%, 4) = [(1.08)^4 − 1] / 0.08 = 0.360489 / 0.08 = 4.506112. Divide $1,000 by 4.506112. (Part c check: $750 at 1/1/19 grows 3 yrs to $750(1.08)^3 = $944.78 < $1,000, so take the four $221.92 deposits.)',
          formulaLatex: 'PMT = \\frac{\\$1,000}{4.506112} = \\$221.92',
          result: '$221.92',
        },
        {
          label: 'Part d: Required Annual Rate to Grow $750 → $1,000 in 3 Years',
          detail: 'Set 750(1 + I)^3 = 1,000 → (1 + I)^3 = 1.333333 → take the cube root (power 1/3) and subtract 1.',
          formulaLatex: 'I = \\left(\\frac{1,000}{750}\\right)^{1/3} - 1 = (1.333333)^{0.33333} - 1 = 10.06\\%',
          result: '10.06%',
        },
        {
          label: 'Part e: Required Annual Rate for Four $200 Deposits to Reach $1,000',
          detail: 'Target FVIFA(I, 4) = $1,000 / $200 = 5.0000. Test 15%: [(1.15)^4 − 1]/0.15 = 4.993375 (FV = $998.68). Test 16%: [(1.16)^4 − 1]/0.16 = 5.066496 (FV = $1,013.30). Linear interpolation gives 15% + (5.0000 − 4.9934)/(5.0665 − 4.9934) × 1% = 15.09%.',
          formulaLatex: '\\text{FVIFA}(I, 4) = \\frac{1,000}{200} = 5.0000 \\implies I = 15.09\\%',
          result: '15.09%',
        },
        {
          label: 'Part f: Six Semiannual Deposits to Top Up $400 Gift',
          detail: 'Use periodic rate I_PER = 8%/2 = 4% for 6 half-years. Father’s $400 at 1/1/19 compounds 6 periods to $400(1.04)^6 = $506.1276. Remaining gap = $1,000 − $506.1276 = $493.8724. Divide by FVIFA(4%, 6) = [(1.04)^6 − 1]/0.04 = 6.632975.',
          formulaLatex: 'PMT_{\\text{semi}} = \\frac{\\$1,000 - \\$400(1.04)^6}{6.632975} = \\frac{\\$493.8724}{6.632975} = \\$74.46',
          result: '$74.46',
        },
        {
          label: 'Part g: Semiannual Account EFF% / EAR (and APR = 8%)',
          detail: 'Apply EFF% = (1 + 0.08/2)^2 − 1 = (1.04)^2 − 1 = 1.0816 − 1 = 8.16%.',
          formulaLatex: '\\text{EFF\\%} = (1.04)^2 - 1 = 8.16\\%',
          result: '8.16%',
        },
      ],
    },
    {
      id: 'tvm_p3',
      title: 'Problems 5-36 & 5-39 · Delayed Nonannual Streams & Inflation Retirement',
      sourceRef: '15e Problems 5-36 & 5-39 (App. B Verified)',
      difficulty: 'Challenge',
      marks: 10,
      prompt:
        '5-36 NONANNUAL COMPOUNDING:\na. You plan to make five deposits of $1,000 each, one every 6 months, with the first payment being made in 6 months. You will then make no more deposits. If the bank pays 6% nominal interest, compounded semiannually, how much will be in your account after 3 years?\nb. One year from today you must make a payment of $4,000. To prepare for this payment, you plan to make two equal quarterly deposits (at the end of Quarters 1 and 2) in a bank that pays 6% nominal interest compounded quarterly. How large must each of the two payments be?\n\n5-39 REQUIRED ANNUITY PAYMENTS: Your father is 50 years old and will retire in 10 years. He expects to live for 25 years after he retires, until he is 85. He wants a fixed retirement income that has the same purchasing power at the time he retires as $50,000 has today. (The real value of his retirement income will decline annually after he retires.) His retirement income will begin the day he retires, 10 years from today, at which time he will receive 24 additional annual payments. Annual inflation is expected to be 4%. He currently has $90,000 saved, and he expects to earn 8% annually on his savings. How much must he save during each of the next 10 years (end-of-year deposits) to meet his retirement goal?',
      parts: [
        { id: 'fv36a', label: 'A. Account balance at Year 3 (5-36a) ($)', unit: '$', expected: 5468.41, tolerance: 2.0, decimals: 2 },
        { id: 'pmt36b', label: 'B. Quarterly deposit at Q1 & Q2 (5-36b) ($)', unit: '$', expected: 1926.87, tolerance: 1.0, decimals: 2 },
        { id: 'pmt39', label: 'C. Annual retirement savings required (5-39) ($)', unit: '$', expected: 45488.06, tolerance: 25.0, decimals: 2 },
      ],
      hints: [
        '5-36a: FVA(3%, 5) = $5,309.14 at Period 5, then compound 1 more half-year × 1.03.',
        '5-36b: Discount $4,000 back from Q4 to Q2 at 1.5%/qtr ($3,882.37), then divide by FVIFA(1.5%, 2) = 2.015.',
        '5-39: Real goal @ 60 = 50,000(1.04)^10 = $74,012.21/yr → 25-yr Annuity Due PV @ 8% at age 60 = $853,268.93 → subtract $90,000(1.08)^10 = $194,303.25 → divide by FVIFA(8%, 10) = 14.48656.',
      ],
      solutionSteps: [
        {
          label: 'Part A (5-36a): Delayed Semiannual Deposits Balance at Year 3',
          detail: 'Use I_PER = 6%/2 = 3% per half-year. Five deposits at Periods 1–5 give FVA at Period 5 = $1,000 × [(1.03)^5 − 1] / 0.03 = $1,000 × 5.309136 = $5,309.14. Because no deposit occurs at Period 6, compound $5,309.136 one more half-year at 3%.',
          formulaLatex: 'FV_6 = \\$5,309.136 \\times 1.03 = \\$5,468.41',
          result: '$5,468.41',
        },
        {
          label: 'Part B (5-36b): Two Quarterly Deposits at Q1 & Q2 for $4,000 at Q4',
          detail: 'Use I_PER = 6%/4 = 1.5% per quarter. First discount the $4,000 due at Q4 back 2 quarters to Q2: $4,000 / (1.015)^2 = $3,882.371. Then divide by FVIFA(1.5%, 2) = 1.015 + 1 = 2.015.',
          formulaLatex: 'PMT = \\frac{\\$4,000 / (1.015)^2}{2.015} = \\frac{\\$3,882.371}{2.015} = \\$1,926.87',
          result: '$1,926.87',
        },
        {
          label: 'Part C (5-39): Inflation-Adjusted 25-Yr Retirement Savings Plan',
          detail: '1) First retirement check at age 60 (t = 10) = $50,000(1.04)^10 = $74,012.21. 2) Because payments start AT age 60 (25 payments total → Annuity Due!), nest egg needed at age 60 = $74,012.21 × PVIFA(8%, 25) × 1.08 = $74,012.21 × 10.674776 × 1.08 = $853,268.93. 3) Subtract existing $90k compounded 10 yrs: $90,000(1.08)^10 = $194,303.25 → shortfall = $658,965.68. 4) Divide by FVIFA(8%, 10) = 14.486562.',
          formulaLatex: 'PMT = \\frac{\\$853,268.93 - \\$194,303.25}{14.486562} = \\frac{\\$658,965.68}{14.486562} = \\$45,488.06',
          result: '$45,488.06',
        },
      ],
    },
    {
      id: 'tvm_p4',
      title: 'Retirement Accumulation, Drawdown & NFL Contract Comparison',
      sourceRef: 'Brigham & Houston 15e, Ch. 5 · Problems 5-19 & 5-20',
      difficulty: 'Exam Level',
      marks: 18,
      prompt:
        '5-19 FUTURE VALUE OF AN ANNUITY: Your client is 26 years old. She wants to begin saving for retirement, with the first payment to come one year from now. She can save $8,000 per year, and you advise her to invest it in the stock market, which you expect to provide an average return of 10% in the future.\na. If she follows your advice, how much money will she have at 65?\nb. How much will she have at 70?\nc. She expects to live for 20 years if she retires at 65 and for 15 years if she retires at 70. If her investments continue to earn the same rate, how much will she be able to withdraw at the end of each year after retirement at each retirement age?\n\n5-20 PV OF A CASH FLOW STREAM: A rookie quarterback is negotiating his first NFL contract. His opportunity cost is 7%. He has been offered three possible 4-year contracts. Payments are guaranteed, and they would be made at the end of each year. Terms of each contract are shown in the table below. As his adviser, which contract would you recommend that he accept?',
      givenTable: {
        headers: ['Contract', 'Year 1', 'Year 2', 'Year 3', 'Year 4'],
        rows: [
          ['Contract 1', '$3,000,000', '$3,000,000', '$3,000,000', '$3,000,000'],
          ['Contract 2', '$2,000,000', '$3,000,000', '$4,500,000', '$5,500,000'],
          ['Contract 3', '$7,000,000', '$1,000,000', '$1,000,000', '$1,000,000'],
        ],
      },
      parts: [
        { id: 'tvm_p4_a', label: '5-19: Balance at age 65 (39 yrs)', unit: '$', expected: 3211582.22, tolerance: 250, decimals: 2 },
        { id: 'tvm_p4_b', label: '5-19: Balance at age 70 (44 yrs)', unit: '$', expected: 5221126.09, tolerance: 350, decimals: 2 },
        { id: 'tvm_p4_c', label: '5-19: 20-yr annual withdrawal (retire 65)', unit: '$', expected: 377231.24, tolerance: 100, decimals: 2 },
        { id: 'tvm_p4_d', label: '5-19: 15-yr annual withdrawal (retire 70)', unit: '$', expected: 686441.17, tolerance: 150, decimals: 2 },
        { id: 'tvm_p4_e', label: '5-20: Contract 2 Present Value @ 7%', unit: '$', expected: 12358739.18, tolerance: 500, decimals: 2 },
      ],
      hints: [
        '5-19: FV_65 = 8,000 × [(1.10^39 - 1) / 0.10]. Then PMT = PV ÷ [(1 - (1 + r)^-N) / r].',
        '5-20: Discount Contract 2 uneven CFs individually: 2M/1.07 + 3M/1.07^2 + 4.5M/1.07^3 + 5.5M/1.07^4.',
      ],
      manualFormula: 'FVA = PMT × [(1+r)^N − 1]/r; PV = Σ CF_t / (1+r)^t',
      solutionSteps: [
        {
          label: 'Part a (5-19a): Retirement Balance at Age 65 (N = 39 Years @ 10%)',
          detail: 'From age 26 to 65 is N = 39 end-of-year deposits of $8,000. Compute FVIFA(10%, 39) = [(1.10)^39 − 1] / 0.10 = (41.144778 − 1) / 0.10 = 401.44778.',
          formulaLatex: 'FV_{39} = \\$8,000 \\times 401.44778 = \\$3,211,582.22',
          result: '$3,211,582.22',
        },
        {
          label: 'Part b (5-19b): Retirement Balance at Age 70 (N = 44 Years @ 10%)',
          detail: 'Continuing 5 more years to age 70 gives N = 44 deposits. Compute FVIFA(10%, 44) = [(1.10)^44 − 1] / 0.10 = 652.64076.',
          formulaLatex: 'FV_{44} = \\$8,000 \\times 652.64076 = \\$5,221,126.09',
          result: '$5,221,126.09',
        },
        {
          label: 'Part c1 (5-19c): Annual 20-Year Withdrawal Starting at Age 65',
          detail: 'Divide the $3,211,582.22 nest egg by PVIFA(10%, 20) = [1 − (1.10)^−20] / 0.10 = 8.513564.',
          formulaLatex: 'PMT_{20} = \\frac{\\$3,211,582.22}{8.513564} = \\$377,231.24',
          result: '$377,231.24',
        },
        {
          label: 'Part c2 (5-19c): Annual 15-Year Withdrawal Starting at Age 70',
          detail: 'Divide the $5,221,126.09 nest egg by PVIFA(10%, 15) = [1 − (1.10)^−15] / 0.10 = 7.606080.',
          formulaLatex: 'PMT_{15} = \\frac{\\$5,221,126.09}{7.606080} = \\$686,441.17',
          result: '$686,441.17',
        },
        {
          label: 'Part d (5-20): NFL Contract 2 Present Value at 7%',
          detail: 'Discount Contract 2 uneven cash flows term-by-term: 2,000,000/1.07 = $1,869,158.88; 3,000,000/1.07^2 = $2,620,316.19; 4,500,000/1.07^3 = $3,673,340.44; 5,500,000/1.07^4 = $4,195,923.67. Sum = $12,358,739.18 (beats Contract 1 = $10,161,633.77 and Contract 3 = $9,137,802.21).',
          formulaLatex: 'PV_{\\text{C2}} = \\frac{2\\text{M}}{1.07} + \\frac{3\\text{M}}{1.07^2} + \\frac{4.5\\text{M}}{1.07^3} + \\frac{5.5\\text{M}}{1.07^4} = \\$12,358,739.18',
          result: '$12,358,739.18',
        },
      ],
    },
    {
      id: 'tvm_p5',
      title: 'Nonannual Annuity Compounding & Auto Loan Maximum Price',
      sourceRef: 'Brigham & Houston 15e, Ch. 5 · Problems 5-25 & 5-26',
      difficulty: 'Core',
      marks: 14,
      prompt:
        '5-25 FUTURE VALUE OF AN ANNUITY: Find the future values of the following ordinary annuities:\na. FV of $400 paid each 6 months for 5 years at a nominal rate of 12% compounded semiannually\nb. FV of $200 paid each 3 months for 5 years at a nominal rate of 12% compounded quarterly\nc. These annuities receive the same amount of cash during the 5-year period and earn interest at the same nominal rate, yet the annuity in part b ends up larger than the one in part a. Why does this occur?\n\n5-26 PV AND LOAN ELIGIBILITY: You have saved $4,000 for a down payment on a new car. The largest monthly payment you can afford is $350. The loan will have a 12% APR based on end-of-month payments. What is the most expensive car you can afford if you finance it for 48 months? For 60 months?',
      parts: [
        { id: 'tvm_p5_a', label: '5-25: FV of $400 semiannual (5 yrs)', unit: '$', expected: 5272.32, tolerance: 2, decimals: 2 },
        { id: 'tvm_p5_b', label: '5-25: FV of $200 quarterly (5 yrs)', unit: '$', expected: 5374.07, tolerance: 2, decimals: 2 },
        { id: 'tvm_p5_c', label: '5-26: Max car price (48-mo loan + $4k down)', unit: '$', expected: 17290.89, tolerance: 5, decimals: 2 },
        { id: 'tvm_p5_d', label: '5-26: Max car price (60-mo loan + $4k down)', unit: '$', expected: 19734.26, tolerance: 5, decimals: 2 },
      ],
      hints: [
        '5-25: Match i_PER = r_NOM/m and N_total = m × T: 6% for 10 periods vs. 3% for 20 periods.',
        '5-26: Add your $4,000 down payment to PV(350, 1%/mo, 48 or 60 months).',
      ],
      manualFormula: 'Max Price = Down + PMT × [1 − (1 + r/12)^(−N)] / (r/12)',
      solutionSteps: [
        {
          label: 'Part a (5-25a): $400 Semiannual Ordinary Annuity FV (5 Yrs @ 12%)',
          detail: 'Set I_PER = 12% / 2 = 6% and N = 5 × 2 = 10 periods. Compute FVIFA(6%, 10) = [(1.06)^10 − 1] / 0.06 = 13.180795.',
          formulaLatex: 'FV_{\\text{semi}} = \\$400 \\times 13.180795 = \\$5,272.32',
          result: '$5,272.32',
        },
        {
          label: 'Part b (5-25b): $200 Quarterly Ordinary Annuity FV (5 Yrs @ 12%)',
          detail: 'Set I_PER = 12% / 4 = 3% and N = 5 × 4 = 20 periods. Compute FVIFA(3%, 20) = [(1.03)^20 − 1] / 0.03 = 26.870374.',
          formulaLatex: 'FV_{\\text{qtr}} = \\$200 \\times 26.870374 = \\$5,374.07',
          result: '$5,374.07',
        },
        {
          label: 'Part c (5-26): Max Car Price With 48-Month Loan + $4,000 Down',
          detail: 'Use monthly rate I_PER = 12%/12 = 1% and N = 48 months. PVIFA(1%, 48) = [1 − (1.01)^−48] / 0.01 = 37.973959 → Loan PV = $350 × 37.973959 = $13,290.89. Add $4,000 down payment.',
          formulaLatex: '\\text{Max Price}_{48} = \\$4,000 + \\$350(37.973959) = \\$4,000 + \\$13,290.89 = \\$17,290.89',
          result: '$17,290.89',
        },
        {
          label: 'Part d (5-26): Max Car Price With 60-Month Loan + $4,000 Down',
          detail: 'With N = 60 months at 1%/month: PVIFA(1%, 60) = [1 − (1.01)^−60] / 0.01 = 44.955038 → Loan PV = $350 × 44.955038 = $15,734.26. Add $4,000 down payment.',
          formulaLatex: '\\text{Max Price}_{60} = \\$4,000 + \\$350(44.955038) = \\$4,000 + \\$15,734.26 = \\$19,734.26',
          result: '$19,734.26',
        },
      ],
    },
    {
      id: 'tvm_p6',
      title: 'Lottery Payout Comparison, Daily EAR & Fractional-Year Compounding',
      sourceRef: 'Brigham & Houston 15e, Ch. 5 · Problems 5-21, 5-27 & 5-29',
      difficulty: 'Exam Level',
      marks: 16,
      prompt:
        '5-21 EVALUATING LUMP SUMS AND ANNUITIES: Kristina just won the lottery, and she must choose among three award options. She can elect to receive a lump sum today of $62 million, to receive 10 end-of-year payments of $9.5 million, or to receive 30 end-of-year payments of $5.6 million.\na. If she thinks she can earn 7% annually, which should she choose?\nb. If she expects to earn 8% annually, which is the best choice?\nc. If she expects to earn 9% annually, which option would you recommend?\nd. Explain how interest rates influence her choice.\n\n5-27 EFFECTIVE VERSUS NOMINAL INTEREST RATES: Bank A pays 2% interest compounded annually on deposits, while Bank B pays 1.75% compounded daily.\na. Based on the EAR (or EFF%), which bank should you use?\nb. Could your choice of banks be influenced by the fact that you might want to withdraw your funds during the year as opposed to at the end of the year? Assume that your funds must be left on deposit during an entire compounding period in order to receive any interest.\n\n5-29 BUILDING CREDIT COST INTO PRICES: Your firm sells for cash only, but it is thinking of offering credit, allowing customers 90 days to pay. Customers understand the time value of money, so they would all wait and pay on the 90th day. To carry these receivables, you would have to borrow funds from your bank at a nominal 9%, daily compounding based on a 360-day year. You want to increase your base prices by exactly enough to offset your bank interest cost. To the closest whole percentage point, by how much should you raise your product prices?',
      parts: [
        { id: 'tvm_p6_a', label: '5-21: PV of $9.5M × 10 yrs (Ordinary @ 7%)', unit: '$', expected: 66724024.64, tolerance: 500, decimals: 2 },
        { id: 'tvm_p6_b', label: '5-21: PV of $5.6M × 30 yrs (Ordinary @ 7%)', unit: '$', expected: 69490630.63, tolerance: 500, decimals: 2 },
        { id: 'tvm_p6_c', label: '5-27: Bank B Effective Annual Rate (EFF%)', unit: '%', expected: 1.7654, tolerance: 0.01, decimals: 4 },
        { id: 'tvm_p6_d', label: '5-29: 90-day effective interest rate', unit: '%', expected: 2.28, tolerance: 0.02, decimals: 2 },
      ],
      hints: [
        '5-21: Both options are end-of-year Ordinary Annuities: PMT × [(1 − (1.07)^−N) / 0.07].',
        '5-29: Daily periodic rate = 0.09 / 360 = 0.00025; compound for 90 days: (1.00025)^90 − 1.',
      ],
      manualFormula: 'PVA = PMT × [1 − (1+r)^(−N)]/r; r_90d = (1 + 0.09/360)^90 − 1',
      solutionSteps: [
        {
          label: 'Part a (5-21): Present Value of $9.5M × 10 Years Ordinary Annuity at 7%',
          detail: 'Compute PVIFA(7%, 10) = [1 − (1.07)^−10] / 0.07 = 7.0235815. Multiply by $9,500,000.',
          formulaLatex: 'PV_{10} = \\$9,500,000 \\times 7.0235815 = \\$66,724,024.64',
          result: '$66,724,024.64',
        },
        {
          label: 'Part b (5-21): Present Value of $5.6M × 30 Years Ordinary Annuity at 7%',
          detail: 'Compute PVIFA(7%, 30) = [1 − (1.07)^−30] / 0.07 = 12.4090412. Multiply by $5,600,000 (beats both $62M lump sum and $66.72M 10-yr option at 7%).',
          formulaLatex: 'PV_{30} = \\$5,600,000 \\times 12.4090412 = \\$69,490,630.63',
          result: '$69,490,630.63',
        },
        {
          label: 'Part c (5-27): Bank B Daily Compounding Effective Annual Rate (EFF%)',
          detail: 'Apply EFF% = (1 + I_NOM / 365)^365 − 1 with I_NOM = 0.0175: (1 + 0.0175/365)^365 − 1 = (1.000047945)^365 − 1 = 1.7654% (still less than Bank A’s 2.00% annual!).',
          formulaLatex: '\\text{EFF\\%}_B = \\left(1 + \\frac{0.0175}{365}\\right)^{365} - 1 = 1.7654\\%',
          result: '1.7654%',
        },
        {
          label: 'Part d (5-29): 90-Day Credit Price Increase (%)',
          detail: 'Daily rate (360-day year) = 0.09 / 360 = 0.00025. Compound 90 days: (1.00025)^90 − 1 = 1.022752 − 1 = 2.2752% ≈ 2.28% (2% rounded to nearest whole percentage point).',
          formulaLatex: 'r_{90\\text{d}} = \\left(1 + \\frac{0.09}{360}\\right)^{90} - 1 = (1.00025)^{90} - 1 = 2.28\\%',
          result: '2.28%',
        },
      ],
    },
    {
      id: 'tvm_p7',
      title: 'Twin Millionaires (Solve for Age) & 6-Year Fund Target',
      sourceRef: 'Brigham & Houston 15e, Ch. 5 · Problems 5-30 & 5-32',
      difficulty: 'Challenge',
      marks: 18,
      prompt:
        '5-30 REACHING A FINANCIAL GOAL: Allison and Leslie, who are twins, just received $10,000 each for their 25th birthday. They both have aspirations to become millionaires. Each plans to make a $5,000 annual contribution to her “early retirement fund” on her birthday, beginning a year from today. Allison opened an account with the Safety First Bond Fund, a mutual fund that invests in high-quality bonds whose investors have earned 8% per year in the past. Leslie invested in the New Issue Bio-Tech Fund, which invests in small, newly issued bio-tech stocks and whose investors have earned an average of 13% per year in the fund’s relatively short history.\na. If the two women’s funds earn the same returns in the future as in the past, how old will each be when she becomes a millionaire?\nb. How large would Allison’s annual contributions have to be for her to become a millionaire at the same age as Leslie, assuming their expected returns are realized?\nc. Is it rational or irrational for Allison to invest in the bond fund rather than in stocks?\n\n5-32 REACHING A FINANCIAL GOAL: Six years from today you need $10,000. You plan to deposit $1,500 annually, with the first payment to be made a year from today, in an account that pays a 5% effective annual rate. Your last deposit, which will occur at the end of Year 6, will be for less than $1,500 if less is needed to reach $10,000. How large will your last payment be?',
      parts: [
        { id: 'tvm_p7_a', label: '5-30: Allison age at $1,000,000', unit: 'yrs', expected: 59.89, tolerance: 0.05, decimals: 2 },
        { id: 'tvm_p7_b', label: '5-30: Leslie age at $1,000,000', unit: 'yrs', expected: 50.08, tolerance: 0.05, decimals: 2 },
        { id: 'tvm_p7_c', label: '5-30: Allison annual PMT to tie Leslie', unit: '$', expected: 12649.64, tolerance: 15, decimals: 2 },
        { id: 'tvm_p7_d', label: '5-32: Required Year-6 final deposit', unit: '$', expected: 1297.13, tolerance: 2, decimals: 2 },
      ],
      hints: [
        '5-30: Use the TVM logarithm formula: (1+r)^N = [FV×r + PMT] / [PV×r + PMT], then N = ln(...)/ln(1+r). Add 25 to N.',
        '5-32: Compound the 5 deposits of $1,500 one extra year to t=6: FV_5 × 1.05, then subtract from $10,000.',
      ],
      manualFormula: 'N = ln((FV·r + PMT)/(PV·r + PMT)) / ln(1+r); Deposit_6 = 10,000 − FV_5(1.05)',
      solutionSteps: [
        {
          label: 'Part a (5-30a): Allison Age at $1,000,000 (8% Return)',
          detail: 'Use TVM log formula: (1 + r)^N = (FV·r + PMT) / (PV·r + PMT) = (1,000,000×0.08 + 5,000) / (10,000×0.08 + 5,000) = 85,000 / 5,800 = 14.655172. Take natural logs: N = ln(14.655172) / ln(1.08) = 2.68479 / 0.076961 = 34.89 years. Add starting age 25 → 25 + 34.89 = 59.89 years old.',
          formulaLatex: 'N_A = \\frac{\\ln(85,000 / 5,800)}{\\ln(1.08)} = 34.89\\text{ yrs} \\implies \\text{Age} = 25 + 34.89 = 59.89',
          result: '59.89 yrs',
        },
        {
          label: 'Part b (5-30a): Leslie Age at $1,000,000 (13% Return)',
          detail: 'Compute (1.13)^N = (1,000,000×0.13 + 5,000) / (10,000×0.13 + 5,000) = 135,000 / 6,300 = 21.428571. Take natural logs: N = ln(21.428571) / ln(1.13) = 3.06472 / 0.122218 = 25.08 years. Add starting age 25 → 25 + 25.08 = 50.08 years old.',
          formulaLatex: 'N_L = \\frac{\\ln(135,000 / 6,300)}{\\ln(1.13)} = 25.08\\text{ yrs} \\implies \\text{Age} = 25 + 25.08 = 50.08',
          result: '50.08 yrs',
        },
        {
          label: 'Part c (5-30b): Allison Annual PMT to Reach $1M at Age 50.08 (N = 25.0759)',
          detail: 'At 8% over N = 25.0759 yrs, Allison’s initial $10,000 grows to $10,000(1.08)^25.0759 = $68,895.00, leaving $1,000,000 − $68,895 = $931,105.00 to fund via annuity deposits. Divide by FVIFA(8%, 25.0759) = [(1.08)^25.0759 − 1]/0.08 = 73.6187.',
          formulaLatex: 'PMT_A = \\frac{\\$1,000,000 - \\$10,000(1.08)^{25.0759}}{[(1.08)^{25.0759} - 1]/0.08} = \\frac{\\$931,105}{73.6187} = \\$12,649.64',
          result: '$12,649.64',
        },
        {
          label: 'Part d (5-32): Required Year-6 Final Deposit for $10,000 Goal',
          detail: 'First 5 deposits of $1,500 (t = 1..5) accumulate at t = 5 to $1,500 × FVIFA(5%, 5) = $1,500 × 5.525631 = $8,288.45. Compound that balance 1 more year to t = 6 at 5%: $8,288.447 × 1.05 = $8,702.87. Subtract from $10,000.',
          formulaLatex: '\\text{Deposit}_6 = \\$10,000 - \\$8,288.45(1.05) = \\$10,000 - \\$8,702.87 = \\$1,297.13',
          result: '$1,297.13',
        },
      ],
    },
    {
      id: 'tvm_p8',
      title: 'Seller-Financing Balloon Mortgage & Credit Card Payoff',
      sourceRef: 'Brigham & Houston 15e, Ch. 5 · Problems 5-35 & 5-37',
      difficulty: 'Exam Level',
      marks: 15,
      prompt:
        '5-35 AMORTIZATION SCHEDULE WITH A BALLOON PAYMENT: You want to buy a house that costs $140,000. You have $14,000 for a down payment, but your credit is such that mortgage companies will not lend you the required $126,000. However, the realtor persuades the seller to take a $126,000 mortgage (called a seller take-back mortgage) at a rate of 5%, provided the loan is paid off in full in 3 years. You expect to inherit $140,000 in 3 years, but right now all you have is $14,000, and you can afford to make payments of no more than $22,000 per year given your salary. (The loan would call for monthly payments, but assume end-of-year annual payments to simplify things.)\na. If the loan was amortized over 3 years, how large would each annual payment be? Could you afford those payments?\nb. If the loan was amortized over 30 years, what would each payment be? Could you afford those payments?\nc. To satisfy the seller, the 30-year mortgage loan would be written as a balloon note, which means that at the end of the third year, you would have to make the regular payment plus the remaining balance on the loan. What would the loan balance be at the end of Year 3, and what would the balloon payment be?\n\n5-37 PAYING OFF CREDIT CARDS: Simon recently received a credit card with an 18% nominal interest rate. With the card, he purchased an Apple iPhone 7 for $372.71. The minimum payment on the card is only $10 per month.\na. If Simon makes the minimum monthly payment and makes no other charges, how many months will it be before he pays off the card? Round to the nearest month.\nb. If Simon makes monthly payments of $35, how many months will it be before he pays off the debt? Round to the nearest month.\nc. How much more in total payments will Simon make under the $10-a-month plan than under the $35-a-month plan? Make sure you use three decimal places for N.',
      parts: [
        { id: 'tvm_p8_a', label: '5-35a: 3-year amortized annual PMT', unit: '$', expected: 46268.28, tolerance: 10, decimals: 2 },
        { id: 'tvm_p8_b', label: '5-35b: 30-year amortized annual PMT', unit: '$', expected: 8196.48, tolerance: 5, decimals: 2 },
        { id: 'tvm_p8_c', label: '5-35c: Total Year-3 balloon payment (PMT + ending balance)', unit: '$', expected: 128217.83, tolerance: 25, decimals: 2 },
        { id: 'tvm_p8_d', label: '5-37a: Months to pay off at $10/mo (rounded)', unit: 'mos', expected: 55, tolerance: 0.4, decimals: 0 },
        { id: 'tvm_p8_e', label: '5-37b: Months to pay off at $35/mo (rounded)', unit: 'mos', expected: 12, tolerance: 0.4, decimals: 0 },
        { id: 'tvm_p8_f', label: '5-37c: Extra total payments ($10 vs. $35 plan)', unit: '$', expected: 140.88, tolerance: 0.5, decimals: 2 },
      ],
      hints: [
        '5-35c: After 3 payments on the 30-year schedule, ending balance is $120,021.34; add $8,196.48 Year-3 payment = $128,217.83.',
        '5-37: Monthly rate r = 0.18 / 12 = 1.5%. N = −ln(1 − PV·r / PMT) / ln(1 + r). Keep 3 decimals for part c: N_10 = 54.999 and N_35 = 11.689.',
      ],
      manualFormula: 'Bal_3 = PMT_30 × PVIFA(5%, 27); N = −ln(1 − PV·r/PMT) / ln(1+r)',
      solutionSteps: [
        {
          label: 'Part 5-35a: 3-Year Amortized Annual Payment ($126,000 @ 5%)',
          detail: 'Compute PVIFA(5%, 3) = [1 − (1.05)^−3] / 0.05 = 2.723248. Divide $126,000 by 2.723248 (> $22,000 max budget, so unaffordable).',
          formulaLatex: 'PMT_3 = \\frac{\\$126,000}{2.723248} = \\$46,268.28',
          result: '$46,268.28',
        },
        {
          label: 'Part 5-35b: 30-Year Amortized Annual Payment ($126,000 @ 5%)',
          detail: 'Compute PVIFA(5%, 30) = [1 − (1.05)^−30] / 0.05 = 15.372451. Divide $126,000 by 15.372451 (≤ $22,000 max budget, so affordable).',
          formulaLatex: 'PMT_{30} = \\frac{\\$126,000}{15.372451} = \\$8,196.48',
          result: '$8,196.48',
        },
        {
          label: 'Part 5-35c: Total Year-3 Balloon Payment (Regular PMT + Ending Balance)',
          detail: 'After paying 3 of 30 payments, 27 payments remain. Unpaid balance at end of Year 3 = $8,196.48 × PVIFA(5%, 27) = $8,196.48 × 14.64303 = $120,021.34. Add the regular Year-3 payment ($8,196.48) due at t = 3.',
          formulaLatex: '\\text{Balloon}_3 = \\$8,196.48 + \\$8,196.48\\text{PVIFA}(5\\%, 27) = \\$8,196.48 + \\$120,021.34 = \\$128,217.83',
          result: '$128,217.83',
        },
        {
          label: 'Part 5-37a: Months to Pay Off $372.71 at $10/Month (18% APR)',
          detail: 'Monthly rate r = 18% / 12 = 1.5% (0.015). Solve N = −ln(1 − PV·r / PMT) / ln(1 + r) = −ln(1 − 372.71×0.015 / 10) / ln(1.015) = −ln(0.440935) / 0.0148886 = 54.999 months ≈ 55 months.',
          formulaLatex: 'N_{10} = \\frac{-\\ln(1 - 372.71(0.015)/10)}{\\ln(1.015)} = 54.999 \\approx 55\\text{ mos}',
          result: '55 mos',
        },
        {
          label: 'Part 5-37b: Months to Pay Off $372.71 at $35/Month (18% APR)',
          detail: 'With PMT = $35/mo and r = 0.015: N = −ln(1 − 372.71×0.015 / 35) / ln(1.015) = −ln(0.840267) / 0.0148886 = 11.689 months ≈ 12 months.',
          formulaLatex: 'N_{35} = \\frac{-\\ln(1 - 372.71(0.015)/35)}{\\ln(1.015)} = 11.689 \\approx 12\\text{ mos}',
          result: '12 mos',
        },
        {
          label: 'Part 5-37c: Extra Total Payments ($10 Plan vs. $35 Plan)',
          detail: 'Multiply exact 3-decimal N by each monthly payment: $10 plan pays 54.999 × $10 = $549.99; $35 plan pays 11.689 × $35 = $409.115. Subtract: $549.99 − $409.115 = $140.88.',
          formulaLatex: '\\Delta\\text{Paid} = (54.999 \\times \\$10) - (11.689 \\times \\$35) = \\$549.99 - \\$409.115 = \\$140.88',
          result: '$140.88',
        },
      ],
    },
    {
      id: 'tvm_p9',
      title: 'Lawsuit Settlement Multi-Date Compounding & Escalating Wages',
      sourceRef: 'Brigham & Houston 15e, Ch. 5 · Problem 5-38 (App. B Verified)',
      difficulty: 'Challenge',
      marks: 18,
      prompt:
        '5-38 PV AND A LAWSUIT SETTLEMENT: It is now December 31, 2017 (t = 0), and a jury just found in favor of a woman who sued the city for injuries sustained in a January 2016 accident. She requested recovery of lost wages plus $300,000 for pain and suffering plus $60,000 for legal expenses. Her doctor testified that she has been unable to work since the accident and that she will not be able to work in the future. She is now 62, and the jury decided that she would have worked for another 3 years. She was scheduled to have earned $36,000 in 2016. (To simplify this problem, assume that the entire annual salary amount would have been received on December 31, 2016.) Her employer testified that she probably would have received raises of 3% per year. The actual payment for the jury award will be made on December 31, 2018. The judge stipulated that all dollar amounts are to be adjusted to a present value basis on December 31, 2018, using an 8% annual interest rate and using compound, not simple, interest. Furthermore, he stipulated that the pain and suffering and legal expenses should be based on a December 31, 2017, date. How large a check must the city write on December 31, 2018?',
      parts: [
        { id: 'tvm_p9_a', label: '5-38: Dec 31, 2018 value of 5 yrs lost wages', unit: '$', expected: 191391.36, tolerance: 50, decimals: 2 },
        { id: 'tvm_p9_b', label: '5-38: Dec 31, 2018 value of pain & legal ($360k)', unit: '$', expected: 388800.00, tolerance: 10, decimals: 2 },
        { id: 'tvm_p9_c', label: '5-38: Total jury award check on Dec 31, 2018', unit: '$', expected: 580191.36, tolerance: 60, decimals: 2 },
      ],
      hints: [
        'Anchor EVERY cash flow to Dec 31, 2018: 2016 ($36k) compounds +2 yrs; 2017 ($37,080) compounds +1 yr; 2018 ($38,192.40) sits at 0 yrs; 2019 ($39,338.17) discounts -1 yr; 2020 ($40,518.32) discounts -2 yrs!',
        'Do NOT forget to compound the $360,000 pain + legal award from Dec 31, 2017 forward 1 year to Dec 31, 2018: $360,000 × 1.08.',
      ],
      manualFormula: 'Check_{2018} = Σ W_t (1.08)^{2018−t} + ($300k + $60k)(1.08)',
      solutionSteps: [
        {
          label: 'Part a: Dec 31, 2018 Value of All 5 Years of Lost Wages (2016–2020)',
          detail: 'Grow $36,000 salary by 3%/yr: 2016 = $36,000; 2017 = $37,080; 2018 = $38,192.40; 2019 = $39,338.17; 2020 = $40,518.32. Shift EVERY year to the Dec 31, 2018 payout date at 8%: 36,000(1.08)^2 = $41,990.40; 37,080(1.08)^1 = $40,046.40; 38,192.40(1.08)^0 = $38,192.40; 39,338.17/(1.08)^1 = $36,424.23; 40,518.32/(1.08)^2 = $34,737.93. Sum all 5 terms.',
          formulaLatex: 'PV_{2018}(\\text{Wages}) = 41,990.40 + 40,046.40 + 38,192.40 + 36,424.23 + 34,737.93 = \\$191,391.36',
          result: '$191,391.36',
        },
        {
          label: 'Part b: Dec 31, 2018 Value of Pain/Suffering + Legal Fees ($360k @ 12/31/17)',
          detail: 'Because pain ($300,000) and legal ($60,000) are valued on Dec 31, 2017, compound $360,000 forward 1 year at 8% to the Dec 31, 2018 payment date.',
          formulaLatex: 'FV_{2018}(\\text{Pain + Legal}) = (\\$300,000 + \\$60,000)(1.08) = \\$388,800.00',
          result: '$388,800.00',
        },
        {
          label: 'Part c: Total Jury Award Check Written on Dec 31, 2018',
          detail: 'Add the Dec 31, 2018 value of lost wages ($191,391.36) and the compounded pain/legal award ($388,800.00).',
          formulaLatex: '\\text{Total Check} = \\$191,391.36 + \\$388,800.00 = \\$580,191.36',
          result: '$580,191.36',
        },
      ],
    },
    {
      id: 'tvm_p10',
      title: 'Comprehensive 5-Bank EAR, Annuity-Due Deposits & 4-Year Amortization',
      sourceRef: 'Brigham & Houston 15e, Ch. 5 · Comprehensive Problem 5-41(f, g, i, k, l)',
      difficulty: 'Challenge',
      marks: 18,
      prompt:
        '5-41 TIME VALUE OF MONEY (Comprehensive/Spreadsheet Problem — Parts f, g, i, k, l): Answer the following questions:\nf. Find the PV of an ordinary annuity that pays $1,000 each of the next 5 years if the interest rate is 15%. What is the annuity’s FV?\ng. How will the PV and FV of the annuity in part f change if it is an annuity due?\ni. What will the annual payments be for an ordinary annuity for 10 years with a PV of $1,000 if the interest rate is 8%? What will the payments be if this is an annuity due?\nk. Five banks offer nominal rates of 6% on deposits, but A pays interest annually, B pays semiannually, C pays quarterly, D pays monthly, and E pays daily.\n  1. What effective annual rate does each bank pay? If you deposit $5,000 in each bank today, how much will you have in each bank at the end of 1 year? 2 years?\n  3. Suppose you don’t have the $5,000 but need it at the end of 1 year. You plan to make a series of deposits—annually for A, semiannually for B, quarterly for C, monthly for D, and daily for E—with payments beginning today. How large must the payments be to each bank?\nl. Suppose you borrow $15,000. The loan’s annual interest rate is 8%, and it requires four equal end-of-year payments. Set up an amortization schedule that shows the annual payments, interest payments, principal repayments, and beginning and ending loan balances. (Report Year-2 Interest below.)',
      parts: [
        { id: 'tvm_p10_a', label: '5-41g: 5-yr $1,000 @ 15% Annuity Due PV', unit: '$', expected: 3854.98, tolerance: 2, decimals: 2 },
        { id: 'tvm_p10_b', label: '5-41g: 5-yr $1,000 @ 15% Annuity Due FV', unit: '$', expected: 7753.74, tolerance: 3, decimals: 2 },
        { id: 'tvm_p10_c', label: '5-41i: 10-yr $1,000 @ 8% Annuity Due PMT', unit: '$', expected: 137.99, tolerance: 0.25, decimals: 2 },
        { id: 'tvm_p10_d', label: '5-41k: Bank E (6% daily) 2-yr FV of $5,000', unit: '$', expected: 5637.43, tolerance: 2, decimals: 2 },
        { id: 'tvm_p10_e', label: '5-41k3: Bank D monthly due deposit for $5,000', unit: '$', expected: 403.32, tolerance: 0.5, decimals: 2 },
        { id: 'tvm_p10_f', label: '5-41l: $15,000 4-yr @ 8% Year-2 Interest', unit: '$', expected: 933.70, tolerance: 0.5, decimals: 2 },
      ],
      hints: [
        '5-41g: Multiply ordinary PVIFA(15%,5) = 3.35216 and FVIFA(15%,5) = 6.74238 by 1.15. For 5-41i due PMT, divide ordinary PMT ($149.03) by 1.08.',
        '5-41k3: r_mo = 0.06/12 = 0.5%, N = 12 → FVIFA_due = [(1.005^12 − 1)/0.005] × 1.005 = 12.3972 → 5,000 / 12.3972.',
        '5-41l: PMT = 15,000 / PVIFA(8%, 4) = $4,528.81 → Yr-1 Int = $1,200 → Yr-1 End Bal = $11,671.19 → Yr-2 Int = 0.08 × 11,671.19 = $933.70.',
      ],
      manualFormula: 'PMT_due = Goal / [FVIFA(r,N)(1+r)]; Int_2 = r × (PV − (PMT − r·PV))',
      solutionSteps: [
        {
          label: 'Part 5-41g1: 5-Year $1,000 Annuity Due PV at 15%',
          detail: 'First compute Ordinary PV: $1,000 × PVIFA(15%, 5) = $1,000 × [1 − (1.15)^−5]/0.15 = $3,352.155. Multiply by (1 + 0.15) = 1.15 for Annuity Due.',
          formulaLatex: 'PVA_{\\text{due}} = \\$3,352.155 \\times 1.15 = \\$3,854.98',
          result: '$3,854.98',
        },
        {
          label: 'Part 5-41g2: 5-Year $1,000 Annuity Due FV at 15%',
          detail: 'First compute Ordinary FV: $1,000 × FVIFA(15%, 5) = $1,000 × [(1.15)^5 − 1]/0.15 = $6,742.381. Multiply by (1 + 0.15) = 1.15 for Annuity Due.',
          formulaLatex: 'FVA_{\\text{due}} = \\$6,742.381 \\times 1.15 = \\$7,753.74',
          result: '$7,753.74',
        },
        {
          label: 'Part 5-41i: 10-Year $1,000 Annuity Due Payment at 8%',
          detail: 'Compute PVIFA(8%, 10) = [1 − (1.08)^−10]/0.08 = 6.710081 → Ordinary PMT = $1,000 / 6.710081 = $149.03. Because Annuity Due payments occur one period earlier, divide Ordinary PMT by (1.08).',
          formulaLatex: 'PMT_{\\text{due}} = \\frac{\\$1,000}{6.710081 \\times 1.08} = \\frac{\\$149.029}{1.08} = \\$137.99',
          result: '$137.99',
        },
        {
          label: 'Part 5-41k: Bank E (6% Daily Compounding) 2-Year FV of $5,000',
          detail: 'Daily rate = 0.06 / 365 = 0.000164384 over N = 2 × 365 = 730 days.',
          formulaLatex: 'FV_2 = \\$5,000\\left(1 + \\frac{0.06}{365}\\right)^{730} = \\$5,637.43',
          result: '$5,637.43',
        },
        {
          label: 'Part 5-41k3: Bank D (6% Monthly) Annuity Due Deposit for $5,000 in 1 Yr',
          detail: 'Monthly rate = 0.06 / 12 = 0.005 (0.5%) over 12 months. Compute FVIFA_due = [((1.005)^12 − 1)/0.005] × 1.005 = 12.335562 × 1.005 = 12.39724. Divide $5,000 by 12.39724.',
          formulaLatex: 'PMT_D = \\frac{\\$5,000}{12.335562 \\times 1.005} = \\frac{\\$5,000}{12.39724} = \\$403.32',
          result: '$403.32',
        },
        {
          label: 'Part 5-41l: $15,000 4-Year @ 8% Loan — Year-2 Interest',
          detail: 'Annual PMT = $15,000 / PVIFA(8%, 4) = $15,000 / 3.312127 = $4,528.81. Year-1 Int = 8%($15,000) = $1,200.00 → Year-1 Prin = $4,528.81 − $1,200 = $3,328.81 → Year-1 End Bal = $15,000 − $3,328.81 = $11,671.19. Multiply Year-1 End Bal by 8% for Year-2 Interest.',
          formulaLatex: '\\text{Int}_2 = 0.08 \\times \\$11,671.19 = \\$933.70',
          result: '$933.70',
        },
      ],
    },
    {
      id: 'tvm_p11',
      title: 'Integrated Case Retirement Race, Mismatched Semiannual Flows & Solving N / I',
      sourceRef: 'Brigham & Houston 15e, Ch. 5 · Case 5-42(h, l) & Problems 5-5, 5-17',
      difficulty: 'Challenge',
      marks: 18,
      prompt:
        '5-42 TIME VALUE OF MONEY ANALYSIS (Integrated Case: First National Bank — Parts h & l):\nh. A 20-year-old student wants to save $5 a day for her retirement. Every day she places $5 in a drawer. At the end of each year, she invests the accumulated savings ($1,825) in a brokerage account with an expected annual return of 8%.\n  1. If she keeps saving in this manner, how much will she have accumulated at age 65?\n  2. If a 40-year-old investor began saving in this manner, how much would he have at age 65?\n  3. How much would the 40-year-old investor have to save each year to accumulate the same amount at 65 as the 20-year-old investor?\nl. 1. What is the value at the end of Year 3 of the following cash flow stream if interest is 4% compounded semiannually? (Hint: You can use the EAR and treat the cash flows as an ordinary annuity or use the periodic rate and compound the cash flows individually.) [Periods 0, 2, 4, 6: $0, $100, $100, $100]\n  2. What is the PV?\n  3. What would be wrong with your answer to parts (1) and (2) if you used the nominal rate, 4%, rather than the EAR or the periodic rate, I_Nom/2 = 4%/2 = 2%, to solve the problems?\n\n5-5 TIME TO REACH A FINANCIAL GOAL: You have $33,556.25 in a brokerage account, and you plan to deposit an additional $5,000 at the end of every future year until your account totals $220,000. You expect to earn 12% annually on the account. How many years will it take to reach your goal?\n\n5-17 EFFECTIVE INTEREST RATE: You borrow $230,000; the annual loan payments are $20,430.31 for 30 years. What interest rate are you being charged?',
      parts: [
        { id: 'tvm_p11_a', label: '5-42h1: 20-yr-old balance at age 65 (45 yrs)', unit: '$', expected: 705372.75, tolerance: 50, decimals: 2 },
        { id: 'tvm_p11_b', label: '5-42h3: 40-yr-old annual deposit to tie', unit: '$', expected: 9648.64, tolerance: 5, decimals: 2 },
        { id: 'tvm_p11_c', label: '5-42l1: Year-3 FV (annual CFs, 4% semi)', unit: '$', expected: 312.28, tolerance: 0.25, decimals: 2 },
        { id: 'tvm_p11_d', label: '5-42l2: Today PV (annual CFs, 4% semi)', unit: '$', expected: 277.30, tolerance: 0.25, decimals: 2 },
        { id: 'tvm_p11_e', label: '5-5: Years to reach $220,000 goal', unit: 'yrs', expected: 11.00, tolerance: 0.05, decimals: 2 },
        { id: 'tvm_p11_f', label: '5-17: Effective annual loan rate', unit: '%', expected: 8.00, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        '5-42l: Cash flows occur at Periods 2, 4, 6 with 2% per period → compound 100(1.02)^4 + 100(1.02)^2 + 100, OR convert to EAR = 1.02^2 − 1 = 4.04% and use N = 3 annual!',
        '5-5: (1.12)^N = (220,000×0.12 + 5,000) / (33,556.25×0.12 + 5,000) = 31,400 / 9,026.75 = 3.47855 → ln(3.47855)/ln(1.12) = 11.00 yrs.',
      ],
      manualFormula: 'EAR = 1.02^2 − 1 = 4.04%; N = ln[(FV·r+PMT)/(PV·r+PMT)]/ln(1+r)',
      solutionSteps: [
        {
          label: 'Part 5-42h1: 20-Year-Old Balance at Age 65 (N = 45 Years @ 8%)',
          detail: 'She invests $1,825/yr at year-end from age 20 to 65 (45 years). Compute FVIFA(8%, 45) = [(1.08)^45 − 1] / 0.08 = (31.920449 − 1) / 0.08 = 386.50562.',
          formulaLatex: 'FV_{45} = \\$1,825 \\times 386.50562 = \\$705,372.75',
          result: '$705,372.75',
        },
        {
          label: 'Part 5-42h3: 40-Year-Old Annual Deposit to Tie ($705,372.75 in 25 Yrs)',
          detail: 'From age 40 to 65 is N = 25 years. Compute FVIFA(8%, 25) = [(1.08)^25 − 1] / 0.08 = 73.105940. Divide $705,372.75 by 73.105940.',
          formulaLatex: 'PMT_{25} = \\frac{\\$705,372.75}{73.105940} = \\$9,648.64',
          result: '$9,648.64',
        },
        {
          label: 'Part 5-42l1: Year-3 FV of Annual $100 Stream (4% Semiannual)',
          detail: 'Cash flows occur at the end of Years 1, 2, and 3 (Periods 2, 4, and 6). Convert 4% semiannual to EAR = (1.02)^2 − 1 = 4.04% (or compound at 2% per half-year: 100(1.02)^4 + 100(1.02)^2 + 100 = 108.2432 + 104.0400 + 100).',
          formulaLatex: 'FV_3 = \\$100\\left[\\frac{(1.0404)^3 - 1}{0.0404}\\right] = \\$312.28',
          result: '$312.28',
        },
        {
          label: 'Part 5-42l2: Today’s PV of Annual $100 Stream (4% Semiannual)',
          detail: 'Discount the Year-3 FV ($312.2832) back 3 years at EAR = 4.04% (or 6 half-years at 2%): $312.2832 / (1.02)^6 = $312.2832 / 1.126162 = $277.30.',
          formulaLatex: 'PV_0 = \\frac{\\$312.2832}{(1.02)^6} = \\$277.30',
          result: '$277.30',
        },
        {
          label: 'Part 5-5: Years to Reach $220,000 Goal (@ 12%, PV = $33,556.25, PMT = $5,000)',
          detail: 'Use TVM log formula: (1.12)^N = (FV·r + PMT) / (PV·r + PMT) = (220,000×0.12 + 5,000) / (33,556.25×0.12 + 5,000) = 31,400 / 9,026.75 = 3.478550. Take natural logs: ln(3.478550) / ln(1.12) = 1.246615 / 0.113329 = 11.00 years.',
          formulaLatex: 'N = \\frac{\\ln(31,400 / 9,026.75)}{\\ln(1.12)} = 11.00\\text{ yrs}',
          result: '11.00 yrs',
        },
        {
          label: 'Part 5-17: Effective Annual Loan Rate ($230k, 30 Yrs, PMT = $20,430.31)',
          detail: 'Target PVIFA(I, 30) = $230,000 / $20,430.31 = 11.257783. Test I = 8%: [1 − (1.08)^−30] / 0.08 = (1 − 0.099377) / 0.08 = 11.257783 exact match!',
          formulaLatex: '\\text{PVIFA}(I, 30) = \\frac{230,000}{20,430.31} = 11.25778 \\implies I = 8.00\\%',
          result: '8.00%',
        },
      ],
    },
    {
      id: 'tvm_p12',
      title: 'Deep Amortization Shares, Schedule B Tax Interest & Rate Solving',
      sourceRef: 'Brigham & Houston 15e, Ch. 5 · Problems 5-12(c, d), 5-18, 5-22 & 5-34 (App. B Verified)',
      difficulty: 'Exam Level',
      marks: 15,
      prompt:
        '5-12 EFFECTIVE RATE OF INTEREST (Parts c & d): Find the interest rates earned on each of the following:\nc. You borrow $65,000 and promise to pay back $98,319 at the end of 14 years.\nd. You borrow $15,000 and promise to make payments of $4,058.60 at the end of each year for 5 years.\n\n5-22 LOAN AMORTIZATION: Jan sold her house on December 31 and took a $10,000 mortgage as part of the payment. The 10-year mortgage has a 10% nominal interest rate, but it calls for semiannual payments beginning next June 30. Next year Jan must report on Schedule B of her IRS Form 1040 the amount of interest that was included in the two payments she received during the year.\na. What is the dollar amount of each payment Jan receives?\nb. How much interest was included in the first payment? How much repayment of principal was included? How do these values change for the second payment?\nc. How much interest must Jan report on Schedule B for the first year? Will her interest income be the same next year?\nd. If the payments are constant, why does the amount of interest income change over time?\n\n5-34 AMORTIZATION SCHEDULE:\na. Set up an amortization schedule for a $19,000 loan to be repaid in equal installments at the end of each of the next 3 years. The interest rate is 8% compounded annually.\nb. What percentage of the payment represents interest and what percentage represents principal for each of the 3 years? Why do these percentages change over time?',
      parts: [
        { id: 'tvm_p12_a', label: '5-12c: Implied 14-yr lump-sum rate', unit: '%', expected: 3.00, tolerance: 0.05, decimals: 2 },
        { id: 'tvm_p12_b', label: '5-12d: Implied 5-yr annuity loan rate', unit: '%', expected: 11.00, tolerance: 0.1, decimals: 2 },
        { id: 'tvm_p12_c', label: '5-22c: Total Year-1 interest (Pymts 1 + 2)', unit: '$', expected: 984.88, tolerance: 0.5, decimals: 2 },
        { id: 'tvm_p12_d', label: '5-34a: 3-yr $19,000 @ 8% annual PMT', unit: '$', expected: 7372.64, tolerance: 1, decimals: 2 },
        { id: 'tvm_p12_e', label: '5-34b: Year-2 Interest % of PMT', unit: '%', expected: 14.27, tolerance: 0.1, decimals: 2 },
        { id: 'tvm_p12_f', label: '5-34b: Year-3 Principal % of PMT', unit: '%', expected: 92.59, tolerance: 0.1, decimals: 2 },
      ],
      hints: [
        '5-12d: Target PVIFA(r, 5) = 15,000 / 4,058.60 = 3.69586 → test 10% (3.7908) and 11% (3.6959 exact!).',
        '5-22c: Period rate = 5%. Int_1 = $500 → Princ_1 = $302.43 → Bal_1 = $9,697.57 → Int_2 = 0.05(9,697.57) = $484.88 → Sum = $984.88.',
      ],
      manualFormula: 'Int_t / PMT + Princ_t / PMT = 100%; PVIFA(11%, 5) = 3.6959',
      solutionSteps: [
        {
          label: 'Part 5-12c: Implied 14-Year Lump-Sum Interest Rate ($65k → $98,319)',
          detail: 'Apply I = (FV / PV)^(1/N) − 1 with FV = $98,319, PV = $65,000, and N = 14: (98,319 / 65,000)^(1/14) − 1 = (1.5126)^(0.071429) − 1 = 3.00%.',
          formulaLatex: 'I = \\left(\\frac{98,319}{65,000}\\right)^{1/14} - 1 = 3.00\\%',
          result: '3.00%',
        },
        {
          label: 'Part 5-12d: Implied 5-Year Annuity Loan Rate ($15k, PMT = $4,058.60)',
          detail: 'Target PVIFA(I, 5) = $15,000 / $4,058.60 = 3.695856. Test 10%: 3.790787 (too high); test 11%: [1 − (1.11)^−5]/0.11 = 3.695897 → 11.00% exact!',
          formulaLatex: '\\text{PVIFA}(I, 5) = \\frac{15,000}{4,058.60} = 3.6959 \\implies I = 11.00\\%',
          result: '11.00%',
        },
        {
          label: 'Part 5-22c: Year-1 Schedule B Total Interest (Semiannual $10k @ 10% APR)',
          detail: 'Convert to N = 20 half-years, I_PER = 5%. PMT = $10,000 / PVIFA(5%, 20) = $10,000 / 12.46221 = $802.43. Payment 1: Int_1 = 5%($10,000) = $500.00; Prin_1 = $302.43; Bal_1 = $9,697.57. Payment 2: Int_2 = 5%($9,697.57) = $484.88. Sum Int_1 + Int_2.',
          formulaLatex: '\\text{Int}_{\\text{Yr1}} = \\$500.00 + \\$484.88 = \\$984.88',
          result: '$984.88',
        },
        {
          label: 'Part 5-34a: 3-Year $19,000 @ 8% Annual Loan Payment',
          detail: 'Compute PVIFA(8%, 3) = [1 − (1.08)^−3] / 0.08 = 2.577097. Divide $19,000 by 2.577097.',
          formulaLatex: 'PMT = \\frac{\\$19,000}{2.577097} = \\$7,372.64',
          result: '$7,372.64',
        },
        {
          label: 'Part 5-34b (Yr 2): Year-2 Interest % of Payment',
          detail: 'Yr 1: Int_1 = 0.08($19,000) = $1,520.00 → Prin_1 = $7,372.64 − $1,520 = $5,852.64 → EndBal_1 = $13,147.36. Yr 2: Int_2 = 0.08($13,147.36) = $1,051.79 → $1,051.79 / $7,372.64 = 14.27%.',
          formulaLatex: '\\text{Int}_2\\% = \\frac{\\$1,051.79}{\\$7,372.64} = 14.27\\%',
          result: '14.27%',
        },
        {
          label: 'Part 5-34b (Yr 3): Year-3 Principal % of Payment',
          detail: 'Yr 2 Prin = $7,372.64 − $1,051.79 = $6,320.85 → EndBal_2 = $13,147.36 − $6,320.85 = $6,826.52. Yr 3 Int = 0.08($6,826.52) = $546.12 → Prin_3 = $6,826.52 → $6,826.52 / $7,372.64 = 92.59%.',
          formulaLatex: '\\text{Princ}_3\\% = \\frac{\\$6,826.52}{\\$7,372.64} = 92.59\\%',
          result: '92.59%',
        },
      ],
    },
  ],
};
