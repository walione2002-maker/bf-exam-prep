import type { ModuleSectionContent } from '../../types';

export const tvmData: ModuleSectionContent = {
  id: 'tvm',
  overview:
    'Time Value of Money (Syllabus Ch 5 · Brigham & Ehrhardt 16e Ch 4) is the mathematical backbone of every valuation, WACC, and capital budgeting problem on your 3-hour final. Master timelines, compounding vs. discounting, ordinary vs. due annuities, perpetuities, uneven cash flows, EAR vs. nominal APR, and loan amortization.',
  learningGoals: [
    'Construct exact cash flow timelines and convert annual rates/years into periodic rates (I_PER = I_NOM / M) and periods (N × M).',
    'Compute Future Value and Present Value for lump sums, ordinary annuities (period-end), annuities due (period-start), perpetuities, and uneven cash flow streams.',
    'Compare borrowing/investment offers fairly using Effective Annual Rate (EAR) across semiannual, quarterly, monthly, and daily compounding.',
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
      note: 'Payments at END of each period (t = 1..N)',
    },
    {
      label: 'Annuity Due Conversion',
      latex: 'PVA_{\\text{Due}} = PVA_{\\text{Ord}}(1 + I) \\qquad FVA_{\\text{Due}} = FVA_{\\text{Ord}}(1 + I)',
      note: 'Payments at BEGINNING of each period (t = 0..N−1)',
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
      title: 'Step 2 — Ordinary Annuity (Period-End) vs. Annuity Due (Period-Start)',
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
  conceptSections: [
    {
      id: 'tvm-c1',
      number: '01',
      title: 'Timelines, Compounding & Discounting Lump Sums',
      subtitle: 'How money changes value across time—moving cash forward (FV) or backward (PV), and solving for I or N.',
      intuition: [
        'Suppose someone offers you $1,000 today or $1,000 in five years. Even without inflation, $1,000 today is worth strictly more because you can place it in a bank account or bond today and let interest earn interest on itself—a mechanism Albert Einstein famously called compounding. Notice how the gain accelerates over time: if you earn 10% on $1,000, Year 1 adds $100, Year 2 adds $110 (10% of $1,100), and by Year 20 that same $1,000 grows to $6,727.50.',
        'Discounting is simply compounding run in reverse. Asking "What is $1,000 five years from now worth to me today if my opportunity cost is 8%?" really asks: "How much cash would I need to deposit today at 8% so it compounds into exactly $1,000 in Year 5?" Whenever cash sits further in the future or the discount rate rises, its Present Value shrinks—just like viewing an object through a longer telescope makes it look smaller.',
        'Every time value problem starts with a timeline drawn from t = 0 (today) to t = N. Think of tick marks as exact calendar boundaries: "t = 1" means one full period has elapsed from today. Counting the gaps between tick marks eliminates virtually every off-by-one exam error when deposits start at Year 1 or Year 2 instead of Year 0.',
      ],
      formulaLatex: 'FV_N = PV(1 + I)^N \\qquad PV = \\frac{FV_N}{(1 + I)^N} \\qquad I = \\left(\\frac{FV_N}{PV}\\right)^{1/N} - 1 \\qquad N = \\frac{\\ln(FV_N / PV)}{\\ln(1 + I)}',
      formulaNote: 'Four algebra rearrangements of the exact same single cash-flow equation',
      symbolLegend: [
        { symbol: 'PV', meaning: 'Present Value today (t = 0) or at the start of the window' },
        { symbol: 'FV_N', meaning: 'Future Value at the end of period N' },
        { symbol: 'I', meaning: 'Opportunity cost / periodic interest rate per period (as decimal)' },
        { symbol: 'N', meaning: 'Number of compounding periods between PV and FV dates' },
      ],
      deepExplanation: [
        'On any single lump-sum problem, four variables appear in the equation (PV, FV_N, I, and N), with PMT fixed at 0. Given any three, you can solve cleanly for the fourth. Algebraically, solving for N requires natural logarithms ln(FV/PV) / ln(1 + I), while solving for I uses the N-th root (FV/PV)^(1/N) - 1.',
        'Never confuse simple total percentage growth with compound annual growth rate (CAGR)! If a company doubles earnings from $6M to $12M over 5 years, total growth is 100%, so a careless student divides 100% / 5 = 20% per year. In reality, 20% compounded for 5 years yields (1.20)^5 - 1 = 148.8%! Using exact TVM math, (12/6)^(1/5) - 1 = 14.87% per year.',
        'Mental sanity check on exams — Rule of 72: to estimate how long it takes money to double, divide 72 by the annual percentage rate (for example, at 8%, doubling takes roughly 72 / 8 = 9 years; exact answer ln(2)/ln(1.08) = 9.006 years!). Always do this 3-second check so sign-flip errors or misplaced decimals stand out immediately.',
      ],
      walkthrough: {
        title: 'Doubling Money & Solving Growth Over 10 Years',
        sourceRef: 'Brigham & Ehrhardt 16e · Prob 4-10 & 4-22',
        scenario: 'You invest $500 today for 10 years at 6% annually. Separately, Washington-Pacific invests $4 million in timberland and expects to sell it in 10 years for $8 million. Find (a) FV of the $500, and (b) W-P’s compound annual rate of return.',
        steps: [
          {
            label: 'Step 1: Compound $500 forward 10 years at 6%',
            detail: 'Multiply initial PV by (1 + 0.06)^10 = 1.790848.',
            formulaLatex: 'FV_{10} = \\$500(1.06)^{10} = \\$500(1.790848) = \\$895.42',
          },
          {
            label: 'Step 2: Solve for implied annual return I on timberland',
            detail: 'Set FV = $8M, PV = $4M, N = 10, take the 10th root of (8/4) = 2.0, and subtract 1.',
            formulaLatex: 'I = \\left(\\frac{\\$8\\text{M}}{\\$4\\text{M}}\\right)^{1/10} - 1 = 2^{0.10} - 1 = 1.07177 - 1 = 7.18\\%',
          },
        ],
        finalAnswer: '(a) $895.42 · (b) 7.18% per year',
        calculatorKeystrokes: 'I = (FV/PV)^(1/N) − 1 = (8/4)^(1/10) − 1 = 2^0.10 − 1 = 7.18%',
      },
      commonMistake: {
        trap: 'Dividing total % growth by N instead of taking the N-th root in I = (FV/PV)^(1/N) − 1',
        whyWrong: 'Simple division treats growth as linear (100% / 10 = 10%/yr), ignoring that each year’s return compounds on top of prior years’ gains.',
        howToAvoid: 'Always use exact compounding: I = (FV / PV)^(1/N) − 1, or for periods N = ln(FV / PV) / ln(1 + I). Check doubling time quickly with Rule of 72 / I%!',
      },
      practice: {
        mcq: {
          id: 'tvm_c1_mcq',
          question: 'Hanebury Corp.’s sales grew from $6 million to $12 million over 5 years. Why is its annual compound growth rate LESS than 100% / 5 = 20%?',
          options: [
            'Because corporate taxes reduce reported revenue growth each year',
            'Because annual growth compounds on top of prior years’ larger base, so 14.87% per year compounded 5 times already doubles sales',
            'Because sales growth uses simple interest while stock returns use compound interest',
            'Because future sales must be discounted back to t = 0 before dividing by 5',
          ],
          correctIndex: 1,
          explanation: 'Compounding earns growth on previous growth. Starting at 1.00, (1.1487)^5 = 2.00, whereas (1.20)^5 = 2.488 (+148.8%). Always solve (FV/PV)^(1/N) - 1 rather than dividing total growth by N.',
        },
        numerical: {
          id: 'tvm_c1_num',
          title: 'Problems 4-3 & 4-4 · Retirement Rate & Doubling Time',
          sourceRef: '16e Problems 4-3 & 4-4',
          difficulty: 'Core',
          marks: 6,
          prompt: 'Part A (4-3): Your parents currently have $250,000 and want $1,000,000 when they retire in 18 years without saving extra money. What annual compound rate must they earn?\nPart B (4-4): If you deposit money today at 6.5% annual interest, how many years will it take to double?',
          parts: [
            { id: 'rate', label: 'A. Required annual return (%)', unit: '%', expected: 8.01, tolerance: 0.05, decimals: 2 },
            { id: 'years', label: 'B. Years to double at 6.5% (yrs)', unit: 'yrs', expected: 11.01, tolerance: 0.05, decimals: 2 },
          ],
          hints: [
            'Part A: Solve (1,000,000 / 250,000)^(1/18) - 1 = 4^(1/18) - 1.',
            'Part B: N = ln(2) / ln(1.065). Check Rule of 72: 72 / 6.5 ≈ 11.1 years!',
          ],
          calculatorKeystrokes: 'A: I = (1,000,000/250,000)^(1/18) − 1 = 8.01% | B: N = ln(2) / ln(1.065) = 11.01 yrs',
          solutionSteps: [
            {
              label: 'Part A: Solve Compound Return I',
              detail: 'Money must quadruple (4×) over 18 years.',
              formulaLatex: 'I = (4)^{1/18} - 1 = 1.08006 - 1 = 8.01\\%',
            },
            {
              label: 'Part B: Solve Exact Doubling Periods N',
              detail: 'Use logarithms with ratio 2 and growth factor 1.065.',
              formulaLatex: 'N = \\frac{\\ln(2)}{\\ln(1.065)} = \\frac{0.693147}{0.062975} = 11.01\\text{ years}',
            },
          ],
        },
      },
    },
    {
      id: 'tvm-c2',
      number: '02',
      title: 'Ordinary Annuities, Annuities Due & Deferred Streams',
      subtitle: 'Equal repeating payments—understanding the exact (1 + I) 1-period shift between Period-End and Period-Start.',
      intuition: [
        'Instead of paying a lump sum once, imagine paying or receiving the exact same dollar amount—say $400 rent, a car loan installment, or a pension deposit—every single period for N years. Rather than writing out 10 or 30 separate PV/FV terms, TVM packs the entire series into a single closed-form annuity multiplier.',
        'The single most important question to ask before touching any formula is WHEN each payment lands inside its period. An Ordinary (or Deferred) Annuity pays at the END of each period (t = 1, 2, ..., N)—just like home mortgages, car loans, and corporate bond coupons. An Annuity Due pays at the BEGINNING of each period (t = 0, 1, ..., N-1)—just like apartment rent, car leases, and insurance premiums.',
        'Picture two identical 5-year leases paying $400/year at 10%: Lease 1 (Ordinary) pays at t = 1..5; Lease 2 (Due) pays one period earlier at t = 0..4. Because every single dollar in Lease 2 arrives 1 period sooner, each cash flow loses 1 fewer period of discounting (for PV) and earns 1 extra period of compounding (for FV). That means an Annuity Due is ALWAYS worth exactly (1 + I) times the matching Ordinary Annuity!',
      ],
      formulaLatex: 'PVA_{\\text{Ord}} = PMT\\left[\\frac{1 - (1+I)^{-N}}{I}\\right] \\qquad FVA_{\\text{Ord}} = PMT\\left[\\frac{(1+I)^N - 1}{I}\\right] \\qquad \\text{Due} = \\text{Ord} \\times (1 + I)',
      formulaNote: 'Always compute the Ordinary Annuity factor first, then multiply by (1 + I) whenever payments begin today (t = 0)',
      symbolLegend: [
        { symbol: 'PMT', meaning: 'Constant cash flow paid or received each period' },
        { symbol: 'PVA_Ord', meaning: 'Present Value 1 period BEFORE the first payment (at t = 0 if 1st payment is t = 1)' },
        { symbol: 'FVA_Ord', meaning: 'Future Value ON the exact date of the final payment (at t = N)' },
        { symbol: '(1 + I)', meaning: 'Exact 1-period shift converting Ordinary (Period-End) into Annuity Due (Period-Start)' },
      ],
      deepExplanation: [
        'Keep the two geometric anchor rules burned into memory: (1) The Ordinary Annuity PV formula ALWAYS lands ONE period BEFORE the first cash flow. So if an annuity pays $1,000 at t = 4, 5, 6, 7, 8 (five payments), plugging N = 5 gives its lump-sum value at t = 3! Then discount that t = 3 lump sum back 3 more years to t = 0 by dividing by (1+I)^3.',
        '(2) Conversely, the Ordinary Annuity FV formula ALWAYS lands ON the exact date of the FINAL payment. If you deposit $500 at t = 1, 2, 3 and then leave the money untouched during Year 4, N = 3 gives the balance at t = 3, which must then be compounded 1 extra year × (1+I) to t = 4.',
        'On a handwritten exam, you don’t need a separate Annuity Due formula to memorize: simply evaluate the Ordinary Annuity formula at t = 1..N first, then multiply the entire result by (1 + I) whenever payments start today at t = 0!',
      ],
      walkthrough: {
        title: 'Comparing Ordinary Annuity vs. Annuity Due (PV and FV)',
        sourceRef: 'Brigham & Ehrhardt 16e · Prob 4-6 & 4-12a',
        scenario: 'Compute (a) the FV of a 5-year, 7% ordinary annuity paying $300/year, and (b) its FV if it is an annuity due. Also find (c) the FV of a 10-year, 10% annuity due paying $400/year.',
        steps: [
          {
            label: 'Step 1: 5-Year Ordinary FV at t = 5',
            detail: 'Multiply $300 by the 5-yr 7% FVA factor [(1.07^5 - 1) / 0.07] = 5.750739.',
            formulaLatex: 'FVA_5 = \\$300\\left[\\frac{1.07^5 - 1}{0.07}\\right] = \\$300(5.750739) = \\$1,725.22',
          },
          {
            label: 'Step 2: Shift to Annuity Due (5 Years, 7%)',
            detail: 'Every payment compounds 1 extra year, so multiply ordinary FV by 1.07.',
            formulaLatex: 'FVA_{5,\\text{Due}} = \\$1,725.22 \\times 1.07 = \\$1,845.99',
          },
          {
            label: 'Step 3: 10-Year $400 Annuity Due at 10%',
            detail: 'Ordinary FVA = 400 × [(1.10^10 - 1)/0.10] = 400(15.937425) = $6,374.97. Multiply by 1.10.',
            formulaLatex: 'FVA_{10,\\text{Due}} = \\$6,374.97 \\times 1.10 = \\$7,012.46',
          },
        ],
        finalAnswer: '(a) $1,725.22 · (b) $1,845.99 · (c) $7,012.46',
        calculatorKeystrokes: 'FVA_Ord = 300 × [(1.07^5 − 1)/0.07] = $1,725.22 → FVA_Due = 1,725.22 × 1.07 = $1,845.99',
      },
      commonMistake: {
        trap: 'Misaligning deferred annuities (counting total timeline years instead of payment count N)',
        whyWrong: 'Suppose a deferred scholarship pays $10,000/yr starting at t = 3 through t = 6. Students often set N = 6 or discount from t = 3 back 3 years instead of discounting from t = 2 back 2 years.',
        howToAvoid: 'Draw the timeline! Count payments (4 payments → N = 4). The ordinary PV lands 1 period BEFORE the first payment (3 - 1 = t = 2), so multiply PV_2 by (1+I)^(-2).',
      },
      practice: {
        mcq: {
          id: 'tvm_c2_mcq',
          question: 'Which statement accurately describes the relationship between an Ordinary Annuity and an identical Annuity Due at any positive interest rate I > 0?',
          options: [
            'The Annuity Due has a higher FV, but a lower PV than the Ordinary Annuity',
            'Both the PV and the FV of an Annuity Due equal exactly (1 + I) times those of an Ordinary Annuity',
            'Annuity Due payments start at t = 1 and end at t = N + 1',
            'When I = 0%, the Annuity Due is worth (1 + N) times more than the Ordinary Annuity',
          ],
          correctIndex: 1,
          explanation: 'Shifting every cash flow 1 period earlier removes one discount factor (making PV larger by 1+I) AND adds one compounding period (making FV larger by 1+I). At I = 0%, both simply equal N × PMT.',
        },
        numerical: {
          id: 'tvm_c2_num',
          title: 'Problem 4-13 · Ordinary vs. Annuity Due Present Value',
          sourceRef: '16e Problem 4-13',
          difficulty: 'Core',
          marks: 6,
          prompt: 'Calculate the present value of a 10-year annuity paying $400 per year when the discount rate is 10%, assuming (a) an ordinary annuity (payments at Years 1–10) and (b) an annuity due (payments at Years 0–9).',
          parts: [
            { id: 'ord', label: 'a. Present value of ordinary annuity ($)', unit: '$', expected: 2457.83, tolerance: 0.1, decimals: 2 },
            { id: 'due', label: 'b. Present value of annuity due ($)', unit: '$', expected: 2703.61, tolerance: 0.1, decimals: 2 },
          ],
          hints: [
            'Ordinary PV factor at 10% for 10 years: [1 - (1.10)^(-10)] / 0.10 = 6.144567.',
            'Annuity Due PV = Ordinary PV × (1.10).',
          ],
          calculatorKeystrokes: 'PVA_Ord = 400 × [(1 − 1.10^-10)/0.10] = $2,457.83 → PVA_Due = 2,457.83 × 1.10 = $2,703.61',
          solutionSteps: [
            {
              label: 'a. Ordinary Annuity Present Value',
              detail: 'Apply the Ordinary (Period-End) PV factor for N = 10, I = 10%.',
              formulaLatex: 'PVA_{\\text{Ord}} = \\$400\\left[\\frac{1 - 1.10^{-10}}{0.10}\\right] = \\$400(6.144567) = \\$2,457.83',
            },
            {
              label: 'b. Annuity Due Present Value',
              detail: 'Each payment arrives 1 year sooner, so multiply ordinary PV by (1 + 0.10).',
              formulaLatex: 'PVA_{\\text{Due}} = \\$2,457.83 \\times 1.10 = \\$2,703.61',
            },
          ],
        },
      },
    },
    {
      id: 'tvm-c3',
      number: '03',
      title: 'Perpetuities & Uneven Cash Flow Streams',
      subtitle: 'Handling infinite equal streams (PMT / I) and pricing irregular multi-year cash flows.',
      intuition: [
        'What is the present value of a promise to pay you $100 every year FOREVER—never stopping? At first an infinite sum sounds infinite, yet money far in the future is discounted so heavily ($100 in Year 100 at 7% is worth just $0.12 today!) that the infinite series converges to an astonishingly simple fraction: PMT / I.',
        'Why does PV = PMT / I make intuitive sense? Suppose you want a bank account that yields $100 every year forever without ever touching your original principal. At a 7% interest rate, you simply solve: 0.07 × Principal = $100 → Principal = $100 / 0.07 = $1,428.57! Because you only withdraw the interest each year, the principal stays $1,428.57 forever.',
        'By contrast, corporate projects and nonconstant dividends produce UNEVEN cash flows (e.g., $100, $400, $400, $400, $300). No single annuity factor covers irregular cash flows in one shot—you either discount each CF_t/(1+I)^t individually term by term, or discount any repeating middle stretch ($400 in Years 2–4) as a deferred annuity shifted back to t = 0.',
      ],
      formulaLatex: 'PV_{\\text{Perp}} = \\frac{PMT}{I} \\qquad PV_{\\text{Uneven}} = \\sum_{t=1}^N \\frac{CF_t}{(1+I)^t} \\qquad FV_{\\text{Uneven}} = PV_{\\text{Uneven}}(1+I)^N',
      formulaNote: 'Notice a Perpetuity has NO finite Future Value (N → ∞), whereas Uneven Streams sum individual discounted cash flows',
      symbolLegend: [
        { symbol: 'PV_Perp', meaning: 'Value 1 period BEFORE the first infinite payment (PMT_1 / I)' },
        { symbol: 'CF_t', meaning: 'Specific cash flow occurring at end of period t' },
        { symbol: 't = 1..N', meaning: 'Exact timing exponent matching each cash flow’s position on the timeline' },
      ],
      deepExplanation: [
        'Notice how sensitive perpetuities are to interest rates! Because there is no principal maturity date to anchor the value, doubling the discount rate from 7% to 14% cuts a perpetuity’s value EXACTLY in half ($1,428.57 down to $714.29). This exact formula becomes the foundation of Preferred Stock (V_ps = D_ps / r_ps) in Ch 7 and terminal values when g = 0.',
        'For uneven cash flows, two smart algebraic shortcuts save precious time on a 3-hour exam: (1) To get FV_N of an uneven stream cleanly, compute PV_0 first by summing CF_t/(1+I)^t, then compound that single lump sum forward in one step: FV_N = PV_0 × (1 + I)^N!',
        '(2) Never shift exponents when a year pays $0! If Year 1 and Year 2 pay $0 before Year 3 pays $500, keep t = 3 in the denominator of $500 / (1 + I)^3—never accidentally discount Year 3 cash by (1 + I)^1!',
      ],
      walkthrough: {
        title: 'Pricing a 6-Year Uneven Cash Flow Stream (Both PV and FV)',
        sourceRef: 'Brigham & Ehrhardt 16e · Prob 4-7',
        scenario: 'An investment pays $100 at the end of Years 1, 2, and 3; $200 at Year 4; $300 at Year 5; and $500 at Year 6. At 8% annual interest, find both its Present Value (t = 0) and Future Value (t = 6).',
        steps: [
          {
            label: 'Step 1: Discount Years 1–3 as a 3-year $100 annuity + individual later years',
            detail: 'PVA(3 yrs, 8%) = 100 × 2.577097 = $257.71; add Year 4 ($200/1.08^4 = $147.01), Year 5 ($300/1.08^5 = $204.17), Year 6 ($500/1.08^6 = $315.08).',
            formulaLatex: 'PV = 257.71 + 147.01 + 204.17 + 315.08 = \\$923.98',
          },
          {
            label: 'Step 2: Compound PV_0 forward 6 years to obtain FV_6',
            detail: 'Instead of compounding 6 separate terms, compound the single t = 0 equivalent lump sum $923.98 forward 6 years.',
            formulaLatex: 'FV_6 = \\$923.98 \\times (1.08)^6 = \\$923.98(1.586874) = \\$1,466.24',
          },
        ],
        finalAnswer: 'PV = $923.98 · FV_6 = $1,466.24',
        calculatorKeystrokes: 'PV = 100×[(1−1.08^-3)/0.08] + 200/1.08^4 + 300/1.08^5 + 500/1.08^6 = $923.98 → × 1.08^6 = $1,466.24',
      },
      commonMistake: {
        trap: 'Shifting discount exponents (1+I)^t when a middle year pays $0 cash flow',
        whyWrong: 'Skipping a $0 year shrinks the exponent t on every later cash flow, over-valuing distant receipts.',
        howToAvoid: 'Write t = 0, 1, 2, ... explicitly above every cash flow on your paper timeline before discounting CF_t / (1+I)^t.',
      },
      practice: {
        mcq: {
          id: 'tvm_c3_mcq',
          question: 'You are offered a perpetual preferred dividend of $100/year forever. If prevailing interest rates double from 7% to 14%, what happens to its Present Value?',
          options: [
            'It falls slightly because distant payments lose value',
            'It cuts exactly in half, from $1,428.57 down to $714.29',
            'It doubles because the investor earns twice the rate',
            'It remains $1,428.57 because perpetuity payments never stop',
          ],
          correctIndex: 1,
          explanation: 'Since PV = PMT / I, doubling the denominator I from 0.07 to 0.14 divides PV by 2 ($1,428.57 → $714.29). Perpetuities carry extreme interest-rate duration!',
        },
        numerical: {
          id: 'tvm_c3_num',
          title: 'Problems 4-27 & 4-14a · Perpetuity Rate Shock & Uneven Stream A',
          sourceRef: '16e Problems 4-27 & 4-14',
          difficulty: 'Core',
          marks: 6,
          prompt: 'Part A (4-27): What is the PV of a $100 annual perpetuity if rates are 7%? What if rates rise to 14%?\nPart B (4-14a): Cash Stream A pays $100 (Yr 1), $400 (Yr 2), $400 (Yr 3), $400 (Yr 4), and $300 (Yr 5). At an 8% discount rate, what is Stream A’s Present Value?',
          parts: [
            { id: 'p7', label: 'A1. Perpetuity PV at 7% ($)', unit: '$', expected: 1428.57, tolerance: 0.25, decimals: 2 },
            { id: 'p14', label: 'A2. Perpetuity PV at 14% ($)', unit: '$', expected: 714.29, tolerance: 0.25, decimals: 2 },
            { id: 'streamA', label: 'B. PV of Uneven Stream A at 8% ($)', unit: '$', expected: 1251.25, tolerance: 0.25, decimals: 2 },
          ],
          hints: [
            'Perpetuity PV = 100 / 0.07 and 100 / 0.14.',
            'Stream A: 100/1.08 + 400/1.08^2 + 400/1.08^3 + 400/1.08^4 + 300/1.08^5.',
          ],
          calculatorKeystrokes: 'PV_A = 100/1.08 + 400×PVIFA(8%,3)/1.08 + 300/1.08^5 = 92.59 + 954.48 + 204.17 = $1,251.25',
          solutionSteps: [
            {
              label: 'Part A: Perpetuity Values at 7% and 14%',
              detail: 'Divide $100 by 0.07 and 0.14 respectively.',
              formulaLatex: 'PV_{7\\%} = \\frac{100}{0.07} = \\$1,428.57, \\quad PV_{14\\%} = \\frac{100}{0.14} = \\$714.29',
            },
            {
              label: 'Part B: Discount Cash Stream A Term-by-Term',
              detail: 'Sum PV of each year at 8%: 92.59 + 342.94 + 317.53 + 294.01 + 204.17.',
              formulaLatex: 'PV_A = \\frac{100}{1.08} + \\frac{400}{1.08^2} + \\frac{400}{1.08^3} + \\frac{400}{1.08^4} + \\frac{300}{1.08^5} = \\$1,251.25',
            },
          ],
        },
      },
    },
    {
      id: 'tvm-c4',
      number: '04',
      title: 'Nonannual Compounding & Effective Annual Rate (EAR)',
      subtitle: 'Converting quoted APR rates into true periodic rates (I_PER = I_NOM / M) and comparing bank offers fairly.',
      intuition: [
        'Banks love quoting a Nominal Annual Rate (also called APR)—such as "12% compounded monthly" or "8% compounded quarterly." But when a bank credits interest every month instead of once at year-end, you earn interest on last month’s interest all year long! That means a quoted 12% monthly credit card or loan actually costs MORE than 12% over a year.',
        'To compare two different compounding schedules fairly—say 7% compounded annually versus 6.8% compounded daily—you must convert BOTH onto an apples-to-apples annual yardstick called the Effective Annual Rate (EAR). The EAR tells you the exact equivalent once-a-year return that leaves you with the exact same ending balance.',
        'Crucial rule of thumb for formulas: NEVER plug a nominal annual rate I_NOM directly into a timeline when cash flows happen more often than once a year. Always convert BOTH the rate into the Periodic Rate I_PER = I_NOM / M AND the time horizon into total compounding periods N_total = N × M.',
      ],
      formulaLatex: 'I_{\\text{PER}} = \\frac{I_{\\text{NOM}}}{M} \\qquad N_{\\text{total}} = N \\times M \\qquad EAR = \\left(1 + \\frac{I_{\\text{NOM}}}{M}\\right)^M - 1 \\qquad FV_N = PV(1 + I_{\\text{PER}})^{MN}',
      formulaNote: 'Matches compounding frequency M (semiannual M=2, quarterly M=4, monthly M=12, daily M=365)',
      symbolLegend: [
        { symbol: 'I_NOM', meaning: 'Quoted nominal annual rate (APR) stated in loan/deposit contracts' },
        { symbol: 'M', meaning: 'Number of compounding periods per year (2, 4, 12, 365)' },
        { symbol: 'I_PER', meaning: 'Actual rate charged or earned in ONE period (I_NOM / M)' },
        { symbol: 'EAR', meaning: 'True annual percentage return incorporating intra-year compounding' },
      ],
      deepExplanation: [
        'Always verify whether your cash flow frequency matches the rate’s compounding frequency! When payments are monthly AND compounding is monthly (like mortgages or auto loans in Problem 4-8), use I_PER = I_NOM / 12 and N_total = Years × 12 directly.',
        'Watch out for the subtle mismatch case (like Problem 4-28): what if an asset pays ANNUAL coupons ($50 once a year), while your comparison bank rate is "8% nominal compounded quarterly"? You CANNOT discount annual cash flows at 8.00% OR at 2.00%! Instead, convert the quarterly bank rate into its annual equivalent EAR = (1.02)^4 - 1 = 8.2432%, and discount the annual cash flows at 8.2432%!',
        'Only when compounding is strictly annual (M = 1) does I_NOM = I_PER = EAR. For any M > 1, remember the strict inequality: I_PER < I_NOM < EAR.',
      ],
      walkthrough: {
        title: 'Monthly vs. Quarterly vs. Annual Compounding on $500',
        sourceRef: 'Brigham & Ehrhardt 16e · Prob 4-16',
        scenario: 'Find how much $500 grows to in 5 years at a 12% nominal rate if compounded (a) annually (M = 1), (b) quarterly (M = 4), and (c) monthly (M = 12), plus the monthly EAR.',
        steps: [
          {
            label: 'Step 1: Annual (M = 1 → N = 5, I_PER = 12%)',
            detail: 'Single compounding period per year.',
            formulaLatex: 'FV_5 = \\$500(1.12)^5 = \\$881.17',
          },
          {
            label: 'Step 2: Quarterly (M = 4 → N = 20, I_PER = 3%)',
            detail: 'Divide 12% by 4 = 3% per quarter; 5 × 4 = 20 quarters.',
            formulaLatex: 'FV_5 = \\$500(1.03)^{20} = \\$903.06',
          },
          {
            label: 'Step 3: Monthly (M = 12 → N = 60, I_PER = 1%) & Monthly EAR',
            detail: '1% per month for 60 months pushes FV even higher, matching EAR = 12.6825%.',
            formulaLatex: 'FV_5 = \\$500(1.01)^{60} = \\$908.35, \\quad EAR = 1.01^{12} - 1 = 12.6825\\%',
          },
        ],
        finalAnswer: 'Annual $881.17 · Quarterly $903.06 · Monthly $908.35 (EAR = 12.68%)',
        calculatorKeystrokes: 'EAR = (1 + 0.12/12)^12 − 1 = 1.01^12 − 1 = 12.6825%',
      },
      commonMistake: {
        trap: 'Discounting annual cash flows at nominal quarterly/monthly APR instead of EAR',
        whyWrong: 'Annual cash flows occur once per year (M = 1), so discounting them at nominal 8% ignores the intra-year compounding interest your money could earn in the bank.',
        howToAvoid: 'Match your interest rate’s time period to your cash flow’s time step: if cash flows are annual, ALWAYS discount at EAR!',
      },
      practice: {
        mcq: {
          id: 'tvm_c4_mcq',
          question: 'For a loan quoting a positive 8% nominal rate (APR) with monthly compounding (M = 12), which strict ordering holds?',
          options: [
            'EAR < Nominal I_NOM < Periodic I_PER',
            'Periodic I_PER (0.67%) < Nominal I_NOM (8.00%) < EAR (8.30%)',
            'Nominal I_NOM (8.00%) = EAR (8.00%) > Periodic I_PER',
            'Periodic I_PER equals EAR whenever payments occur at month-end',
          ],
          correctIndex: 1,
          explanation: 'Whenever M > 1 and nominal rate > 0, dividing by M yields I_PER < I_NOM, while intra-year interest-on-interest pushes EAR strictly above I_NOM.',
        },
        numerical: {
          id: 'tvm_c4_num',
          title: 'Problems 4-19 & 4-16d · Bank EAR Comparison & Monthly Growth',
          sourceRef: '16e Problems 4-19 & 4-16',
          difficulty: 'Core',
          marks: 6,
          prompt: 'Part A (4-19): Universal Bank pays 7% compounded annually, while Regional Bank pays 6% nominal compounded quarterly. Compute Regional Bank’s Effective Annual Rate (EAR).\nPart B (4-16d): Compute the future value of $500 left for 5 years at 12% nominal compounded monthly.',
          parts: [
            { id: 'reg_ear', label: 'A. Regional Bank EAR (%)', unit: '%', expected: 6.14, tolerance: 0.03, decimals: 2 },
            { id: 'fv_mo', label: 'B. Future value of $500 after 5 yrs monthly ($)', unit: '$', expected: 908.35, tolerance: 0.1, decimals: 2 },
          ],
          hints: [
            'Regional Bank: EAR = (1 + 0.06/4)^4 - 1 = (1.015)^4 - 1.',
            'Monthly compounding for 5 years: N = 60 months, I_PER = 12%/12 = 1%.',
          ],
          calculatorKeystrokes: 'A: EAR = (1 + 0.06/4)^4 − 1 = 1.015^4 − 1 = 6.136% | B: FV = 500 × (1 + 0.12/12)^(5×12) = 500 × 1.01^60 = $908.35',
          solutionSteps: [
            {
              label: 'Part A: Regional Bank EAR',
              detail: 'Quarterly periodic rate is 6% / 4 = 1.50%.',
              formulaLatex: 'EAR_{\\text{Regional}} = (1.015)^4 - 1 = 6.136\\% \\approx 6.14\\% < 7.00\\%',
            },
            {
              label: 'Part B: Monthly Future Value',
              detail: '5 years × 12 = 60 months at 1% monthly.',
              formulaLatex: 'FV = \\$500(1.01)^{60} = \\$908.35',
            },
          ],
        },
      },
    },
    {
      id: 'tvm-c5',
      number: '05',
      title: 'Amortized Loans (Interest vs. Principal Split Over Time)',
      subtitle: 'How fixed-payment mortgages and car loans allocate each installment between interest and principal.',
      intuition: [
        'When you borrow $25,000 for a car or house and agree to repay equal installments over N years, the lender sets a single constant PMT so that the present value of all future PMTs equals $25,000. At first glance you might think interest and principal split evenly 50/50 every month—they do NOT!',
        'In Period 1, you owe the entire $25,000 balance, so interest eats up a large chunk of your payment (10% × $25,000 = $2,500), and only the leftover cash ($6,594.94 - $2,500 = $4,094.94) actually shrinks your debt! Next year, because your balance fell to $20,905.06, interest shrinks to $2,090.51—so MORE of your constant payment goes toward paying off principal.',
        'That snowball continues every single period until Period N’s final principal payment wipes your Ending Balance cleanly to $0.00. Notice why cutting loan maturity in half (e.g., from a 10-year loan to a 5-year loan) does NOT double the payment: in a 10-year loan you owe interest for 5 extra years, so the 5-year payment is less than double!',
      ],
      formulaLatex: '\\text{Interest}_t = \\text{BegBalance}_t \\times I_{\\text{PER}} \\qquad \\text{Principal}_t = PMT - \\text{Interest}_t \\qquad \\text{EndBalance}_t = \\text{BegBalance}_t - \\text{Principal}_t',
      formulaNote: 'Always deduct Interest FIRST from the fixed PMT; whatever remains pays down Principal',
      symbolLegend: [
        { symbol: 'BegBalance_t', meaning: 'Unpaid loan principal at the start of period t (= EndBalance_{t-1})' },
        { symbol: 'PMT', meaning: 'Constant ordinary annuity payment solving PVA(PMT, I_PER, N) = Loan' },
        { symbol: 'Interest_t', meaning: 'Interest paid to lender in period t (declines every period)' },
        { symbol: 'Principal_t', meaning: 'Loan principal retired in period t (rises every period)' },
      ],
      deepExplanation: [
        'For tax problems (like mortgages in Problem 4-29), remember that ONLY the interest portion of each payment is tax-deductible for the borrower and taxable income for the lender—principal repayment is merely returning the lender’s own money.',
        'Never multiply Year 1 interest by 2 for a semiannual loan! In a semiannual loan, Payment 1 pays interest on 100% of the loan balance, reduces principal slightly, and Payment 2 six months later charges interest on a SMALLER remaining balance. Compute Period 1 and Period 2 rows individually and sum Interest_1 + Interest_2.',
        'Shortcuts for finding remaining balance at any future year t without building 30 rows: simply find the Present Value of the REMAINING (N - t) payments at rate I_PER! For example, after Year 2 of a 5-year loan, the remaining balance equals PVA of the last 3 payments.',
      ],
      walkthrough: {
        title: 'First 2 Years of a 5-Year $25,000 Amortized Loan at 10%',
        sourceRef: 'Brigham & Ehrhardt 16e · Prob 4-20a',
        scenario: 'A $25,000 business loan at 10% interest is paid in 5 equal end-of-year installments. Build Rows 1 and 2 of the amortization schedule.',
        steps: [
          {
            label: 'Step 1: Solve Fixed Annual Payment PMT',
            detail: 'Divide $25,000 by PVIFA(10%, 5) = 3.790787.',
            formulaLatex: 'PMT = \\frac{\\$25,000}{3.790787} = \\$6,594.94',
          },
          {
            label: 'Step 2: Year 1 Interest, Principal & Ending Balance',
            detail: 'Int_1 = 0.10($25,000) = $2,500.00; Prin_1 = $6,594.94 - $2,500 = $4,094.94; Bal_1 = $25,000 - $4,094.94 = $20,905.06.',
            formulaLatex: '\\text{Int}_1 = \\$2,500.00, \\quad \\text{Bal}_1 = \\$20,905.06',
          },
          {
            label: 'Step 3: Year 2 Interest, Principal & Ending Balance',
            detail: 'Int_2 = 0.10($20,905.06) = $2,090.51; Prin_2 = $6,594.94 - $2,090.51 = $4,504.43; Bal_2 = $16,400.63.',
            formulaLatex: '\\text{Int}_2 = \\$2,090.51, \\quad \\text{Bal}_2 = \\$16,400.63',
          },
        ],
        finalAnswer: 'PMT = $6,594.94 · Int_1 = $2,500.00 · Int_2 = $2,090.51 · Bal_2 = $16,400.63',
        calculatorKeystrokes: 'PMT = 25,000 / [(1 − 1.10^-5)/0.10] = $6,594.94 → Int_1 = $2,500 → Int_2 = 0.10 × 20,905.06 = $2,090.51',
      },
      commonMistake: {
        trap: 'Doubling Period 1 interest on a semiannual mortgage to get Year 1 total interest',
        whyWrong: 'After the 6-month June 30 payment reduces principal, the December 31 balance is lower—so second-half interest is strictly smaller than first-half interest.',
        howToAvoid: 'Always step row-by-row (Int = BegBal × I_PER, Prin = PMT − Int, EndBal = BegBal − Prin) for Period 1 AND Period 2 to get exact full-year interest.',
      },
      practice: {
        mcq: {
          id: 'tvm_c5_mcq',
          question: 'Suppose you double the repayment term of a $50,000, 10% fixed-rate loan from 5 years to 10 years. Why is the 10-year annual payment MORE than half of the 5-year payment?',
          options: [
            'Because banks charge higher compounding penalties on 10-year loans',
            'Because you only repay half as much principal per year while owing total interest over 5 extra years',
            'Because 10-year loans automatically switch from ordinary annuity to annuity due',
            'Because amortization charges constant interest dollars every single year',
          ],
          correctIndex: 1,
          explanation: 'In 5 years, PMT = $13,189.87; in 10 years, PMT = $8,137.27 (61.7%, not 50%!) because interest accrues over twice as many years on the declining balance.',
        },
        numerical: {
          id: 'tvm_c5_num',
          title: 'Problem 4-29 · Semiannual Mortgage Payment & Year 1 Interest',
          sourceRef: '16e Problem 4-29',
          difficulty: 'Exam Level',
          marks: 8,
          prompt: 'Your aunt took a $10,000 second mortgage on December 31 at 10% nominal annual interest, calling for equal SEMIANNUAL payments every 6 months (June 30 and December 31) amortized over 10 years (20 total payments).\nCompute (a) the semiannual payment ($), and (b) to the nearest cent/dollar, the TOTAL interest paid during Year 1 (June 30 + December 31 combined).',
          parts: [
            { id: 'pmt', label: 'a. Semiannual payment ($)', unit: '$', expected: 802.43, tolerance: 0.1, decimals: 2 },
            { id: 'int_yr1', label: 'b. Total Year 1 interest (Pd 1 + Pd 2) ($)', unit: '$', expected: 984.88, tolerance: 0.5, decimals: 2 },
          ],
          hints: [
            'Semiannual periodic rate I_PER = 10% / 2 = 5.0%; total payments N = 10 × 2 = 20.',
            'Pd 1 Int = 0.05(10,000) = $500 → Bal_1 = 10,000 - (802.43 - 500) = $9,697.57. Now compute Pd 2 Int = 0.05(9,697.57)!',
          ],
          calculatorKeystrokes: 'PMT = 10,000 / [(1 − 1.05^-20)/0.05] = $802.43 → Int_1 = $500, Bal_1 = $9,697.57 → Int_2 = $484.88 → Sum = $984.88',
          solutionSteps: [
            {
              label: 'a. Solve Semiannual Payment',
              detail: 'N = 20 half-years, I_PER = 5% per 6 months.',
              formulaLatex: 'PMT = \\frac{\\$10,000}{(1 - 1.05^{-20})/0.05} = \\frac{\\$10,000}{12.46221} = \\$802.43',
            },
            {
              label: 'b. Sum June 30 and December 31 Interest',
              detail: 'Int_1 = $500.00; Principal_1 = $802.43 - $500 = $302.43 → Bal_1 = $9,697.57. Int_2 = 0.05 × $9,697.57 = $484.88.',
              formulaLatex: '\\text{Total Year 1 Interest} = \\$500.00 + \\$484.88 = \\$984.88',
            },
          ],
        },
      },
    },
    {
      id: 'tvm-c6',
      number: '06',
      title: 'Growing Annuities & Real (Fisher) Discount Rates',
      subtitle: 'Solving retirement and savings plans where deposits step up by g% each year to keep pace with inflation.',
      intuition: [
        'In real life, workers don’t deposit a flat $5,000 every year for 30 years while their salaries rise with inflation—they save an amount that GROWS by g% every year (say 3% per year alongside 3% raises)! Because the payments are NO longer equal, the standard constant-PMT annuity formula cannot solve a growing annuity without adjusting for g.',
        'Brigham & Ehrhardt 16e gives an ingenious trick using "real purchasing-power terms": instead of letting both your deposits and your goal sit in inflating nominal dollars, deflate BOTH your target goal AND your interest rate by the payment growth rate g!',
        'Once converted into real growth-adjusted terms: (1) divide the nominal goal FV_N by (1 + g)^N to get FV_real, (2) convert the nominal return I into the real rate r_real = (1 + I)/(1 + g) - 1, and (3) solve the regular constant-PMT annuity formula using r_real and FV_real! Note carefully: if deposits start TODAY (t = 0) and grow g% each year, multiply the ordinary annuity factor by (1 + r_real) because Deposit #1 is already in Year-0 dollars.',
      ],
      formulaLatex: 'r_{\\text{real}} = \\frac{1 + I}{1 + g} - 1 \\qquad FV_{\\text{real}} = \\frac{FV_{\\text{nom}}}{(1 + g)^N} \\qquad FVA_{\\text{Growing,Ord}} = PMT_1\\left[\\frac{(1+I)^N - (1+g)^N}{I - g}\\right]',
      formulaNote: 'Real-rate deflation turns any growing annuity into a standard constant-PMT annuity formula problem',
      symbolLegend: [
        { symbol: 'g', meaning: 'Annual percentage growth rate of each successive deposit (or inflation rate)' },
        { symbol: 'r_real', meaning: 'Fisher real rate (1 + I)/(1 + g) - 1 (NEVER simply subtract I - g for exact math!)' },
        { symbol: 'PMT_1', meaning: 'Initial first deposit (followed by PMT_1(1+g), PMT_1(1+g)^2, etc.)' },
      ],
      deepExplanation: [
        'Two subtle timing checks appear on Growing Annuity problems in 16e: (1) Look closely at whether the first deposit occurs TODAY (annuity due: N deposits at t = 0..N-1, reaching goal at t = N) vs. at Year 1 (ordinary). In Section 4-15 and Problem 4-34, the worker makes 25 deposits starting TODAY at t = 0, meaning each deposit from t = 0 to t = 24 grows by (1 + g)^t and accumulates until t = 25 (matching Period-Start Annuity Due compounding × (1 + r_real)!).',
        '(2) Why NOT approximate r_real ≈ I - g (like 8% - 3% = 5%)? On 25-year compounding, approximating 5.00% instead of the exact Fisher formula (1.08 / 1.03) - 1 = 4.8544% throws a $1,000,000 retirement plan off by thousands of dollars!',
        'Bonus closed-form sanity check: for an Ordinary Growing Annuity starting at t = 1 with initial payment PMT_1, FVA = PMT_1 × [(1+I)^N - (1+g)^N] / (I - g). Deflating by (1+g)^N converts nominal growing payments into flat constant real deposits—giving an exact N-period Period-Start Annuity Due at r_real!',
      ],
      walkthrough: {
        title: 'Reaching $100,000 in 10 Years With 2% Growing Deposits (16e Sec 4-15)',
        sourceRef: 'Brigham & Ehrhardt 16e · Section 4-15 (p. 182)',
        scenario: 'You want $100,000 in 10 years, earning I = 6% annually. You make 10 annual deposits starting TODAY (t = 0 through t = 9), increasing each deposit by g = 2% per year. Find Deposit #1.',
        steps: [
          {
            label: 'Step 1: Compute Real Return & Real Future Goal',
            detail: 'Convert nominal 6% and $100,000 into 2%-deflated real terms.',
            formulaLatex: 'r_{\\text{real}} = \\frac{1.06}{1.02} - 1 = 3.92157\\%, \\quad FV_{\\text{real}} = \\frac{\\$100,000}{(1.02)^{10}} = \\$82,034.83',
          },
          {
            label: 'Step 2: Solve Period-Start Annuity Due PMT in Real Terms',
            detail: 'Compute 10-yr Ordinary FVA factor at 3.92157%: [(1.0392157^10 − 1)/0.0392157] = 11.96935; multiply by (1 + 0.0392157) for Period-Start Due factor = 12.43873.',
            formulaLatex: 'PMT_{\\text{initial}} = \\frac{\\$82,034.83}{12.43873} = \\$6,598.87',
          },
        ],
        finalAnswer: 'Initial Deposit at t = 0 = $6,598.87 (grows 2%/yr to hit $100,000 at t = 10)',
        calculatorKeystrokes: 'r_real = 1.06/1.02 − 1 = 3.9216%, FV_real = 100,000/1.02^10 = 82,034.83 → PMT_1 = 82,034.83 / (11.96935×1.039216) = $6,598.87',
      },
      commonMistake: {
        trap: 'Subtracting I - g linearly instead of using (1 + I)/(1 + g) - 1',
        whyWrong: '5% instead of 4.8544% (or 4% instead of 3.9216%) miscalculates the compounding curvature over 10–25 years.',
        howToAvoid: 'Always compute exact Fisher real rate: (1 + I) / (1 + g) − 1, and multiply the FVA factor by (1 + r_real) if Deposit 1 starts at t = 0.',
      },
      practice: {
        mcq: {
          id: 'tvm_c6_mcq',
          question: 'If nominal interest is 10% and annual inflation/growth g is 5%, what is the exact real rate of return (Ch 4 Self-Test)?',
          options: [
            '5.0000%',
            '4.7619%',
            '5.2381%',
            '15.5000%',
          ],
          correctIndex: 1,
          explanation: 'Using the exact Fisher equation: r_real = (1 + 0.10) / (1 + 0.05) - 1 = 1.10 / 1.05 - 1 = 0.047619 = 4.7619% (NOT simple subtraction 10% - 5% = 5.00%).',
        },
        numerical: {
          id: 'tvm_c6_num',
          title: 'Problem 4-34 · 25-Year $1M Retirement Growing Annuity',
          sourceRef: '16e Problem 4-34',
          difficulty: 'Challenge',
          marks: 10,
          prompt: 'You want $1,000,000 at retirement 25 years from now. You will make 25 annual deposits into an account paying 8% annually, with Deposit #1 made TODAY (t = 0) and each deposit increasing by 3% per year (Deposit #25 occurs at t = 24).\nCompute (a) the exact Fisher real rate (%), and (b) the dollar amount of Deposit #1 today ($).',
          parts: [
            { id: 'rreal', label: 'a. Exact real rate (1+I)/(1+g) - 1 (%)', unit: '%', expected: 4.85, tolerance: 0.03, decimals: 2 },
            { id: 'pmt1', label: 'b. Required first deposit today ($)', unit: '$', expected: 9736.96, tolerance: 5.0, decimals: 2 },
          ],
          hints: [
            'r_real = (1.08 / 1.03) - 1 = 4.854369%.',
            'Deflate goal by 25 yrs of growth: FV_real = 1,000,000 / (1.03)^25 = $477,605.57. Divide by Ordinary FVA(4.854369%, 25) × 1.04854369!',
          ],
          calculatorKeystrokes: 'FV_real = 477,605.57; FVA_Ord = [(1.0485437^25 − 1)/0.0485437] = 46.7746 → ÷ (46.7746×1.0485437) = $9,736.96',
          solutionSteps: [
            {
              label: 'a. Compute Real Interest Rate & Deflated Goal',
              detail: 'Fisher real rate = 1.08/1.03 - 1 = 4.8544%; real goal = $1,000,000 / (1.03)^25 = $477,605.57.',
              formulaLatex: 'r_{\\text{real}} = \\frac{1.08}{1.03} - 1 = 4.8544\\%, \\quad FV_{\\text{real}} = \\$477,605.57',
            },
            {
              label: 'b. Solve Period-Start Annuity Deposit #1',
              detail: 'Ordinary 25-yr FVA factor at 4.854369% is 46.7746; Period-Start Due factor = 46.7746 × 1.0485437 = 49.0452.',
              formulaLatex: 'PMT_1 = \\frac{\\$477,605.57}{49.0452} = \\$9,736.96',
            },
          ],
        },
      },
    },
  ],
  comparisonTable: {
    title: 'TVM Cash Flow Types & Exact Formula Mapping',
    headers: ['Stream Type', 'Timing', 'Manual Solve Strategy', 'Formula Multiplier'],
    rows: [
      {
        feature: 'Lump Sum',
        columns: ['Single cash flow at t = N', 'Direct power (PMT = 0)', '(1 + I)^N or (1 + I)^(-N)'],
      },
      {
        feature: 'Ordinary Annuity',
        columns: ['Equal PMT at t = 1, 2, ..., N', 'Standard Ordinary Factor', '[(1 - (1+I)^(-N)) / I]'],
      },
      {
        feature: 'Annuity Due',
        columns: ['Equal PMT at t = 0, 1, ..., N-1', 'Ordinary × (1 + I)', '[(1 - (1+I)^(-N)) / I] × (1 + I)'],
      },
      {
        feature: 'Perpetuity',
        columns: ['Equal PMT forever (t = 1..∞)', 'Limit as N → ∞', 'PMT / I'],
      },
      {
        feature: 'Uneven Stream',
        columns: ['Different CF_t each period', 'Sum term-by-term (or group blocks)', 'Sum of CF_t / (1 + I)^t'],
      },
    ],
  },
  traps: [
    {
      id: 'tvm-trap-bgn',
      title: 'Trap #1: Forgetting the (1 + I) Multiplier on Annuity Due (or Miscounting Timing)',
      summary:
        'Students apply the Ordinary Annuity formula when cash flows actually begin TODAY at t = 0 (like rent, leases, or retirement deposits starting today).',
      whyItFails:
        'Every payment shifts 1 period too late on your timeline, leaving both PV and FV understated by a full factor of (1 + I).',
      fixSummary:
        'Check t = 0 first: if the first payment lands TODAY (t = 0..N−1), compute the Ordinary Annuity factor and multiply the final PV or FV by (1 + I)!',
      fixFormulaLatex: 'PVA_{\\text{Due}} = PVA_{\\text{Ord}} \\times (1 + I_{\\text{PER}})',
    },
    {
      id: 'tvm-trap-nom-vs-per',
      title: 'Trap #2: Using Nominal I_NOM Instead of Periodic I_PER on Sub-Annual Loans',
      summary:
        'Plugging N = 5 years and I = 12% nominal APR into a 5-year monthly car loan instead of N = 60 and I_PER = 1%.',
      whyItFails:
        'You discount 5 annual periods at 12% instead of 60 monthly periods at 1%, wildly mispricing the monthly payment and EAR.',
      fixSummary:
        'Always match period lengths first: multiply years by M (N_total = 5 × 12 = 60 months) AND divide nominal APR by M (I_PER = 12% / 12 = 1% per month).',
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
      calculatorKeystrokes: 'Part (b): I_PER = 8%/4 = 2%, N = 3×4 = 12 → FV = 1,000 × (1.02)^12 = $1,268.24',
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
      calculatorKeystrokes: 'EAR_A = (1 + 0.08/4)^4 − 1 = 8.2432% → I_NOM,B = 12 × [(1.082432)^(1/12) − 1] = 7.947%',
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
      calculatorKeystrokes: 'PMT = 25,000 / [(1−1.10^-5)/0.10] = $6,594.94 → Int_1 = $2,500 → Bal_1 = $20,905.06 → Int_2 = $2,090.51',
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
        'You want to buy a car, and a local bank will lend you $20,000. The loan would be fully amortized over 5 years (60 months), and the nominal interest rate would be 12%, with interest paid monthly. Compute the monthly loan payment (positive magnitude) and the loan’s effective annual rate (EAR).',
      parts: [
        { id: 'pmt', label: 'a. Monthly loan payment ($)', unit: '$', expected: 444.89, tolerance: 0.1, decimals: 2 },
        { id: 'ear', label: 'b. Effective annual rate (EAR %)', unit: '%', expected: 12.68, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        'Monthly periodic rate I_PER = 12% / 12 = 1.0% per month, and N = 60 months.',
        'EAR = (1 + 0.12/12)^12 - 1 = (1.01)^12 - 1.',
      ],
      calculatorKeystrokes: 'I_PER = 12%/12 = 1%, N = 60 → PMT = 20,000 / [(1 − 1.01^-60)/0.01] = $444.89',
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
      calculatorKeystrokes: 'Part (f): 400×(1.04)^6 = $506.13 → gap $493.87 → PMT = 493.87 / [(1.04^6 − 1)/0.04] = $74.46',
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
      calculatorKeystrokes: 'EAR = 1.02^4 − 1 = 8.243216% → PV = 50×[(1−1.082432^-4)/0.082432] + 1000/1.082432^4 = $893.26',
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
