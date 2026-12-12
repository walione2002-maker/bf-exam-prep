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
      label: 'Lump-Sum FV & PV (Just Flip +N ↔ −N)',
      latex: 'FV_N = PV(1 + I)^{+N} \\qquad PV = FV_N(1 + I)^{-N} = \\frac{FV_N}{(1 + I)^N}',
      note: 'Same base formula: move forward with +N, move backward with −N',
    },
    {
      label: 'Ordinary Annuity FV & PV (Interrelated −N Twin & PV↔FV Bridge)',
      latex: 'FVA_N = PMT\\left[\\frac{(1+I)^{+N} - 1}{+I}\\right] \\qquad PVA_N = PMT\\left[\\frac{(1+I)^{-N} - 1}{-I}\\right] = PMT\\left[\\frac{1 - (1+I)^{-N}}{I}\\right] = \\frac{FVA_N}{(1+I)^N}',
      note: 'Same FV fraction! Flip +N → −N (and +I → −I, or write 1 − (1+I)^−N), or divide FVA by (1+I)^N',
    },
    {
      label: 'Annuity Due Multiplier (15e Eq. 5.4 / 5.5a)',
      latex: 'FVA_{\\text{due}} = FVA_{\\text{ordinary}}(1 + I) \\qquad PVA_{\\text{due}} = PVA_{\\text{ordinary}}(1 + I)',
      note: 'Same ordinary formula—just multiply by (1 + I) for start-of-period payments',
    },
    {
      label: 'Perpetuity (N → ∞ Limit) & Effective Annual Rate',
      latex: 'PV_{\\text{Perp}} = \\frac{PMT}{I} \\qquad \\text{EFF\\%} = \\left(1 + \\frac{I_{\\text{NOM}}}{M}\\right)^{M} - 1 \\;\\Longleftrightarrow\\; I_{\\text{NOM}} = M\\left[(1+\\text{EFF\\%})^{1/M}-1\\right]',
      note: 'As N → ∞, (1+I)^−N → 0 leaves PMT / I; EFF% & APR invert +M ↔ 1/M',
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
      title: 'Step 3 — Nonannual Compounding: Always Convert to I_PER and MN (Sec. 5-16)',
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
        { symbol: 'PV', meaning: 'Present Value at t = 0 (or start of compounding window)' },
        { symbol: 'FV_N', meaning: 'Future Value at the end of period N' },
        { symbol: 'I', meaning: 'Opportunity cost / periodic interest rate per period (decimal)' },
        { symbol: 'N', meaning: 'Total number of compounding periods elapsed' },
      ],
      deepExplanation: [
        'Look closely at 15e Problem 5-11 (Sawyer Corporation): sales grew from $2.5 million in 2012 to $5.0 million in 2017 over 5 years. A student might claim: "Sales doubled (+100%) in 5 years, so growth was 100% / 5 = 20% per year." Why is that dead wrong? Because at 20% compound annual growth, $2.5M × (1.20)^5 = $6.22M, not $5.0M!',
        'The true compound annual growth rate solves 2.5(1 + g)^5 = 5.0 → g = (5.0 / 2.5)^(1/5) - 1 = 2^0.20 - 1 = 14.87%. Whenever a multiple-choice question says "simple total % divided by years," mark it False immediately!',
        'Quick Rule-of-72 sanity check on exams: Doubling Years ≈ 72 / I(%). At 4% annual interest (Problem 5-4), Rule of 72 estimates 72 / 4 = 18 years; the exact logarithmic formula gives ln(2) / ln(1.04) = 17.67 years.',
      ],
      walkthrough: {
        title: 'Future Value & Finding Required Retirement Rate (Prob 5-1 & 5-3)',
        sourceRef: 'Brigham & Houston 15e · Problems 5-1 & 5-3',
        scenario:
          'Part (a): You deposit $2,000 in a bank paying 6% annually for 5 years. Part (b): Your parents retire in 19 years with $350,000 saved today and need $800,000 at retirement without adding more money. Find both.',
        steps: [
          {
            label: 'Step 1 (Prob 5-1): Compound $2,000 forward 5 years at 6%',
            detail: 'Evaluate (1 + 0.06)^5 = 1.3382256 and multiply by $2,000.',
            formulaLatex: 'FV_5 = \\$2,000(1.06)^5 = \\$2,676.45',
          },
          {
            label: 'Step 2 (Prob 5-3): Solve implied annual rate I over 19 years',
            detail: 'Take the 19th root of ($800,000 / $350,000) = 2.285714 and subtract 1.',
            formulaLatex: 'I = \\left(\\frac{800,000}{350,000}\\right)^{1/19} - 1 = (2.285714)^{0.05263} - 1 = 4.45\\%',
          },
        ],
        finalAnswer: '(5-1) $2,676.45 · (5-3) 4.45% per year',
        manualFormula: 'I = (FV/PV)^(1/N) − 1 = (800/350)^(1/19) − 1 = 4.45%',
      },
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
        numerical: {
          id: 'tvm_c1_num',
          title: 'Problems 5-2 & 5-4 · Lump-Sum Present Value & Doubling Time',
          sourceRef: '15e Problems 5-2 & 5-4 (App. B Verified)',
          difficulty: 'Core',
          marks: 6,
          prompt:
            'Part A (5-2): What is the present value ($) of a security paying $29,000 in 20 years if equal-risk securities pay 5% annually?\nPart B (5-4): How many years will it take money deposited today at 4% annual interest to double?',
          parts: [
            { id: 'pv20', label: 'A. Present value of $29,000 in 20 yrs @ 5% ($)', unit: '$', expected: 10929.80, tolerance: 1.0, decimals: 2 },
            { id: 'n2', label: 'B. Years to double at 4% annual rate (yrs)', unit: 'yrs', expected: 17.67, tolerance: 0.05, decimals: 2 },
          ],
          hints: [
            '5-2: Divide $29,000 by (1.05)^20 = 2.6532977.',
            '5-4: N = ln(2) / ln(1.04) = 0.693147 / 0.039221.',
          ],
          manualFormula: 'PV = 29,000 / 1.05^20 = $10,929.80  |  N = ln(2) / ln(1.04) = 17.67 yrs',
          solutionSteps: [
            {
              label: 'Part A (Prob 5-2): Discount Back 20 Years at 5%',
              detail: '1.05^20 = 2.6532977 → $29,000 / 2.6532977 = $10,929.80 (Appendix B exact match).',
              formulaLatex: 'PV = \\frac{\\$29,000}{(1.05)^{20}} = \\$10,929.80',
            },
            {
              label: 'Part B (Prob 5-4): Exact Doubling Horizon via Natural Logs',
              detail: 'ln(2) / ln(1.04) = 17.67 years (close to Rule-of-72 estimate 72/4 = 18 yrs).',
              formulaLatex: 'N = \\frac{\\ln(2)}{\\ln(1.04)} = 17.67\\text{ years}',
            },
          ],
        },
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
      formulaLatex: '\\begin{gathered} FVA_{\\text{ord}} = PMT\\left[\\frac{(1+I)^{+N} - 1}{+I}\\right] \\qquad PVA_{\\text{ord}} = PMT\\left[\\frac{(1+I)^{-N} - 1}{-I}\\right] = PMT\\left[\\frac{1 - (1+I)^{-N}}{I}\\right] = \\frac{FVA_{\\text{ord}}}{(1+I)^N} \\\\[6pt] FVA_{\\text{due}} = FVA_{\\text{ord}}(1 + I) \\qquad PVA_{\\text{due}} = PVA_{\\text{ord}}(1 + I) \\end{gathered}',
      formulaNote: 'Memorize ONLY FVA: replace +N with −N (and divide by −I, i.e., [1 − (1+I)^−N]/I), or simply compute FVA / (1+I)^N — all give the EXACT same PVA!',
      symbolLegend: [
        { symbol: 'PMT', meaning: 'Constant cash flow per period' },
        { symbol: 'N', meaning: 'Exact count of equal payments in the annuity' },
        { symbol: '(1 + I)', meaning: 'Annuity Due conversion multiplier (each flow arrives 1 period earlier)' },
      ],
      deepExplanation: [
        'Consider Problem 5-31 ("Required Lump Sum Payment"): starting next year (t = 1), you need $5,000 annually for 4 years (t = 1, 2, 3, 4) to finish college while earning 6%. Your uncle deposits a lump sum today (t = 0). That deposit equals PVA_ord = $5,000 × [(1 - 1.06^-4)/0.06] = $17,325.53.',
        'Now watch part (b): "How much remains immediately after you withdraw the first $5,000 at t = 1?" Students mistakenly subtract $5,000 from $17,325.53 to get $12,325.53—forgetting that the account EARNED 6% interest during Year 1! First compound: $17,325.53 × 1.06 = $18,365.06, THEN subtract the $5,000 withdrawal → $13,365.06 (which equals the exact PV of the remaining 3 payments!).',
        'Similarly, when solving for a BEGINNING-of-period deposit PMT to reach an FV goal, solve Ordinary PMT = Goal / FVIFA first, then DIVIDE by (1 + I) because each earlier deposit earns one extra period of interest.',
      ],
      walkthrough: {
        title: 'Ordinary vs. Annuity Due Future Value (Prob 5-6)',
        sourceRef: 'Brigham & Houston 15e · Problem 5-6 (App. B Verified)',
        scenario: 'What is the future value of a 5%, 5-year ordinary annuity that pays $800 each year? What if it were an annuity due (payments at the start of each year)?',
        steps: [
          {
            label: 'Step 1: Compute 5-Year Ordinary Annuity FV at 5%',
            detail: 'FVIFA(5%, 5) = [(1.05)^5 - 1] / 0.05 = 5.52563125.',
            formulaLatex: 'FVA_{\\text{ord}} = \\$800 \\times 5.52563125 = \\$4,420.51',
          },
          {
            label: 'Step 2: Multiply by (1 + 0.05) for Annuity Due',
            detail: 'Every cash flow compounds one additional year at 5%.',
            formulaLatex: 'FVA_{\\text{due}} = \\$4,420.505 \\times 1.05 = \\$4,641.53',
          },
        ],
        finalAnswer: 'Ordinary FV = $4,420.51 · Annuity Due FV = $4,641.53',
        manualFormula: 'FVA_ord = 800[(1.05^5 − 1)/0.05] = $4,420.51 → × 1.05 = $4,641.53',
      },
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
        numerical: {
          id: 'tvm_c2_num',
          title: 'Problems 5-14 & 5-31 · Annuity FV (Ord/Due) & Remaining Balance',
          sourceRef: '15e Problems 5-14a/d & 5-31 (App. B Verified)',
          difficulty: 'Core',
          marks: 7,
          prompt:
            'Part A (5-14a & d): Compute the future value of $500 per year for 8 years at 14% as (a1) an ordinary annuity ($) and (a2) an annuity due ($).\nPart B (5-31): Starting next year (t = 1), you need $5,000/yr for 4 years at 6%. Compute (b1) the lump sum your uncle must deposit today ($), and (b2) the balance remaining immediately after the first Year-1 withdrawal ($).',
          parts: [
            { id: 'fvord', label: 'A1. Ordinary annuity FV ($)', unit: '$', expected: 6616.38, tolerance: 1.0, decimals: 2 },
            { id: 'fvdue', label: 'A2. Annuity due FV ($)', unit: '$', expected: 7542.67, tolerance: 1.0, decimals: 2 },
            { id: 'pvdep', label: 'B1. Uncle deposit needed today ($)', unit: '$', expected: 17325.53, tolerance: 1.0, decimals: 2 },
            { id: 'bal1', label: 'B2. Balance after Year-1 withdrawal ($)', unit: '$', expected: 13365.06, tolerance: 1.0, decimals: 2 },
          ],
          hints: [
            'Part A: FVIFA(14%, 8) = [(1.14)^8 - 1] / 0.14 = 13.23276 → multiply by 1.14 for Due.',
            'Part B: PVIFA(6%, 4) = 3.4651056 → Bal_1 = PV_0 × 1.06 - $5,000.',
          ],
          solutionSteps: [
            {
              label: 'Part A (5-14): Ordinary vs. Due 8-Year FV at 14%',
              detail: '500 × [(1.14^8 - 1)/0.14] = $6,616.38. Multiply by 1.14 → $7,542.67 (Appendix B exact match).',
              formulaLatex: 'FVA_{\\text{ord}} = \\$6,616.38, \\quad FVA_{\\text{due}} = \\$7,542.67',
            },
            {
              label: 'Part B (5-31): Deposit Today & Balance After Yr 1',
              detail: 'PV_0 = 5,000 × 3.4651056 = $17,325.53. After Yr-1 6% growth & $5,000 payout: $17,325.53(1.06) - $5,000 = $13,365.06.',
              formulaLatex: 'PV_0 = \\$17,325.53, \\quad \\text{Bal}_1 = \\$13,365.06',
            },
          ],
        },
      },
    },
    {
      id: 'tvm-c3',
      number: '03',
      title: 'Perpetuities & Uneven Cash Flow Streams (Sec. 5-12 to 5-14)',
      subtitle: 'Pricing infinite consols cleanly with PMT / I and discounting mixed streams term-by-term.',
      intuition: [
        'A perpetuity (like UK Treasury consols or perpetual preferred shares in Ch 9) promises the exact same dollar PMT every period forever. Even though the sum of infinite dollars is infinity, present value converges to a crisp number because distant cash flows shrink toward zero: PV = PMT / I.',
        'Watch the inverse relationship: if interest rates double from 5% to 10%, the denominator doubles and the perpetuity’s Present Value gets cut exactly in HALF! Conversely, halving interest rates doubles the perpetuity’s value.',
        'Most real corporate investments aren’t flat annuities—they pay uneven cash flows CF_1, CF_2, …, CF_N (and sometimes $0 in middle years!). Always track each year’s exact exponent (1 + I)^t, and notice the Future Value shortcut: discount everything to PV at t = 0 first, then multiply that single PV by (1 + I)^N!',
      ],
      formulaLatex: 'PV_{\\text{Perp}} = \\frac{PMT}{I} \\qquad PV_{\\text{Uneven}} = \\sum_{t=1}^N \\frac{CF_t}{(1 + I)^t} \\qquad FV_{\\text{Uneven}} = PV_{\\text{Uneven}}(1 + I)^N',
      formulaNote: 'Brigham & Houston 15e Eq. 5.6, 5.7 & 5.8 (Appendix C)',
      symbolLegend: [
        { symbol: 'PMT / I', meaning: 'PV of an infinite level payment starting at t = 1 (one period later)' },
        { symbol: 'CF_t', meaning: 'Specific cash flow received at the end of year t' },
        { symbol: 'PV(1+I)^N', meaning: 'Single-step Future Value identity for any uneven stream' },
      ],
      deepExplanation: [
        'Examine 15e Question 5-5 carefully: "To find the PV of an uneven series, you must discount every flow separately—annuity shortcuts can never help." FALSE! Suppose Years 1–3 each pay $150, followed by $250, $300, $500 (like Problem 5-7!). You can group Years 1–3 as a 3-year ordinary annuity ($150 × PVIFA(11%, 3) = $366.56), OR simply sum all 6 discounted terms.',
        'If a perpetuity begins at a later date (e.g., first payment at t = 4), remember that PMT / I places the lump value at t = 3 (one period BEFORE the first payment). Discount that value back by (1 + I)^3 to bring it to t = 0!',
      ],
      walkthrough: {
        title: 'Rate-Shock Perpetuity & Uneven Stream Ranking (Prob 5-16 & 5-18)',
        sourceRef: 'Brigham & Houston 15e · Problems 5-16 & 5-18 (App. B Verified)',
        scenario:
          'Part A (5-16): Find PV of a $600 perpetuity at 5%, then at 10%. Part B (5-18): At 5%, compare uneven Stream A [0, 150, 450, 450, 450, 250] vs. Stream B [0, 250, 450, 450, 450, 150].',
        steps: [
          {
            label: 'Step 1 (5-16): Divide $600 by Each Rate',
            detail: 'Doubling the rate cuts PV in half.',
            formulaLatex: 'PV_{5\\%} = \\frac{600}{0.05} = \\$12,000, \\qquad PV_{10\\%} = \\frac{600}{0.10} = \\$6,000',
          },
          {
            label: 'Step 2 (5-18): Discount Both Streams at 5%',
            detail: 'Stream B moves $100 from Year 5 forward to Year 1, raising its PV from $1,505.84 to $1,522.73 even though both sum to $1,750 at 0%!',
            formulaLatex: 'PV_A = \\$1,505.84, \\qquad PV_B = \\$1,522.73',
          },
        ],
        finalAnswer: '(5-16) $12,000 → $6,000 · (5-18) Stream A $1,505.84 vs. Stream B $1,522.73',
      },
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
        numerical: {
          id: 'tvm_c3_num',
          title: 'Problems 5-16 & 5-7 · Perpetuity & Uneven PV / FV',
          sourceRef: '15e Problems 5-16 & 5-7',
          difficulty: 'Core',
          marks: 6,
          prompt:
            'Part A (5-16): Compute the PV ($) of a $600 annual perpetuity at 5% and at 10%.\nPart B (5-7): An investment pays $150 at the end of Years 1, 2, and 3, $250 at Year 4, $300 at Year 5, and $500 at Year 6. At 11% annual interest, compute its (b1) Present Value ($) and (b2) Future Value at Year 6 ($).',
          parts: [
            { id: 'perp5', label: 'A1. $600 Perpetuity PV at 5% ($)', unit: '$', expected: 12000, tolerance: 5, decimals: 0 },
            { id: 'perp10', label: 'A2. $600 Perpetuity PV at 10% ($)', unit: '$', expected: 6000, tolerance: 5, decimals: 0 },
            { id: 'pv57', label: 'B1. Uneven Stream PV at 11% ($)', unit: '$', expected: 976.60, tolerance: 1.0, decimals: 2 },
            { id: 'fv57', label: 'B2. Uneven Stream FV at Year 6 ($)', unit: '$', expected: 1826.64, tolerance: 1.5, decimals: 2 },
          ],
          hints: [
            'Part A: $600 / 0.05 and $600 / 0.10.',
            'Part B: Discount each CF individually at 11% → PV = $976.60, then multiply by (1.11)^6 = 1.8704145.',
          ],
          solutionSteps: [
            {
              label: 'Part A (5-16): Level Perpetuities',
              detail: '$600 / 0.05 = $12,000; doubling I to 10% halves PV to $6,000.',
              formulaLatex: 'PV_{5\\%} = \\$12,000, \\quad PV_{10\\%} = \\$6,000',
            },
            {
              label: 'Part B (5-7): Discounting & Compounding Uneven Stream',
              detail: 'PV = 150/1.11 + 150/1.11^2 + 150/1.11^3 + 250/1.11^4 + 300/1.11^5 + 500/1.11^6 = $976.60. Multiply by 1.11^6 = $1,826.64.',
              formulaLatex: 'PV = \\$976.60, \\quad FV_6 = \\$976.60(1.11)^6 = \\$1,826.64',
            },
          ],
        },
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
        { symbol: 'I_NOM (APR)', meaning: 'Quoted nominal annual rate without intra-year compounding' },
        { symbol: 'I_PER', meaning: 'Rate actually applied per compounding period (= I_NOM / M)' },
        { symbol: 'EFF% (EAR)', meaning: 'True annual equivalent rate incorporating all M compounding periods' },
        { symbol: 'M', meaning: 'Periods per year (2 = semi, 4 = quarterly, 12 = monthly, 365 = daily)' },
      ],
      deepExplanation: [
        'Study 15e Problem 5-28 ("Nominal Interest Rate and Extending Credit"): your jewelry store borrows from its bank at 9% nominal monthly (EFF% = (1 + 0.09/12)^12 - 1 = 9.38069%). You want to charge credit customers an EFF% that is 3 percentage points higher: EFF%_cust = 12.38069%. To quote customers a monthly APR, invert EFF% using I_NOM = 12 × [(1.1238069)^(1/12) - 1] = 11.73%!',
        'Why is the fair monthly APR (11.73%) LOWER than 12.38%? Because monthly compounding pushes a 11.73% APR up to 12.38% EFF% automatically. Whenever M > 1 and rates are positive, I_PER < I_NOM (APR) < EFF% holds universally.',
      ],
      walkthrough: {
        title: 'Matching Effective Annual Rates Across Banks (Ch 5 ST-4)',
        sourceRef: 'Brigham & Houston 15e · Chapter 5 ST-4 (App. A Verified)',
        scenario: 'Bank A offers loans at 8% nominal (APR) compounded quarterly. Bank B collects interest monthly. What nominal APR must Bank B set to charge the exact same EFF%?',
        steps: [
          {
            label: 'Step 1: Compute Bank A’s Effective Annual Rate (M = 4)',
            detail: 'Periodic quarterly rate = 8% / 4 = 2%. Compound 4 quarters.',
            formulaLatex: '\\text{EFF\\%}_A = \\left(1 + \\frac{0.08}{4}\\right)^4 - 1 = (1.02)^4 - 1 = 8.24\\%',
          },
          {
            label: 'Step 2: Invert EFF% = 8.24% to Bank B’s Monthly APR (M = 12)',
            detail: 'Take the 12th root of 1.0824 (= 1.00662), subtract 1, and multiply by 12.',
            formulaLatex: 'I_{\\text{NOM},B} = 12\\left[(1.0824)^{1/12} - 1\\right] = 12(0.00662) = 7.94\\%',
          },
        ],
        finalAnswer: 'Bank A EFF% = 8.24% · Bank B equivalent monthly APR = 7.94%',
        manualFormula: 'I_NOM = 12 × [(1.0824)^(1/12) − 1] = 7.94%',
      },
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
        numerical: {
          id: 'tvm_c4_num',
          title: 'Problems 5-28 & 5-24 · Customer APR Conversion & Nonannual PV',
          sourceRef: '15e Problems 5-28 & 5-24 (App. B Verified)',
          difficulty: 'Exam Level',
          marks: 7,
          prompt:
            'Part A (5-28): You borrow from a bank at 9% nominal monthly (EFF% = 9.3807%) and want to charge your credit customers an EFF% that is 3.00 percentage points higher (= 12.3807%) billed monthly. What nominal APR (%) should you quote customers?\nPart B (5-24): Compute the PV ($) of $500 due in 5 years at a 12% nominal rate compounded (b1) semiannually and (b2) quarterly.',
          parts: [
            { id: 'apr28', label: 'A. Customer monthly APR to quote (%)', unit: '%', expected: 11.73, tolerance: 0.04, decimals: 2 },
            { id: 'pvsemi', label: 'B1. PV at 12% semiannual, 5 yrs ($)', unit: '$', expected: 279.20, tolerance: 0.5, decimals: 2 },
            { id: 'pvqtr', label: 'B2. PV at 12% quarterly, 5 yrs ($)', unit: '$', expected: 276.84, tolerance: 0.5, decimals: 2 },
          ],
          hints: [
            'Part A: Target EFF% = (1 + 0.09/12)^12 - 1 + 0.03 = 0.123807. Invert with M = 12: 12 × (1.123807^(1/12) - 1).',
            'Part B: Semiannual uses N=10, I=6% ($500 / 1.06^10); Quarterly uses N=20, I=3% ($500 / 1.03^20).',
          ],
          solutionSteps: [
            {
              label: 'Part A (5-28): Customer APR From Target EFF%',
              detail: '12 × (1.123807^(1/12) - 1) = 11.729% ≈ 11.73% (Appendix B exact match).',
              formulaLatex: 'I_{\\text{NOM}} = 12\\left[(1.123807)^{1/12}-1\\right] = 11.73\\%',
            },
            {
              label: 'Part B (5-24): Discounting Under Subannual Frequencies',
              detail: '500 / 1.06^10 = $279.20; 500 / 1.03^20 = $276.84 (more frequent compounding produces a smaller PV!).',
              formulaLatex: 'PV_{\\text{semi}} = \\$279.20, \\quad PV_{\\text{qtr}} = \\$276.84',
            },
          ],
        },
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
      formulaLatex: '\\begin{gathered} PMT = \\frac{\\text{Loan}}{\\left[\\frac{1-(1+I_{\\text{PER}})^{-N}}{I_{\\text{PER}}}\\right]} \\qquad \\text{Int}_t = \\text{BegBal}_t \\times I_{\\text{PER}} \\qquad \\text{Prin}_t = PMT - \\text{Int}_t \\\\[6pt] \\text{EndBal}_t = \\text{BegBal}_t - \\text{Prin}_t = PMT\\left[\\frac{1-(1+I_{\\text{PER}})^{-(N-t)}}{I_{\\text{PER}}}\\right] \\end{gathered}',
      formulaNote: 'Uses the exact same PVIFA (−N) factor twice: full N for PMT, remaining (N − t) for EndBal_t',
      symbolLegend: [
        { symbol: 'BegBal_t', meaning: 'Unpaid loan balance at beginning of period t (= EndBal_{t-1})' },
        { symbol: 'Int_t', meaning: 'Tax-deductible interest component (= BegBal_t × I_PER)' },
        { symbol: 'Prin_t', meaning: 'Principal paydown component (= PMT − Int_t; increases every period)' },
      ],
      deepExplanation: [
        'Look at Problem 5-35 (Seller Take-Back Balloon Note): suppose you borrow $126,000 amortized on a 30-year schedule at 5% ($6,810.48/yr — affordable!), YET the loan includes a 3-year balloon requiring full payoff at the end of Year 3. What is the ending Year-3 loan balance? Simply compute the PV of the remaining 27 payments: $6,810.48 × PVIFA(5%, 27) = $99,726.35 (plus the Year-3 regular payment = $106,536.83 balloon!).',
        'For IRS Form 1040 Schedule B questions like Problem 5-22 (10-year semiannual $10,000 mortgage at 10% APR), convert FIRST to N = 20 half-years and I_PER = 5%: Payment = $802.43 every 6 months. Payment 1 interest = $500.00 (principal $302.43 → balance $9,697.57). Payment 2 interest = 5% × $9,697.57 = $484.88 → Total Year-1 interest reported = $984.88!',
      ],
      walkthrough: {
        title: '10-Year Semiannual Mortgage Year-1 Amortization (Prob 5-22)',
        sourceRef: 'Brigham & Houston 15e · Problem 5-22 (App. B Verified)',
        scenario: 'Jan takes a $10,000 10-year mortgage at 10% nominal APR paid semiannually (20 payments). Compute each semiannual payment, the interest/principal split on Payments 1 & 2, and total Year-1 interest.',
        steps: [
          {
            label: 'Step 1: Solve Semiannual Payment (N = 20, I_PER = 5%)',
            detail: 'PVIFA(5%, 20) = [1 - 1.05^(-20)] / 0.05 = 12.46221.',
            formulaLatex: 'PMT = \\frac{\\$10,000}{12.46221} = \\$802.43',
          },
          {
            label: 'Step 2: Split Payment 1 & Payment 2 Between Interest & Principal',
            detail: 'Pymt 1: Int = 5%($10,000) = $500.00; Prin = 802.43 - 500 = $302.43; Bal_1 = $9,697.57. Pymt 2: Int = 5%($9,697.57) = $484.88; Prin = 802.43 - 484.88 = $317.55.',
            formulaLatex: '\\text{Yr 1 Interest} = \\$500.00 + \\$484.88 = \\$984.88',
          },
        ],
        finalAnswer: 'PMT = $802.43 · Yr-1 Total Interest = $984.88 (Pymt 2 Prin = $317.55)',
      },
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
        numerical: {
          id: 'tvm_c5_num',
          title: 'Problem 5-34 · 3-Year Loan Amortization Share Percentages',
          sourceRef: '15e Problem 5-34 (App. B Verified)',
          difficulty: 'Exam Level',
          marks: 6,
          prompt:
            'You borrow $19,000 to be repaid in 3 equal end-of-year installments at 8% compounded annually.\nCompute (a) the required annual payment ($), (b) the percentage (%) of Payment 1 that represents interest, and (c) the percentage (%) of Payment 2 that represents interest.',
          parts: [
            { id: 'pmt34', label: 'a. Required annual loan payment ($)', unit: '$', expected: 7372.64, tolerance: 0.5, decimals: 2 },
            { id: 'int1pct', label: 'b. Year-1 interest share of payment (%)', unit: '%', expected: 20.62, tolerance: 0.08, decimals: 2 },
            { id: 'int2pct', label: 'c. Year-2 interest share of payment (%)', unit: '%', expected: 14.27, tolerance: 0.08, decimals: 2 },
          ],
          hints: [
            'PVIFA(8%, 3) = [1 - 1.08^(-3)] / 0.08 = 2.577097 → PMT = $19,000 / 2.577097.',
            'Year 1 Int = 8% × $19,000 = $1,520 → EndBal_1 = 19,000 - (7,372.64 - 1,520) = $13,147.36.',
          ],
          solutionSteps: [
            {
              label: 'a–b. Payment & Year-1 Interest Percentage',
              detail: 'PMT = $7,372.64. Int_1 = 0.08($19,000) = $1,520.00 → $1,520 / $7,372.64 = 20.62%.',
              formulaLatex: '\\text{Int}_1\\% = \\frac{\\$1,520.00}{\\$7,372.64} = 20.62\\%',
            },
            {
              label: 'c. Year-2 Balance & Interest Percentage',
              detail: 'EndBal_1 = 19,000 - (7,372.64 - 1,520) = $13,147.36 → Int_2 = 0.08($13,147.36) = $1,051.79 → 1,051.79 / 7,372.64 = 14.27%.',
              formulaLatex: '\\text{Int}_2\\% = \\frac{\\$1,051.79}{\\$7,372.64} = 14.27\\%',
            },
          ],
        },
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
      formulaLatex: '\\begin{gathered} FVA_{\\text{Grow,Ord}} = PMT_1\\left[\\frac{(1+I)^N - (1+g)^N}{I - g}\\right] \\qquad PVA_{\\text{Grow,Ord}} = \\frac{FVA_{\\text{Grow,Ord}}}{(1+I)^N} = PMT_1\\left[\\frac{1 - \\left(\\frac{1+g}{1+I}\\right)^N}{I - g}\\right] \\\\[6pt] r_{\\text{real}} = \\frac{1+I}{1+g} - 1 \\qquad \\text{Fractional Year: } FV_{t} = PV(1 + I)^{t} \\quad (e.g.\\; t = 0.75\\text{ yr}) \\end{gathered}',
      formulaNote: 'Same PVA = FVA / (1+I)^N bridge connects growing FVA and growing PVA (and sets g = 0 back to ordinary annuities!)',
      symbolLegend: [
        { symbol: 'g', meaning: 'Annual payment step-up or cost inflation rate' },
        { symbol: 'I', meaning: 'Nominal annual investment return / discount rate' },
        { symbol: 'r_real', meaning: 'Exact purchasing-power return (= (1 + I)/(1 + g) - 1, NEVER approximate as I - g)' },
      ],
      deepExplanation: [
        'Walk carefully through 15e Problem 5-40 ("Required Annuity Payments" for College): Daughter is 13, enters college at t = 5 for 4 years (tuition due at START of college years: t = 5, 6, 7, 8). Current annual cost = $12,000 growing 6%/yr, bank pays 9%. Cost at t = 5 is 12,000(1.06)^5 = $16,058.71; at t = 6 is $17,022.23; at t = 7 is $18,043.56; at t = 8 is $19,126.18. Discounted back to enrollment day t = 5 at 9%, PV_college@5 = 16,058.71 + 17,022.23/1.09 + 18,043.56/1.09^2 + 19,126.18/1.09^3 = $61,631.26!',
        'Her existing $10,000 account compounds 5 years to t = 5: $10,000(1.09)^5 = $15,386.24. The remaining shortfall at t = 5 is $61,631.26 - $15,386.24 = $46,245.02. Because the father makes 6 equal deposits at t = 0, 1, 2, 3, 4, 5 ending ON t = 5, simply divide $46,245.02 by FVIFA(9%, 6) = 7.5233345 → $6,146.88 ≈ $6,147/yr (Appendix B exact match!).',
      ],
      walkthrough: {
        title: 'Growing House Down-Payment Fund (Prob 5-33)',
        sourceRef: 'Brigham & Houston 15e · Problem 5-33',
        scenario: 'You save $9,000 at the end of Year 1, and increase annual savings by 5% per year in Years 2 and 3. You earn 8% annually. How much down payment do you have at Year 3?',
        steps: [
          {
            label: 'Step 1: List the 3 Growing Deposits at Years 1, 2 & 3',
            detail: 'PMT_1 = $9,000; PMT_2 = $9,000(1.05) = $9,450; PMT_3 = $9,450(1.05) = $9,922.50.',
            formulaLatex: 'CF_1 = \\$9,000, \\quad CF_2 = \\$9,450, \\quad CF_3 = \\$9,922.50',
          },
          {
            label: 'Step 2: Compound Each Deposit to Year 3 at 8% (or Use Growing Annuity Formula)',
            detail: '9,000(1.08)^2 + 9,450(1.08) + 9,922.50 = $10,497.60 + $10,206.00 + $9,922.50 = $30,626.10 (matches 9,000 × [(1.08^3 - 1.05^3)/(0.08 - 0.05)]!).',
            formulaLatex: 'FV_3 = \\$30,626.10',
          },
        ],
        finalAnswer: '$30,626.10 at end of Year 3',
      },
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
        numerical: {
          id: 'tvm_c6_num',
          title: 'Problem 5-40 · Inflated College Costs & Required Annual Savings',
          sourceRef: '15e Problem 5-40 (App. B Verified)',
          difficulty: 'Challenge',
          marks: 8,
          prompt:
            'A daughter enters college in 5 years (at t = 5) for 4 years, paying tuition at the START of each college year (t = 5, 6, 7, 8). Current annual college cost is $12,000, inflating at 6% per year. The savings account earns 9% annually and currently holds $10,000. Her father makes 6 equal deposits at t = 0, 1, 2, 3, 4, and 5.\nCompute (a) total PV of all 4 college bills evaluated ON enrollment day t = 5 ($), and (b) each of the 6 required annual deposits ($).',
          parts: [
            { id: 'pvcol', label: 'a. PV of 4 college bills on t = 5 ($)', unit: '$', expected: 61631.26, tolerance: 20.0, decimals: 2 },
            { id: 'pmtcol', label: 'b. Required equal deposit (t = 0..5) ($)', unit: '$', expected: 6146.88, tolerance: 5.0, decimals: 2 },
          ],
          hints: [
            'College costs at t=5..8: $16,058.71, $17,022.23, $18,043.56, $19,126.18 → discount years 6..8 back 1, 2, 3 yrs at 9% to t = 5 ($61,631.26).',
            'Existing $10,000 grows to $10,000(1.09)^5 = $15,386.24 → gap = $46,245.02 → divide by FVIFA(9%, 6) = 7.5233345.',
          ],
          solutionSteps: [
            {
              label: 'a. Discount Inflated College Bills to Enrollment Day (t = 5)',
              detail: 't=5: $16,058.71 + t=6: $17,022.23/1.09 + t=7: $18,043.56/1.09^2 + t=8: $19,126.18/1.09^3 = $61,631.26.',
              formulaLatex: 'PV_{t=5} = \\$61,631.26',
            },
            {
              label: 'b. Subtract Future Value of $10,000 & Solve 6-Payment Gap',
              detail: 'Shortfall = $61,631.26 - $10,000(1.09)^5 = $46,245.02. Divide by FVIFA(9%, 6) = 7.5233345 → $6,146.88 ≈ $6,147 (App. B exact match).',
              formulaLatex: 'PMT = \\frac{\\$46,245.02}{7.5233345} = \\$6,146.88 \\approx \\$6,147',
            },
          ],
        },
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
          label: 'Parts a & b: Annual vs. Quarterly Compounding',
          detail: 'Annual: 1,000(1.08)^3 = $1,259.71. Quarterly (M=4, N=12, I=2%): 1,000(1.02)^12 = $1,268.24.',
          formulaLatex: 'FV_{a} = \\$1,259.71, \\qquad FV_{b} = \\$1,268.24',
        },
        {
          label: 'Parts c & d: $333.333 Ordinary vs. Due 3-Year Annuity FV',
          detail: 'Ord: 333.333 × [(1.08^3 - 1)/0.08] = $1,082.13. Due: $1,082.13 × 1.08 = $1,168.70.',
          formulaLatex: 'FVA_{\\text{ord}} = \\$1,082.13, \\qquad FVA_{\\text{due}} = \\$1,168.70',
        },
        {
          label: 'Part e: Solve PMT to Reach $1,259.71 in 3 Years @ 8%',
          detail: 'Divide $1,259.71 by FVIFA(8%, 3) = 3.2464 → $388.03/yr.',
          formulaLatex: 'PMT = \\frac{\\$1,259.71}{3.2464} = \\$388.03',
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
          label: 'Step 1: Compare Values at the SAME Date (t = 1 or t = 4)',
          detail: 'Never compare $735.03 at t = 0 with $750 at t = 1! Compound $750 for 3 yrs: 750(1.08)^3 = $944.78 < $1,000 (or shift $735.03 to t = 1: $735.03 × 1.08 = $793.83 > $750).',
          formulaLatex: 'FV_4(\\$750_{t=1}) = \\$750(1.08)^3 = \\$944.78 < \\$1,000',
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
        'You buy a car and a bank lends you $40,000 fully amortized over 5 years (60 months) at an 8.0% nominal APR compounded monthly.\nCompute (a) monthly loan payment ($), (b) loan Effective Annual Rate EFF% (%), (c) Month-1 interest payment ($), and (d) remaining loan balance right after Month 1 ($).',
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
          label: 'a–b. Monthly Loan Payment & EFF%',
          detail: 'PVIFA(0.6667%, 60) = 49.318433 → PMT = 40,000 / 49.318433 = $811.06. EFF% = (1 + 0.08/12)^12 - 1 = 8.30% (App. B exact match).',
          formulaLatex: 'PMT = \\$811.06, \\qquad \\text{EFF\\%} = 8.30\\%',
        },
        {
          label: 'c–d. Month-1 Amortization Row',
          detail: 'Int_1 = 40,000(0.08/12) = $266.67. Prin_1 = 811.06 - 266.67 = $544.39 → EndBal_1 = 40,000 - 544.39 = $39,455.61.',
          formulaLatex: '\\text{Int}_1 = \\$266.67, \\qquad \\text{EndBal}_1 = \\$39,455.61',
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
        'You need $1,000 in 4 years (on Jan 1, 2022) at an 8% annual rate.\nSolve: (a) Lump sum required today ($); (b) Equal end-of-year deposits for 4 years ($); (d) If you only have $750 at Year 1 (3 years left), what annual rate must you earn to hit $1,000 (%); (f) If your father gives $400 at Year 1 AND you make 6 semiannual deposits (Jul 2019–Jan 2022) at 8% compounded semiannually, how large is each deposit ($); and (g) what is that account’s EFF% (%)?',
      parts: [
        { id: 'pv_a', label: 'a. Lump sum today ($)', unit: '$', expected: 735.03, tolerance: 0.5, decimals: 2 },
        { id: 'pmt_b', label: 'b. 4 end-of-year deposits ($)', unit: '$', expected: 221.92, tolerance: 0.5, decimals: 2 },
        { id: 'rate_d', label: 'd. Annual rate to grow $750 → $1,000 in 3 yrs (%)', unit: '%', expected: 10.06, tolerance: 0.05, decimals: 2 },
        { id: 'pmt_f', label: 'f. Each of 6 semiannual deposits ($)', unit: '$', expected: 74.46, tolerance: 0.5, decimals: 2 },
        { id: 'eff_g', label: 'g. Semiannual account EFF% (%)', unit: '%', expected: 8.16, tolerance: 0.03, decimals: 2 },
      ],
      hints: [
        'For part d: (1,000 / 750)^(1/3) - 1.',
        'For part f: $400 compounds 6 half-years at 4% to $400(1.04)^6 = $506.13 → gap = $493.87 → divide by FVIFA(4%, 6) = 6.632975.',
      ],
      solutionSteps: [
        {
          label: 'a, b & d. Single Deposit, 4-Year Annuity & Implied Rate',
          detail: 'PV = 1,000/1.08^4 = $735.03; PMT = 1,000 / [(1.08^4 - 1)/0.08] = $221.92; I = (1,000/750)^(1/3) - 1 = 10.06%.',
          formulaLatex: 'PV = \\$735.03, \\quad PMT = \\$221.92, \\quad I = 10.06\\%',
        },
        {
          label: 'f & g. Semiannual Gap Top-Up & EFF%',
          detail: '400(1.04)^6 = $506.13; gap $493.87 / 6.632975 = $74.46; EFF% = 1.04^2 - 1 = 8.16% (App. A exact match).',
          formulaLatex: 'PMT_{\\text{semi}} = \\$74.46, \\quad \\text{EFF\\%} = 8.16\\%',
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
        'Part A (5-36a): You deposit $1,000 every 6 months starting 6 months from today for 5 deposits (Periods 1..5), then make NO further deposits until Year 3 (Period 6). At 6% nominal semiannual, what is the Year-3 balance ($)?\nPart B (5-36b): To have $4,000 in 1 year (Quarter 4) by making TWO equal quarterly deposits at Quarters 1 and 2 at 6% nominal quarterly, how large is each deposit ($)?\nPart C (5-39): Your father is 50 and retires at 60 (10 yrs). He needs a 25-year annuity starting ON retirement day (t = 10..34) paying the Year-10 equivalent of $50,000 in today’s dollars given 4% inflation (remain fixed after t = 10). He already has $90,000 saved and earns 8% annually. How much must he save at end of each next 10 years ($)?',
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
          label: 'Parts A & B (5-36a/b): Delayed Semiannual & Quarterly Deposits',
          detail: '5-36a: 1,000 × FVIFA(3%, 5) × 1.03 = $5,468.41. 5-36b: (4,000 / 1.015^2) / 2.015 = $1,926.87 (App. B exact match).',
          formulaLatex: '5\\text{-}36a = \\$5,468.41, \\quad 5\\text{-}36b = \\$1,926.87',
        },
        {
          label: 'Part C (5-39): Inflation-Adjusted 25-Yr Retirement Plan',
          detail: 'First payment at age 60 = 50,000(1.04)^10 = $74,012.21. Nest egg at age 60 (Annuity Due!) = 74,012.21 × PVIFA(8%, 25) × 1.08 = $853,268.93. Less FV of $90,000 = $194,303.25 leaves $658,965.68 ÷ 14.48656 = $45,488.06/yr.',
          formulaLatex: 'PMT = \\frac{\\$853,268.93 - \\$194,303.25}{14.48656} = \\$45,488.06',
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
        'Part A (5-19): Starting at age 26, you deposit $8,000 per year (end of year) into an account earning 10% annually. Find your balance at age 65 (39 deposits) and at age 70 (44 deposits), plus the equal end-of-year annual withdrawal you could take over 20 years starting at 65, or over 15 years starting at 70.\n\nPart B (5-20): At a 7% discount rate, an NFL star compares three guaranteed 4-year end-of-year contracts: Contract 1 pays $3.0M/yr in Yrs 1–4; Contract 2 pays $2.0M, $3.0M, $4.5M, $5.5M in Yrs 1–4; Contract 3 pays $7.0M in Yr 1 and $1.0M/yr in Yrs 2–4. Compute the Present Value of the highest-PV option (Contract 2).',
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
          label: 'Part A (5-19): Nest Egg Accumulation & Drawdown',
          detail: 'FV_39 = 8,000 × 401.44778 = $3,211,582.22; FV_44 = 8,000 × 652.64076 = $5,221,126.09. Withdrawals: 3,211,582.22 / PVIFA(10%, 20) = $377,231.24; 5,221,126.09 / PVIFA(10%, 15) = $686,441.17.',
          formulaLatex: 'FV_{39} = \\$3,211,582.22, \\quad PMT_{20} = \\$377,231.24',
        },
        {
          label: 'Part B (5-20): NFL Contract PV @ 7%',
          detail: 'Contract 2 = 2,000,000/1.07 + 3,000,000/1.07^2 + 4,500,000/1.07^3 + 5,500,000/1.07^4 = $12,358,739.18 (beats Contract 1 = $10,161,633.77).',
          formulaLatex: 'PV_{\\text{C2}} = \\$12,358,739.18',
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
        'Part A (5-25): Find the 5-year future value at 12% nominal APR of: (1) $400 deposited every 6 months (semiannually), and (2) $200 deposited every quarter.\n\nPart B (5-26): You can afford $350/month and put $4,000 cash down on a car. With a 12% nominal APR monthly auto loan (1.0%/month), what is the maximum car price you can afford with (1) a 48-month loan, and (2) a 60-month loan?',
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
          label: 'Part A (5-25): Semiannual vs. Quarterly FV',
          detail: 'Semi: 400 × [(1.06^10 - 1)/0.06] = $5,272.32. Qtr: 200 × [(1.03^20 - 1)/0.03] = $5,374.07.',
          formulaLatex: 'FV_{\\text{semi}} = \\$5,272.32, \\quad FV_{\\text{qtr}} = \\$5,374.07',
        },
        {
          label: 'Part B (5-26): Maximum Car Price',
          detail: '48 mo: 4,000 + 350 × 37.97396 = $17,290.89. 60 mo: 4,000 + 350 × 44.95504 = $19,734.26.',
          formulaLatex: 'P_{48} = \\$17,290.89, \\quad P_{60} = \\$19,734.26',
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
        'Part A (5-21): A lottery winner chooses among: $62M lump sum today, 10 end-of-year payments of $9.5M (ordinary annuity), or 30 end-of-year payments of $5.6M (ordinary annuity). At a 7% discount rate, find the PV of the 10-year and 30-year annuity options.\n\nPart B (5-27): Bank B pays 1.75% APR compounded daily (365-day year). Compute Bank B’s Effective Annual Rate (EFF%).\n\nPart C (5-29): A bank loans money at 9% nominal APR compounded daily on a 360-day year. What is the effective 90-day borrowing rate?',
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
          label: 'Part A (5-21): Ordinary Annuity Lottery Options',
          detail: '10-yr: 9.5M × PVIFA(7%,10) = $66,724,024.64. 30-yr: 5.6M × PVIFA(7%,30) = $69,490,630.63 (best!).',
          formulaLatex: 'PV_{30} = \\$69,490,630.63 > PV_{10} > \\$62\\text{M}',
        },
        {
          label: 'Parts B & C (5-27 & 5-29): Daily EFF% and 90-Day Rate',
          detail: '5-27: (1 + 0.0175/365)^365 − 1 = 1.7654%. 5-29: (1 + 0.09/360)^90 − 1 = 2.2752% ≈ 2.28%.',
          formulaLatex: '\\text{EFF}_{B} = 1.7654\\%, \\quad r_{90\\text{d}} = 2.28\\%',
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
        'Part A (5-30): At age 25, twins Allison and Leslie each start with $10,000 and add $5,000/yr at the end of every year. Allison earns 8%; Leslie earns 13%. Find the exact age when each reaches $1,000,000, and how much Allison must deposit each year (starting with the same $10,000 at 25) to reach $1,000,000 at the same age as Leslie.\n\nPart B (5-32): You need $10,000 exactly 6 years from today. You will deposit $1,500 at the end of Years 1 through 5 in an account paying 5%. How much must you deposit at Year 6 to hit $10,000?',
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
          label: 'Part A (5-30): Log-Solve for Years & Required PMT',
          detail: 'Allison: (1.08)^N = (1M×0.08 + 5,000)/(10k×0.08 + 5,000) = 85,000/5,800 → N = 34.89 → age 59.89. Leslie: N = 25.08 → age 50.08. To match at N = 25.08, Allison FV of $10k = 10k(1.08)^25.08 = $68,895 → remaining $931,105 ÷ FVIFA(8%, 25.08) = $12,649.64.',
          formulaLatex: '\\text{Age}_A = 59.89, \\quad \\text{Age}_L = 50.08, \\quad \\text{PMT}_A = \\$12,649.64',
        },
        {
          label: 'Part B (5-32): Six-Year Target Final Deposit',
          detail: 'FV at Yr 5 = 1,500 × FVIFA(5%, 5) = $8,288.45. Grown 1 more year to Yr 6: 8,288.45 × 1.05 = $8,702.87. Deposit_6 = 10,000 − 8,702.87 = $1,297.13.',
          formulaLatex: '\\text{Deposit}_6 = \\$10,000 - \\$8,702.87 = \\$1,297.13',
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
        'Part A (5-35): You finance $126,000 at 5% annual interest (end-of-year annual payments). Find the annual payment under (a) a 3-year amortization, and (b) a 30-year amortization. If written as a 30-year loan with a 3-year balloon, find the total Year-3 balloon payment (Year-3 regular payment + ending remaining balance).\n\nPart B (5-37): You buy an iPhone for $372.71 on a credit card charging 18% nominal APR (1.5%/month). Compute exact months to pay off at $10/month vs. $35/month.',
      parts: [
        { id: 'tvm_p8_a', label: '5-35a: 3-year amortized annual PMT', unit: '$', expected: 46268.28, tolerance: 10, decimals: 2 },
        { id: 'tvm_p8_b', label: '5-35b: 30-year amortized annual PMT', unit: '$', expected: 8196.48, tolerance: 5, decimals: 2 },
        { id: 'tvm_p8_c', label: '5-35c: Total Year-3 payment (PMT + remaining balance)', unit: '$', expected: 128217.83, tolerance: 25, decimals: 2 },
        { id: 'tvm_p8_d', label: '5-37a: Months to pay off at $10/mo', unit: 'mos', expected: 55.00, tolerance: 0.2, decimals: 2 },
        { id: 'tvm_p8_e', label: '5-37b: Months to pay off at $35/mo', unit: 'mos', expected: 11.69, tolerance: 0.2, decimals: 2 },
      ],
      hints: [
        '5-35c: After 3 payments on the 30-year schedule, ending balance is $120,021.34; add $8,196.48 Year-3 payment = $128,217.83.',
        '5-37: Monthly rate r = 0.18 / 12 = 1.5%. N = −ln(1 − PV·r / PMT) / ln(1 + r).',
      ],
      manualFormula: 'Bal_3 = PMT_30 × PVIFA(5%, 27); N = −ln(1 − PV·r/PMT) / ln(1+r)',
      solutionSteps: [
        {
          label: 'Part A (5-35): 3-Yr vs. 30-Yr Balloon Mortgage',
          detail: 'PMT_3 = 126,000 / PVIFA(5%,3) = $46,268.28. PMT_30 = 126,000 / PVIFA(5%,30) = $8,196.48. Balance after Year 3 = 8,196.48 × PVIFA(5%, 27) = $120,021.34, so total due at t=3 is 120,021.34 + 8,196.48 = $128,217.83.',
          formulaLatex: '\\text{Total Year 3 Balloon} = \\$120,021.34 + \\$8,196.48 = \\$128,217.83',
        },
        {
          label: 'Part B (5-37): Months to Pay Off Credit Card @ 1.5%/mo',
          detail: 'At $10: −ln(1 − 372.71×0.015/10)/ln(1.015) = 54.999 ≈ 55 months. At $35: −ln(1 − 5.59065/35)/ln(1.015) = 11.69 ≈ 12 months.',
          formulaLatex: 'N_{10} = 55.00\\text{ mos}, \\quad N_{35} = 11.69\\text{ mos}',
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
        'Today is December 31, 2017 (t = 0). A plaintiff won a lawsuit over a January 2016 accident. Scheduled 2016 annual salary was $36,000 (assumed received Dec 31, 2016) and would have grown 3% per year across 5 working years total (Dec 31, 2016 through Dec 31, 2020 — 2 past/current years plus 3 future working years after age 62). She is also awarded $300,000 for pain & suffering and $60,000 for legal expenses valued as of Dec 31, 2017. All amounts are adjusted at 8% annual compound interest to the single check payment date on December 31, 2018 (t = +1). Compute (a) Dec 31, 2018 value of all 5 lost wages ($), (b) Dec 31, 2018 value of pain + legal damages ($), and (c) total settlement check on Dec 31, 2018 ($).',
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
          label: 'Step 1: Escalate 5 Years of Lost Wages & Align to Dec 31, 2018 at 8%',
          detail: '2016: 36,000(1.08)^2 = $41,990.40; 2017: 37,080(1.08) = $40,046.40; 2018: $38,192.40; 2019: 39,338.17/1.08 = $36,424.23; 2020: 40,518.32/1.08^2 = $34,737.93 → Sum = $191,391.36.',
          formulaLatex: 'PV_{2018}(\\text{Wages}) = \\$191,391.36',
        },
        {
          label: 'Step 2: Compound Pain/Legal Award 1 Year & Total Check',
          detail: '($300,000 + $60,000) × 1.08 = $388,800.00. Total Check = $191,391.36 + $388,800.00 = $580,191.36 (App. B: $580,191).',
          formulaLatex: '\\text{Total Check} = \\$191,391.36 + \\$388,800.00 = \\$580,191',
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
        'Part A (5-41f/g): An ordinary annuity pays $1,000/yr for 5 years at 15%. Compute (1) Annuity Due PV ($) and (2) Annuity Due FV ($).\nPart B (5-41i): A 10-year, $1,000 loan at 8% requires equal annual payments. Compute the Annuity Due annual payment ($).\nPart C (5-41k): Bank D pays 6% nominal APR compounded monthly and Bank E pays 6% compounded daily (365 days). Compute (1) Bank E’s 2-year FV on $5,000 ($), and (2) required BEGINNING-of-month deposit to Bank D (12 monthly deposits starting today) to reach $5,000 at Year 1 ($).\nPart D (5-41l): You borrow $15,000 at 8% annual interest amortized over 4 equal end-of-year installments. Compute Year-2 Interest paid ($).',
      parts: [
        { id: 'tvm_p10_a', label: '5-41g: 5-yr $1,000 @ 15% Annuity Due PV', unit: '$', expected: 3854.98, tolerance: 2, decimals: 2 },
        { id: 'tvm_p10_b', label: '5-41g: 5-yr $1,000 @ 15% Annuity Due FV', unit: '$', expected: 7753.74, tolerance: 3, decimals: 2 },
        { id: 'tvm_p10_c', label: '5-41i: 10-yr $1,000 @ 8% Annuity Due PMT', unit: '$', expected: 137.99, tolerance: 0.25, decimals: 2 },
        { id: 'tvm_p10_d', label: '5-41k: Bank E (6% daily) 2-yr FV of $5,000', unit: '$', expected: 5637.43, tolerance: 2, decimals: 2 },
        { id: 'tvm_p10_e', label: '5-41k3: Bank D monthly due deposit for $5,000', unit: '$', expected: 403.32, tolerance: 0.5, decimals: 2 },
        { id: 'tvm_p10_f', label: '5-41l: $15,000 4-yr @ 8% Year-2 Interest', unit: '$', expected: 933.78, tolerance: 1, decimals: 2 },
      ],
      hints: [
        '5-41g: Multiply ordinary PVIFA(15%,5) = 3.35216 and FVIFA(15%,5) = 6.74238 by 1.15. For 5-41i due PMT, divide ordinary PMT ($149.03) by 1.08.',
        '5-41k3: r_mo = 0.06/12 = 0.5%, N = 12 → FVIFA_due = [(1.005^12 − 1)/0.005] × 1.005 = 12.3972 → 5,000 / 12.3972.',
        '5-41l: PMT = 15,000 / PVIFA(8%, 4) = $4,528.81 → Yr-1 Int = $1,200 → Yr-1 End Bal = $11,671.19 → Yr-2 Int = 0.08 × 11,671.19.',
      ],
      manualFormula: 'PMT_due = Goal / [FVIFA(r,N)(1+r)]; Int_2 = r × (PV − (PMT − r·PV))',
      solutionSteps: [
        {
          label: 'Parts A & B (5-41g & i): Annuity Due Factors',
          detail: 'PV_due = 1,000(3.352155)(1.15) = $3,854.98; FV_due = 1,000(6.742381)(1.15) = $7,753.74. 10-yr due PMT = (1,000/6.710081)/1.08 = $137.99.',
          formulaLatex: 'PVA_{\\text{due}} = \\$3,854.98, \\quad FVA_{\\text{due}} = \\$7,753.74, \\quad PMT_{\\text{due}} = \\$137.99',
        },
        {
          label: 'Parts C & D (5-41k & l): Daily FV, Monthly Due Savings & Loan Year-2 Int',
          detail: 'Bank E: 5,000(1 + 0.06/365)^730 = $5,637.43. Bank D: 5,000 / [FVIFA(0.5%,12)×1.005] = $403.32. Loan: PMT = $4,528.81, EndBal_1 = $11,671.19 → Int_2 = $933.78.',
          formulaLatex: 'PMT_D = \\$403.32, \\quad \\text{Int}_2 = \\$933.78',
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
        'Part A (5-42h First National Bank): A 20-year-old invests $1,825 at the end of every year at 8% until age 65 (45 yrs); a 40-year-old invests $1,825/yr at 8% for 25 yrs. Find (1) 20-yr-old’s balance at age 65 ($) and (2) annual deposit the 40-yr-old needs to match the 20-yr-old’s age-65 nest egg ($).\nPart B (5-42l): An account pays 4% nominal APR compounded semiannually (2% per 6 months) and receives $100 at the end of Years 1, 2, and 3 (Periods 2, 4, and 6). Find its Year-3 FV ($) and Today PV ($).\nPart C (5-5 & 5-17): (1) Starting with $33,556.25 and adding $5,000/yr at 12%, how many years to hit $220,000? (2) A $230,000 loan charges $20,430.31/yr for 30 years — what is the annual interest rate (%)?',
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
          label: 'Parts A & B (5-42h & l): Early Start & Frequency Alignment',
          detail: '5-42h: FV_45 = 1,825 × FVIFA(8%,45) = $705,372.75. Required 25-yr PMT = 705,372.75 / 73.10594 = $9,648.64. 5-42l: EAR = 4.04% → FV = 100×FVIFA(4.04%,3) = $312.28; PV = 100×PVIFA(4.04%,3) = $277.30.',
          formulaLatex: 'FV_{45} = \\$705,372.75, \\quad PMT_{25} = \\$9,648.64, \\quad FV_{42l} = \\$312.28',
        },
        {
          label: 'Parts C (5-5 & 5-17): Exact Log Horizon & Annuity Rate Check',
          detail: '5-5: N = ln(31,400/9,026.75)/ln(1.12) = 11.00 yrs. 5-17: Check PVIFA(8%, 30) = 11.25778 → 230,000 / 11.25778 = $20,430.31 → rate = 8.00%.',
          formulaLatex: 'N_{5\\text{-}5} = 11.00\\text{ yrs}, \\quad I_{5\\text{-}17} = 8.00\\%',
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
        'Part A (5-12c/d): (1) Borrow $65,000 and repay a single $98,319 lump sum in 14 years — find annual rate (%). (2) Borrow $15,000 and repay $4,058.60/yr for 5 years — find annual rate (%).\nPart B (5-22c): Jan holds a $10,000, 10-yr, 10% nominal semiannual mortgage (PMT = $802.43 every 6 mos). Compute total Year-1 Schedule B interest received across BOTH Payments 1 & 2 ($).\nPart C (5-34): Amortize $19,000 over 3 equal annual payments at 8%. Compute (1) annual PMT ($), (2) Year-2 Interest share of PMT (%), and (3) Year-3 Principal share of PMT (%).',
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
          label: 'Parts A & B (5-12 & 5-22c): Rate Solving & Year-1 Semiannual Interest',
          detail: '5-12c: (98,319/65,000)^(1/14)−1 = 3.00%. 5-12d: PVIFA(11%,5) = 3.6959 → 11.00%. 5-22c: Int_1 ($500.00) + Int_2 ($484.88) = $984.88.',
          formulaLatex: 'r_{12c} = 3.00\\%, \\quad r_{12d} = 11.00\\%, \\quad \\text{Int}_{\\text{Yr1}} = \\$984.88',
        },
        {
          label: 'Part C (5-34): Amortization Percentage Schedule',
          detail: 'PMT = 19,000/PVIFA(8%,3) = $7,372.64. Yr 1: Int=$1,520, Princ=$5,852.64, EndBal=$13,147.36. Yr 2: Int=$1,051.79 (14.27%), Princ=$6,320.85 (85.73%), EndBal=$6,826.52. Yr 3: Int=$546.12 (7.41%), Princ=$6,826.52 (92.59%).',
          formulaLatex: '\\text{Int}_2\\% = 14.27\\%, \\qquad \\text{Princ}_3\\% = 92.59\\%',
        },
      ],
    },
  ],
};
