import type { MockExamSpec } from '../../types';

export const MOCK_EXAMS: MockExamSpec[] = [
  {
    id: 'mock-1-standard',
    number: 1,
    title: 'Mock Final 1: Standard Brigham & Houston 15e Final (Ch 5, 8, 9, 10, 11)',
    domain: 'Brigham & Houston 15e Final Exam Blueprint · Manual Formulas Only',
    totalMarks: 100,
    durationMinutes: 180,
    difficulty: 'Core Exam Level',
    scenario:
      'Complete 3-hour (180-minute) comprehensive AF2004 Business Finance Final modeled directly after Brigham & Houston 15e Chapters 5, 8, 9, 10, and 11 (plus Sec. 12-7 Unequal Lives). Solve every equation cleanly without a financial calculator.',
    topicsTested: [
      'Ch 5: Retirement Inflation, Bank EFF% & Amortization',
      'Ch 8: Discrete Stats, Sharpe Ratio & Added-Cash Beta',
      'Ch 9: Supernormal DDM, Dantzler FCF & Quarterly Preferred',
      'Ch 10: LEI Breakpoint WACC, Paulson MV WACC & Flotation',
      'Ch 11 & 12-7: Table 11.1 S vs L & Wisconsin Dairy EAA',
    ],
    pacingGuide: [
      { window: '00–10 min', target: 'Scan all 5 questions; map formulas & circle T = 40% / D_0 vs D_1 flags' },
      { window: '10–42 min', target: 'Q1 (Ch 5 TVM: Retirement + Bank EFF% + Amortization)' },
      { window: '42–74 min', target: 'Q2 (Ch 8 Risk & Return: Discrete SD + Sharpe + Added-Cash Beta)' },
      { window: '74–108 min', target: 'Q3 (Ch 9 Stocks & FCF: Holt DDM + Dantzler FCF + Avondale Pref)' },
      { window: '108–142 min', target: 'Q4 (Ch 10 WACC: LEI Breakpoint + Paulson MV + Travis Pref)' },
      { window: '142–180 min', target: 'Q5 (Ch 11 & 12-7 Cap Budgeting) + 8-min sign/unit audit' },
    ],
    questions: [
      {
        id: 'm1-q1',
        number: 1,
        title: 'Retirement Inflation Plan, Bank Compounding Switch & Loan Amortization',
        topicTag: '15e Ch 5 · Time Value of Money',
        marks: 20,
        prompt:
          'Part A (15e 5-39): At age 50, you plan to retire at age 60 (10 years away). You want a retirement payout equal to $50,000 in today’s dollars, growing with 4% annual inflation until age 60, paid as 25 BEGINNING-of-year fixed withdrawals (ages 60–84) from an 8% investment account. You currently have $90,000 saved (earning 8%). Find (a1) needed retirement nest egg at age 60 ($), and (a2) required equal END-of-year annual deposit for Years 1–10 ($).\nPart B (15e 5-ST3): Bank A pays 8.0% compounded quarterly. Find (b1) Bank A’s EFF% (%) and (b2) nominal APR (%) Bank B must quote with monthly compounding to match Bank A.\nPart C (15e 5-22): A $10,000 loan is amortized over 20 equal annual end-of-year payments at 5% (PMT = $802.43). Compute (c) Year-2 Interest ($) paid.',
        parts: [
          { id: 'm1q1_nest', label: 'a1. Required retirement nest egg at age 60 ($)', unit: '$', expected: 853268.93, tolerance: 150, decimals: 2 },
          { id: 'm1q1_pmt', label: 'a2. Required annual savings Years 1–10 ($)', unit: '$', expected: 45488.06, tolerance: 50, decimals: 2 },
          { id: 'm1q1_effa', label: 'b1. Bank A Effective Annual Rate EFF% (%)', unit: '%', expected: 8.24, tolerance: 0.05, decimals: 2 },
          { id: 'm1q1_nomb', label: 'b2. Bank B matching monthly nominal APR (%)', unit: '%', expected: 7.95, tolerance: 0.05, decimals: 2 },
          { id: 'm1q1_int2', label: 'c. Amortization loan Year-2 interest ($)', unit: '$', expected: 484.88, tolerance: 0.5, decimals: 2 },
        ],
        hints: [
          'Part A: First withdrawal at age 60 = $50,000(1.04)^10 = $74,012.21. Use ANNUITY DUE PV factor at 8% for 25 yrs: multiply ordinary PVIFA by 1.08!',
          'Subtract FV($90,000 at 8% for 10 yrs = $194,303.25) from the nest egg before solving savings PMT.',
        ],
        manualFormula: 'PVA_{\\text{due}} = PMT\\left[\\frac{1 - (1+r)^{-N}}{r}\\right](1 + r), \\quad \\text{EFF\\%} = \\left(1 + \\frac{I_{\\text{Nom}}}{M}\\right)^M - 1',
        solutionSteps: [
          {
            label: 'Part A (5-39): Inflation-Adjusted Retirement Target & Savings PMT',
            detail: 'Need at 60 = $50k(1.04)^10 = $74,012.21. Nest egg = 74,012.21 × [(1 - 1.08^-25)/0.08] × 1.08 = $853,268.93. FV($90k) = $194,303.25 → Remaining target = $658,965.68. Divide by FVIFA(8%, 10) = 14.48656 → $45,488.06/yr.',
            formulaLatex: '\\text{Nest Egg} = \\$853,268.93, \\qquad PMT = \\frac{\\$853,268.93 - \\$194,303.25}{14.48656} = \\$45,488.06',
          },
          {
            label: 'Parts B & C (5-ST3 & 5-22): EFF%, Monthly APR & Amortization',
            detail: 'Bank A EFF = (1 + 0.08/4)^4 - 1 = 8.2432% (8.24%). Bank B APR = 12 × [(1.082432)^(1/12) - 1] = 7.95%. Loan: Yr-1 Int = $500 → Princ = $302.43 → Bal = $9,697.57 → Yr-2 Int = 0.05(9,697.57) = $484.88.',
            formulaLatex: '\\text{EFF}_A = 8.24\\%, \\quad I_{\\text{Nom},B} = 7.95\\%, \\quad \\text{Int}_2 = \\$484.88',
          },
        ],
        rubricCriteria: [
          'Correctly escalates $50,000 × 1.04^10 and multiplies 25-yr PV by (1.08) for annuity due (8 pts)',
          'Subtarcts grown $90k saving before dividing by FVIFA(8%, 10) (4 pts)',
          'Accurately solves quarterly EFF% and monthly nominal APR equivalence (4 pts)',
          'Applies 5% to reduced Year-1 balance $9,697.57 (4 pts)',
        ],
      },
      {
        id: 'm1-q2',
        number: 2,
        title: 'Probability Distribution Risk, Sharpe Ratio & Added-Cash CAPM Beta',
        topicTag: '15e Ch 8 · Risk & Rates of Return',
        marks: 20,
        prompt:
          'Part A (15e 8-6): Stock A and Stock B face 5 economic states with probabilities [0.10, 0.20, 0.40, 0.20, 0.10]. Stock A returns [-10%, 2%, 12%, 20%, 38%]; Stock B returns [-35%, 0%, 20%, 25%, 45%], and r_RF = 2.5%. Compute (a1) Stock A expected return (%), (a2) Stock A stand-alone σ_A (%), (a3) Stock B expected return (%), and (a4) Stock A Sharpe Ratio.\nPart B (15e 8-17): A $20M mutual fund has Beta = 1.70. Market parameters are r_RF = 4.5% and RP_M = 7.0%. Investors inject an extra $5M (new total $25M) and require an overall portfolio return of 15.0%. Find (b) required average Beta of the new $5M stocks.',
        parts: [
          { id: 'm1q2_ra', label: 'a1. Stock A expected return (%)', unit: '%', expected: 12.0, tolerance: 0.05, decimals: 2 },
          { id: 'm1q2_sda', label: 'a2. Stock A standard deviation σ_A (%)', unit: '%', expected: 12.2, tolerance: 0.1, decimals: 2 },
          { id: 'm1q2_rb', label: 'a3. Stock B expected return (%)', unit: '%', expected: 14.0, tolerance: 0.05, decimals: 2 },
          { id: 'm1q2_sha', label: 'a4. Stock A Sharpe Ratio', unit: '', expected: 0.7788, tolerance: 0.01, decimals: 4 },
          { id: 'm1q2_bnew', label: 'b. Required Beta of new $5M stocks', unit: '', expected: 0.7, tolerance: 0.02, decimals: 2 },
        ],
        hints: [
          'For discrete probabilities, multiply squared deviations by P_i (do NOT divide by N - 1!).',
          'For 8-17: 15.0% = 4.5% + 7.0%(b_target) → b_target = 1.50 = (20/25)(1.70) + (5/25)b_new.',
        ],
        manualFormula: '\\sigma = \\sqrt{\\sum P_i(r_i - \\hat{r})^2}, \\qquad b_p = \\sum w_i b_i, \\qquad r_p = r_{RF} + (RP_M)b_p',
        solutionSteps: [
          {
            label: 'Part A (8-6): Stock A & B Means, σ_A & Sharpe',
            detail: 'r̂_A = 0.1(-10)+0.2(2)+0.4(12)+0.2(20)+0.1(38) = 12.00%. Var_A = 0.1(-22)^2 + 0.2(-10)^2 + 0 + 0.2(8)^2 + 0.1(26)^2 = 148.8 → σ_A = 12.20%. r̂_B = 14.00%. Sharpe_A = (12.0 - 2.5)/12.20 = 0.7788.',
            formulaLatex: '\\hat{r}_A = 12.00\\%, \\quad \\sigma_A = 12.20\\%, \\quad \\hat{r}_B = 14.00\\%, \\quad \\text{Sharpe}_A = 0.7788',
          },
          {
            label: 'Part B (8-17): Re-Weighted Portfolio Target Beta',
            detail: 'b_target = (15.0 - 4.5) / 7.0 = 1.50. Weights: $20M/$25M = 0.80, $5M/$25M = 0.20 → 0.80(1.70) + 0.20(b_new) = 1.50.',
            formulaLatex: 'b_{\\text{new}} = \\frac{1.50 - 1.36}{0.20} = 0.70',
          },
        ],
        rubricCriteria: [
          'Correct probability weighting P_i in E[r] and variance without N-1 division (10 pts)',
          'Accurate Sharpe ratio subtraction of r_RF = 2.5% (3 pts)',
          'Correct SML solve for b_target = 1.50 and re-weighting 20/25 & 5/25 (7 pts)',
        ],
      },
      {
        id: 'm1-q3',
        number: 3,
        title: 'Multistage Dividends, Corporate FCF Entity Bridge & Quarterly Preferred',
        topicTag: '15e Ch 9 · Stocks & Valuation',
        marks: 20,
        prompt:
          'Part A (15e 9-4 Holt Enterprises): Just paid D_0 = $2.75. Dividends grow 18% per year for 2 years, then 6% forever, at r_s = 12%. Compute (a1) Horizon Price P_2 ($) and (a2) Intrinsic Stock Value P_0 ($).\nPart B (15e 9-15 Dantzler): Expected FCFs are -$11M (Yr 1), $17M (Yr 2), $45M (Yr 3), then 5% constant growth. WACC = 11%, Nonoperating Assets = $0, Debt = $112.60M, 25M shares. Compute (b1) Horizon Value HV_3 ($M) and (b2) Stock Price P_0 ($).\nPart C (15e 9-9 Avondale): Perpetual preferred pays $1.00 quarterly and sells at $45.00. Compute Effective Annual Return EFF% (%).',
        parts: [
          { id: 'm1q3_p2', label: 'a1. Holt Horizon Price P_2 ($)', unit: '$', expected: 67.65, tolerance: 0.1, decimals: 2 },
          { id: 'm1q3_p0a', label: 'a2. Holt Intrinsic Price P_0 ($)', unit: '$', expected: 59.88, tolerance: 0.1, decimals: 2 },
          { id: 'm1q3_hv3', label: 'b1. Dantzler Horizon Value HV_3 ($M)', unit: '$', expected: 787.5, tolerance: 0.5, decimals: 2 },
          { id: 'm1q3_p0b', label: 'b2. Dantzler Stock Price P_0 ($)', unit: '$', expected: 20.0, tolerance: 0.1, decimals: 2 },
          { id: 'm1q3_effp', label: 'c. Avondale quarterly preferred EFF% (%)', unit: '%', expected: 9.19, tolerance: 0.05, decimals: 2 },
        ],
        hints: [
          'Holt: D_1 = $3.245, D_2 = $3.8291 → P_2 = 3.8291(1.06)/(0.12 - 0.06). Discount P_2 by 1.12^2!',
          'Dantzler: V_op = -11/1.11 + 17/1.11^2 + (45 + 787.50)/1.11^3 = $612.60M → Equity = $500M.',
        ],
        manualFormula: '\\hat{P}_N = \\frac{D_N(1+g)}{r_s - g}, \\qquad P_0 = \\frac{V_{op} + \\text{NonOp} - \\text{Debt} - \\text{Pref}}{\\text{Shares}}',
        solutionSteps: [
          {
            label: 'Part A (9-4): Holt Nonconstant DDM',
            detail: 'D_1 = $3.245, D_2 = $3.8291. P_2 = 3.8291(1.06)/0.06 = $67.6474. P_0 = 3.245/1.12 + (3.8291 + 67.6474)/1.12^2 = $59.88.',
            formulaLatex: '\\hat{P}_2 = \\$67.65, \\qquad \\hat{P}_0 = \\$59.88',
          },
          {
            label: 'Parts B & C (9-15 & 9-9): Dantzler FCF & Avondale Quarterly Preferred',
            detail: 'HV_3 = 45(1.05)/0.06 = $787.50M → V_op = $612.60M → ($612.60M - $112.60M)/25M = $20.00. Preferred: EFF% = (1 + 1/45)^4 - 1 = 9.19%.',
            formulaLatex: 'HV_3 = \\$787.50\\text{M}, \\quad P_0 = \\$20.00, \\quad \\text{EFF\\%} = 9.19\\%',
          },
        ],
        rubricCriteria: [
          'Calculates D_1, D_2, D_3 accurately and discounts P_2 by 1.12^2 (7 pts)',
          'Applies WACC (not r_s) to FCFs and subtracts Debt = $112.60M before dividing by 25M shares (9 pts)',
          'Computes quarterly compounded EFF% rather than nominal 8.89% (4 pts)',
        ],
      },
      {
        id: 'm1-q4',
        number: 4,
        title: 'Target Breakpoint WACC, Market-Value Balance Sheet & Preferred Flotation',
        topicTag: '15e Ch 10 · Cost of Capital',
        marks: 20,
        prompt:
          'Part A (15e 10-ST2 LEI): Target structure = 25% debt (r_d = 12%, T = 40%), 15% preferred ($11 div sold at $95), 60% common (D_0 = $3.60, g = 9%, P_0 = $54.00). Expected NI = $34,285.72 with a 30% dividend payout ratio (70% retained). Compute (a1) WACC (%) and (a2) Retained Earnings Breakpoint BP_RE ($).\nPart B (15e 10-9 Paulson): Balance sheet lists AP & Accruals = $10, ST Debt = $47, LT Debt = $1,120 (par), Book Equity = $1,703, and 576 common shares at $4.00 market price. Given r_d = 10%, T = 40%, r_s = 14%, find (b) Market-Value WACC (%).\nPart C (15e 10-14 Travis): Preferred pays $11.00 on $108.50 market price with 5% flotation cost. Find (c) r_p (%).',
        parts: [
          { id: 'm1q4_leiw', label: 'a1. LEI Composite WACC (%)', unit: '%', expected: 13.3, tolerance: 0.06, decimals: 2 },
          { id: 'm1q4_leibp', label: 'a2. LEI Retained Earnings Breakpoint BP_RE ($)', unit: '$', expected: 40000, tolerance: 10, decimals: 0 },
          { id: 'm1q4_paulw', label: 'b. Paulson Market-Value WACC (%)', unit: '%', expected: 11.31, tolerance: 0.06, decimals: 2 },
          { id: 'm1q4_travrp', label: 'c. Travis net preferred cost r_p (%)', unit: '%', expected: 10.67, tolerance: 0.05, decimals: 2 },
        ],
        hints: [
          'LEI: Addition to RE = $34,285.72 × 0.70 = $24,000 → divide by 0.60 equity weight.',
          'Paulson: Exclude $10 AP! Equity MV = 576 × $4.00 = $2,304 vs Debt MV = $1,167.',
        ],
        manualFormula: '\\text{WACC} = w_d r_d(1-T) + w_p r_p + w_c r_s, \\qquad BP_{RE} = \\frac{\\text{Retained Earnings}}{w_c}',
        solutionSteps: [
          {
            label: 'Part A (10-ST2): LEI Component Costs, WACC & BP_RE',
            detail: 'r_d(1-T) = 7.20%; r_p = 11/95 = 11.58%; r_s = 3.60(1.09)/54 + 9% = 16.27%. WACC = 0.25(7.20) + 0.15(11.58) + 0.60(16.27) = 13.30%. BP_RE = $24,000 / 0.60 = $40,000.',
            formulaLatex: '\\text{WACC}_{LEI} = 13.30\\%, \\qquad BP_{RE} = \\$40,000',
          },
          {
            label: 'Parts B & C (10-9 & 10-14): Paulson MV WACC & Travis Preferred',
            detail: 'Paulson MV = 1,167 + 2,304 = $3,471 (33.62% debt @ 6%, 66.38% eq @ 14%) → WACC = 11.31%. Travis r_p = 11 / (108.50×0.95) = 10.67%.',
            formulaLatex: '\\text{WACC}_{\\text{Paulson}} = 11.31\\%, \\qquad r_{p,\\text{Travis}} = 10.67\\%',
          },
        ],
        rubricCriteria: [
          'Applies (1 - 0.40) ONLY to debt and leaves preferred untaxed across all parts (7 pts)',
          'Divides $24,000 retained earnings by w_c = 0.60 for BP_RE (4 pts)',
          'Excludes AP & uses Market Value (576 × $4) instead of Book Equity for Paulson (6 pts)',
          'Applies 5% flotation to preferred price cleanly (3 pts)',
        ],
      },
      {
        id: 'm1-q5',
        number: 5,
        title: 'Ranking Conflicts (Table 11.1) & Unequal-Life EAA (Wisconsin Dairy)',
        topicTag: '15e Ch 11 & Sec. 12-7 · Capital Budgeting',
        marks: 20,
        prompt:
          'Part A (15e Table 11.1): Mutually exclusive Projects S = [-$1,000, $500, $400, $300, $100] and L = [-$1,000, $100, $300, $400, $675] at WACC = 10%. Compute (a1) winning project NPV_L ($), (a2) MIRR_L (%), and (a3) Crossover Rate between S and L (%).\nPart B (15e 12-ST3 Wisconsin Dairy): Repeatable mutually exclusive machines at 10% WACC: Machine W = [-$500,000, $300,000, $300,000] (2-yr life) and Machine WW = [-$500,000, $165,000/yr × 4 yrs]. Find (b1) 4-year Replacement Chain NPV of Machine W ($) and (b2) Machine W’s EAA ($/yr).',
        parts: [
          { id: 'm1q5_npvl', label: 'a1. Winning Project L NPV at 10% ($)', unit: '$', expected: 100.4, tolerance: 0.25, decimals: 2 },
          { id: 'm1q5_mirrl', label: 'a2. Project L MIRR at 10% (%)', unit: '%', expected: 12.66, tolerance: 0.1, decimals: 2 },
          { id: 'm1q5_cross', label: 'a3. Projects S & L Crossover Rate (%)', unit: '%', expected: 11.98, tolerance: 0.15, decimals: 2 },
          { id: 'm1q5_wchain', label: 'b1. Machine W 4-yr Replacement Chain NPV ($)', unit: '$', expected: 37736.49, tolerance: 15, decimals: 2 },
          { id: 'm1q5_weaa', label: 'b2. Machine W Equivalent Annual Annuity ($)', unit: '$', expected: 11904.76, tolerance: 10, decimals: 2 },
        ],
        hints: [
          'Table 11.1 ΔCF(L - S) = [0, -400, -100, +100, +575] → bracket 11% and 12% for exact 11.98% crossover!',
          'Machine W 1-cycle NPV = -500k + 300k×1.73554 = $20,661.16 → Repeat once at t = 2: $20,661.16(1 + 1/1.21) = $37,736.49.',
        ],
        manualFormula: '\\text{MIRR} = \\left(\\frac{\\text{TV}}{\\text{PV}_{\\text{Costs}}}\\right)^{1/N} - 1, \\qquad \\text{EAA} = \\frac{\\text{NPV}_{1\\text{-cycle}} \\times r}{1 - (1+r)^{-n}}',
        solutionSteps: [
          {
            label: 'Part A (Table 11.1): NPV_L, MIRR_L & Crossover',
            detail: 'NPV_L = $100.40 (> NPV_S = $78.82 even though IRR_S 14.49% > IRR_L 13.55%). TV_L = 100(1.331) + 300(1.21) + 400(1.1) + 675 = $1,611.10 → MIRR_L = (1611.10/1000)^0.25 - 1 = 12.66%. ΔCF IRR = 11.98%.',
            formulaLatex: '\\text{NPV}_L = \\$100.40, \\quad \\text{MIRR}_L = 12.66\\%, \\quad r_{\\text{cross}} = 11.98\\%',
          },
          {
            label: 'Part B (12-ST3): Wisconsin Dairy Chain & EAA',
            detail: 'Cycle-1 NPV_W = $20,661.16. 4-yr Chain = 20,661.16 + 20,661.16/1.21 = $37,736.49 (> WW’s $23,027.80). EAA_W = 20,661.16 / PVIFA(10%,2) = $11,904.76 (> WW’s $7,264.60).',
            formulaLatex: '\\text{Chain}_W = \\$37,736.49, \\qquad \\text{EAA}_W = \\$11,904.76',
          },
        ],
        rubricCriteria: [
          'Demonstrates Project L maximizes NPV below 11.98% crossover despite lower IRR (7 pts)',
          'Compounds all L inflows to t = 4 at 10% for exact MIRR = 12.66% (5 pts)',
          'Computes both repeated Replacement Chain and EAA preferring Machine W over WW (8 pts)',
        ],
      },
    ],
  },

  {
    id: 'mock-2-allied',
    number: 2,
    title: 'Mock Final 2: Allied Food Products Integrated 15e Case (Ch 3, 4, 9, 10 & App. 12A)',
    domain: 'Brigham & Houston 15e Integrative Case · Progressive Tax, FCF, Ratios & MACRS',
    totalMarks: 100,
    durationMinutes: 180,
    difficulty: 'Case Integration',
    scenario:
      'An integrative corporate valuation and financial-analysis exam testing how Brigham & Houston 15e Chapters 3 & 4 (FCF, Excess Cash, 70% Dividend Exclusion, Sales/Inventories Turnover), Chapter 9–10 (Abner/Coleman), and Appendix 12A (3-yr MACRS) connect end-to-end.',
    topicsTested: [
      'Ch 3: Arlington FCF, EVA, MVA & 70% Dividend Exclusion',
      'Ch 4: Kaiser Ratio Chain & Problem 4-22 (Inv = Sales/5)',
      'Ch 9: Abner Airlines FCF, TripleJ EV/EBITDA & Carnes Reverse g',
      'Ch 10: Coleman Technologies Integrated Bond/Pref/Equity WACC',
      'App 12A & 12-7: Printer Cartridge 3-Yr MACRS & Rini Inflation Chain',
    ],
    pacingGuide: [
      { window: '00–25 min', target: 'Q1 (15 pts: Arlington NOWC/FCF/EVA/MVA + 70% Div Exclusion)' },
      { window: '25–60 min', target: 'Q2 (20 pts: Kaiser Ratio Chain + 4-22 Balance Sheet Using Sales/Inv)' },
      { window: '60–95 min', target: 'Q3 (20 pts: Abner FCF + TripleJ EV/EBITDA + Carnes Reverse g)' },
      { window: '95–140 min', target: 'Q4 (25 pts: Coleman Semiannual Bond + Pref + 3-Method Equity WACC)' },
      { window: '140–180 min', target: 'Q5 (20 pts: 3-Yr MACRS Project NPV + Rini Inflation Chain)' },
    ],
    questions: [
      {
        id: 'm2-q1',
        number: 1,
        title: 'Arlington Corp. Excess Cash NOWC, FCF, EVA, MVA & 70% Dividend Exclusion',
        topicTag: '15e Ch 3 · Statements, FCF & Taxes',
        marks: 15,
        prompt:
          'Part A (15e 3-14 Arlington): Arlington assumes ALL cash is excess ($14k in 2017, $15k in 2018). 2017: AR = $30k, Inv = $27k, AP = $9k, Accr = $6k, Notes = $5,050, Net Plant = $46k. 2018: AR = $35k, Inv = $33,320, AP = $10.1k, Accr = $8k, Notes = $7k, LT Bonds = $20k, Equity = $86,220 (4,000 sh @ $25.00), Net Plant = $48k. 2018 EBIT = $44,000, T = 40%, WACC = 10%. Find (a1) 2018 FCF ($) and (a2) 2018 EVA ($).\nPart B (Sec. 3-5): Separately, a corporation at T = 40% receives $40,000 in dividends from a 10%-owned supplier. Under 15e’s 70% dividend exclusion, compute (b) after-tax dividend cash kept ($).',
        parts: [
          { id: 'm2q1_fcf', label: 'a1. Arlington 2018 Free Cash Flow ($)', unit: '$', expected: 16180, tolerance: 15, decimals: 0 },
          { id: 'm2q1_eva', label: 'a2. Arlington 2018 EVA ($)', unit: '$', expected: 15078, tolerance: 15, decimals: 0 },
          { id: 'm2q1_divat', label: 'b. After-tax corporate dividend income kept ($)', unit: '$', expected: 35200, tolerance: 25, decimals: 0 },
        ],
        hints: [
          'Arlington excludes BOTH excess Cash and Notes Payable from NOWC: NOWC_17 = $42,000, NOWC_18 = $50,220 → ΔNOWC = $8,220.',
          'Arlington Total Invested Capital = $7,000 + $20,000 + $86,220 = $113,220. 70% dividend exclusion leaves 30% taxed at 40% (12% eff tax).',
        ],
        manualFormula: '\\text{FCF} = \\text{EBIT}(1-T) - \\Delta\\text{NOWC} - \\Delta\\text{NFA}, \\qquad \\text{AT Div} = \\text{Div}(1 - 0.30T)',
        solutionSteps: [
          {
            label: 'Part A (3-14): Arlington FCF & EVA',
            detail: 'ΔNOWC = $50,220 - $42,000 = $8,220; ΔNFA = $2,000. FCF = 44,000(0.6) - 8,220 - 2,000 = $16,180. EVA = 26,400 - 113,220(0.10) = $15,078.',
            formulaLatex: '\\text{FCF} = \\$16,180, \\qquad \\text{EVA} = \\$15,078',
          },
          {
            label: 'Part B (Sec. 3-5): 70% Corporate Dividend Exclusion',
            detail: 'Effective tax rate = 0.30 × 40% = 12% → keep 88% of $40,000 = $35,200.',
            formulaLatex: '\\text{After-Tax Div} = \\$40,000(1 - 0.12) = \\$35,200',
          },
        ],
        rubricCriteria: [
          'Excludes excess cash AND notes payable when finding ΔNOWC = $8,220 (6 pts)',
          'Applies 10% WACC to Total Invested Capital $113,220 for EVA (5 pts)',
          'Computes 12% effective tax under 70% exclusion (4 pts)',
        ],
      },
      {
        id: 'm2-q2',
        number: 2,
        title: 'Financial Ratio Back-Solve (A.L. Kaiser ST-3 & Problem 4-22 Balance Sheet)',
        topicTag: '15e Ch 4 · Financial Statement Analysis',
        marks: 20,
        prompt:
          'Part A (15e 4-ST3 Kaiser, $M): Cash = $100M, Fixed Assets = $283.5M, Sales = $1,000M, NI = $50M, CL = $105.5M (Notes $20M), Current Ratio = 3.0x, DSO = 40.55 days (365-day yr), ROE = 12.0%. Compute (a1) Accounts Receivable ($M), (a2) ROA (%), and (a3) Long-Term Debt ($M).\nPart B (15e 4-22): Total Assets = $300,000, Total Assets Turnover = 1.5x, Inventory Turnover (Sales / Inv) = 5.0x, DSO = 36.5 days, Fixed Assets Turnover = 3.0x. Compute (b1) Inventories ($) and (b2) Cash ($).',
        parts: [
          { id: 'm2q2_kar', label: 'a1. Kaiser Accounts Receivable ($M)', unit: '$', expected: 111.1, tolerance: 0.3, decimals: 1 },
          { id: 'm2q2_kroa', label: 'a2. Kaiser ROA (%)', unit: '%', expected: 8.33, tolerance: 0.05, decimals: 2 },
          { id: 'm2q2_kltd', label: 'a3. Kaiser Long-Term Debt ($M)', unit: '$', expected: 77.83, tolerance: 0.3, decimals: 2 },
          { id: 'm2q2_inv', label: 'b1. Problem 4-22 Inventories ($)', unit: '$', expected: 90000, tolerance: 100, decimals: 0 },
          { id: 'm2q2_cash', label: 'b2. Problem 4-22 Cash ($)', unit: '$', expected: 15000, tolerance: 100, decimals: 0 },
        ],
        hints: [
          'Kaiser: CA = 3.0 × 105.5 = $316.5M → TA = $600M. Common Equity = NI / ROE = 50 / 0.12 = $416.67M.',
          'Problem 4-22 uses 15e Ch 4’s rule: Inventory Turnover = Sales / Inventories → $450,000 / 5.0 = $90,000 (NOT COGS / 5)!',
        ],
        manualFormula: 'AR = \\frac{\\text{DSO} \\times \\text{Sales}}{365}, \\qquad \\text{Inv TO} = \\frac{\\text{Sales}}{\\text{Inventories}}',
        solutionSteps: [
          {
            label: 'Part A (4-ST3): Kaiser Full Ratio Chain',
            detail: 'AR = 40.55×1000/365 = $111.1M. TA = 3(105.5)+283.5 = $600.0M → ROA = 50/600 = 8.33%. Equity = 50/0.12 = $416.67M → LT Debt = 600 - 105.5 - 416.67 = $77.83M.',
            formulaLatex: 'AR = \\$111.1\\text{M}, \\quad ROA = 8.33\\%, \\quad \\text{LT Debt} = \\$77.83\\text{M}',
          },
          {
            label: 'Part B (4-22): 15e Inventory Turnover = Sales / Inv',
            detail: 'Sales = 1.5($300k) = $450k → AR = $45k, Inv = 450k/5 = $90k, Fixed Assets = 450k/3 = $150k → Cash = 300k - 45k - 90k - 150k = $15,000.',
            formulaLatex: '\\text{Inv} = \\$90,000, \\qquad \\text{Cash} = \\$15,000',
          },
        ],
        rubricCriteria: [
          'Uses 365-day year in Kaiser DSO and correctly back-solves Total Assets & Equity (11 pts)',
          'Applies 15e Sales / Inventories definition in Problem 4-22 (9 pts)',
        ],
      },
      {
        id: 'm2-q3',
        number: 3,
        title: 'Abner Airlines FCF Valuation, TripleJ EV/EBITDA & Carnes Reverse Growth g',
        topicTag: '15e Ch 9 · Equity & Entity Multiples',
        marks: 20,
        prompt:
          'Part A (15e 9-20 Abner Airlines): Expected 2019 EBIT(1-T) = $400M, Depr = $140M, CapEx = $225M, ΔNOWC = $0, constant FCF growth g = 6%, WACC = 10%, Nonoperating Assets = $200M, Debt = $3,875M, 200M shares. Compute (a1) 2019 FCF_1 ($M) and (a2) intrinsic share price P_0 ($).\nPart B (15e Sec. 9-7 TripleJ): Forecast EBITDA = $3.0B, industry EV/EBITDA = 10x, Cash = $6.0B, Debt = $11.0B, 1.0B shares. Compute (b) share price ($).\nPart C (15e 9-16 Carnes Cosmetics): Stock sells at $30.00, just paid D_0 = $1.00, grows 30% for 3 years, then constant g forever at r_s = 9%. Back-solve for post-Year-3 growth rate g (%).',
        parts: [
          { id: 'm2q3_afcf', label: 'a1. Abner Airlines 2019 FCF_1 ($M)', unit: '$', expected: 315.0, tolerance: 0.5, decimals: 2 },
          { id: 'm2q3_ap0', label: 'a2. Abner Airlines share price P_0 ($)', unit: '$', expected: 21.0, tolerance: 0.1, decimals: 2 },
          { id: 'm2q3_trip', label: 'b. TripleJ EV/EBITDA implied price ($)', unit: '$', expected: 25.0, tolerance: 0.1, decimals: 2 },
          { id: 'm2q3_cg', label: 'c. Carnes Cosmetics long-run growth g (%)', unit: '%', expected: 2.25, tolerance: 0.05, decimals: 2 },
        ],
        hints: [
          'Abner FCF_1 = EBIT(1-T) + Depr - CapEx = 400 + 140 - 225 = $315M → V_op = 315 / (0.10 - 0.06) = $7,875M.',
          'Carnes: P_3 = [30 - (1.3/1.09 + 1.69/1.09^2 + 2.197/1.09^3)] × 1.09^3 = $33.271 = 2.197(1+g)/(0.09 - g).',
        ],
        manualFormula: 'FCF = \\text{EBIT}(1-T) + \\text{Depr} - \\text{CapEx} - \\Delta\\text{NOWC}, \\qquad \\text{Equity} = \\text{EV} + \\text{Cash} - \\text{Debt}',
        solutionSteps: [
          {
            label: 'Parts A & B (9-20 & Sec. 9-7): Abner FCF & TripleJ Multiple',
            detail: 'Abner: FCF_1 = $315M → V_op = $7,875M → Equity = 7,875 + 200 - 3,875 = $4,200M / 200M = $21.00. TripleJ: EV = $30B → Equity = $30B + $6B - $11B = $25B / 1B = $25.00.',
            formulaLatex: 'P_{0,\\text{Abner}} = \\$21.00, \\qquad P_{0,\\text{TripleJ}} = \\$25.00',
          },
          {
            label: 'Part C (9-16): Carnes Reverse-Solve Growth Rate',
            detail: '33.271(0.09 - g) = 2.197(1 + g) → 2.9944 - 33.271g = 2.197 + 2.197g → g = 0.7974 / 35.468 = 2.25%.',
            formulaLatex: 'g = 2.25\\%',
          },
        ],
        rubricCriteria: [
          'Constructs FCF_1 accurately and remembers $200M nonoperating cash in Abner (8 pts)',
          'Applies EV + Cash - Debt bridge cleanly for TripleJ (4 pts)',
          'Solves multistage constant g algebraically for Carnes (8 pts)',
        ],
      },
      {
        id: 'm2-q4',
        number: 4,
        title: 'Coleman Technologies Integrated Corporate WACC (15e Problem 10-22)',
        topicTag: '15e Ch 10 · Cost of Capital Case',
        marks: 25,
        prompt:
          'Coleman Technologies has T = 40% and target capital structure 30% debt, 10% preferred, and 60% common equity:\n• Debt: 15-year, 12% semiannual bonds trading at $1,153.72 ($1,000 par, no flotation on private placement).\n• Preferred: 10% ($10/yr, paid $2.50/qtr), $100 par, priced at $111.10.\n• Common equity: P_0 = $50.00, D_0 = $4.19, g = 5%, b = 1.2, r_RF = 7%, RP_M = 6%, Bond-Yield RP = 4%. External stock flotation F = 15%.\nCompute (a) after-tax debt cost (%), (b) nominal preferred cost r_p (%), (c) average r_s across CAPM, DCF & BY+RP (%), (d) external equity r_e (%), and (e) WACC using retained earnings (%).',
        parts: [
          { id: 'm2q4_rd', label: 'a. After-tax cost of debt (%)', unit: '%', expected: 6.0, tolerance: 0.05, decimals: 2 },
          { id: 'm2q4_rp', label: 'b. Nominal cost of preferred r_p (%)', unit: '%', expected: 9.0, tolerance: 0.05, decimals: 2 },
          { id: 'm2q4_rs', label: 'c. Average cost of retained earnings r_s (%)', unit: '%', expected: 14.0, tolerance: 0.05, decimals: 2 },
          { id: 'm2q4_re', label: 'd. Cost of external common equity r_e (%)', unit: '%', expected: 15.35, tolerance: 0.08, decimals: 2 },
          { id: 'm2q4_wacc', label: 'e. Coleman composite WACC (%)', unit: '%', expected: 11.1, tolerance: 0.08, decimals: 2 },
        ],
        hints: [
          'Check r_semi = 5.0% manually: 60×[(1 - 1.05^-30)/0.05] + 1000/1.05^30 = 922.35 + 231.38 = $1,153.72 exact!',
          'CAPM = 14.20%, DCF = 13.80%, BY+RP = 14.00% → average r_s = 14.00%.',
        ],
        manualFormula: '\\text{WACC} = 0.30r_d(1-0.40) + 0.10r_p + 0.60r_s',
        solutionSteps: [
          {
            label: 'a & b. Debt YTM Tax Shield & Untaxed Preferred',
            detail: 'r_d = 10.00% × (1 - 0.40) = 6.00%. r_p = $10.00 / $111.10 = 9.00% (no tax shield!).',
            formulaLatex: 'r_d(1-T) = 6.00\\%, \\qquad r_p = 9.00\\%',
          },
          {
            label: 'c, d & e. Equity r_s Triangulation, Flotation r_e & WACC',
            detail: 'CAPM = 14.20%, DCF = 4.19(1.05)/50 + 5% = 13.80%, BY+RP = 10% + 4% = 14.00% → r_s = 14.00%. r_e = 4.3995/(50×0.85) + 5% = 15.35%. WACC = 0.30(6) + 0.10(9) + 0.60(14) = 11.10%.',
            formulaLatex: 'r_s = 14.00\\%, \\quad r_e = 15.35\\%, \\quad \\text{WACC} = 11.10\\%',
          },
        ],
        rubricCriteria: [
          'Solves 30-period semiannual bond YTM manually to 10% pre-tax / 6% after-tax (7 pts)',
          'Keeps preferred at 9% nominal with no tax adjustment (4 pts)',
          'Computes all three r_s methods and flotation r_e cleanly (8 pts)',
          'Weights accurately to 11.10% WACC (6 pts)',
        ],
      },
      {
        id: 'm2-q5',
        number: 5,
        title: '3-Year MACRS Expansion Project (12-ST2) & Inflation Replacement Chain (12-15)',
        topicTag: '15e Ch 12 & App. 12A · Cash Flows & Unequal Lives',
        marks: 20,
        prompt:
          'Part A (15e 12-ST2 Printer Cartridges): Equipment = $55,000 + $10,000 installation ($65,000 depreciable basis). ΔNOWC = $5,000 CA - $3,000 AP = $2,000 (recovered at t = 3). Annual sales = $200,000, VC = 70% of sales, fixed costs = $30,000/yr, 3-yr MACRS = [33%, 45%, 15%, 7%], Year-3 Salvage = $10,000, T = 40%, WACC = 11%. Find (a1) Year-0 outlay magnitude |CF_0| ($), (a2) Year-2 cash flow CF_2 ($), (a3) After-Tax Salvage Value ($), and (a4) Project NPV ($).\nPart B (15e 12-15 Rini Airlines): 10-yr route; Plane A costs $95M initially, pays $35M/yr for 5 yrs, and costs $105M to replace at Year 5 (paying $35M/yr in Years 6–10). WACC = 9%. Compute (b) Plane A’s 10-year Replacement Chain NPV ($M).',
        parts: [
          { id: 'm2q5_cf0', label: 'a1. Year-0 initial outlay magnitude |CF_0| ($)', unit: '$', expected: 67000, tolerance: 15, decimals: 0 },
          { id: 'm2q5_cf2', label: 'a2. Year-2 operating cash flow CF_2 ($)', unit: '$', expected: 29700, tolerance: 25, decimals: 0 },
          { id: 'm2q5_atsv', label: 'a3. After-tax salvage value at Year 3 ($)', unit: '$', expected: 7820, tolerance: 15, decimals: 0 },
          { id: 'm2q5_npv', label: 'a4. Printer cartridge NPV at 11% ($)', unit: '$', expected: 4244.52, tolerance: 25, decimals: 2 },
          { id: 'm2q5_rini', label: 'b. Rini Plane A 10-yr inflated Chain NPV ($M)', unit: '$', expected: 61.38, tolerance: 0.15, decimals: 2 },
        ],
        hints: [
          '12-ST2: Do NOT subtract $10k salvage from the $65k MACRS basis! Remaining BV_3 = 7% × $65k = $4,550.',
          'Rini: -95 + 35×PVIFA(9%, 10) - 105 / 1.09^5.',
        ],
        manualFormula: 'OCF_t = \\text{EBITDA}(1-T) + T(\\text{Depr}_t), \\qquad \\text{AT Salv} = SV - T(SV - BV_{\\text{rem}})',
        solutionSteps: [
          {
            label: 'Part A (12-ST2): MACRS Tax Shields, Remaining BV & NPV',
            detail: 'CF_0 = -$67,000. Depr = [$21,450, $29,250, $9,750]. OCF_t = $30,000(0.60) + 0.40(Depr_t) = [$26,580, $29,700, $21,900]. AT Salv = 10,000 - 0.4(10,000 - 4,550) = $7,820. Total CF_3 = 21,900 + 7,820 + 2,000 = $31,720 → NPV = $4,244.52.',
            formulaLatex: 'CF_2 = \\$29,700, \\quad \\text{AT Salv} = \\$7,820, \\quad \\text{NPV} = \\$4,244.52',
          },
          {
            label: 'Part B (12-15): Rini Explicit Replacement Chain With Cost Inflation',
            detail: 'PVIFA(9%,10) = 6.41766 → -95 + 35(6.41766) - 105/1.09^5 = -95 + 224.62 - 68.24 = $61.38M.',
            formulaLatex: '\\text{Chain NPV}_A = \\$61.38\\text{M}',
          },
        ],
        rubricCriteria: [
          'Preserves full $65,000 MACRS basis including installation and excludes salvage subtraction (5 pts)',
          'Calculates remaining 7% BV = $4,550 and taxes gain properly in AT Salvage (5 pts)',
          'Recovers +$2,000 NOWC at Year 3 and discounts to NPV = $4,244.52 (5 pts)',
          'Models Year-5 inflated -$105M replacement explicitly inside Rini Chain (5 pts)',
        ],
      },
    ],
  },

  {
    id: 'mock-3-psx',
    number: 3,
    title: 'Mock Final 3: Pakistani Market & PSX 15e Applied Paper (PKR)',
    domain: 'Brigham & Houston 15e Formulas Applied to PSX Corporates (PKR)',
    totalMarks: 100,
    durationMinutes: 180,
    difficulty: 'Applied Local Context',
    scenario:
      'A 100-mark Brigham & Houston 15e exam set in Pakistani PKR corporate scenarios (Karachi Manufacturing, PSX Cement & Bank portfolios, Fauji Energy & Indus Tech, Lucky Textile T = 35%, and Gwadar Infrastructure) keeping strict 15e algebra and manual formulas.',
    topicsTested: [
      'Ch 5: Monthly PKR Lease-Loan EFF%, Month-2 Interest & Annuity Due',
      'Ch 8: PSX Historical Est. σ (N - 1), Beta vs. KSE-100 & Sharpe',
      'Ch 9: Fauji Energy Multistage DDM & Indus Tech FCF Entity Bridge',
      'Ch 10: Lucky Textile 12% Semi-Annual Sukuk WACC & BP_RE (T = 35%)',
      'Ch 11 & 12-7: Gwadar Scale Conflict, MIRR, Crossover & EAA',
    ],
    pacingGuide: [
      { window: '00–25 min', target: 'Q1 (15 pts: PKR Monthly Loan Amortization + Annuity Due FV)' },
      { window: '25–70 min', target: 'Q2 (25 pts: 5-Year KSE Historical SD N-1, Portfolio SD & Beta)' },
      { window: '70–105 min', target: 'Q3 (20 pts: Fauji DDM + Indus Tech Corporate FCF)' },
      { window: '105–142 min', target: 'Q4 (20 pts: Lucky Textile 20-Period Debt YTM & WACC)' },
      { window: '142–180 min', target: 'Q5 (20 pts: Gwadar NPV/IRR/MIRR/Crossover + EAA)' },
    ],
    questions: [
      {
        id: 'm3-q1',
        number: 1,
        title: 'Karachi Manufacturing PKR Monthly Loan & Beginning-of-Year Sinking Fund',
        topicTag: '15e Ch 5 · Time Value of Money (PKR)',
        marks: 15,
        prompt:
          'Part A: Karachi Manufacturing borrows PKR 10,000,000 at 12.0% nominal APR compounded monthly (1.0% per month) amortized over 60 equal monthly payments. Compute (a1) Effective Annual Rate EFF% (%), (a2) monthly installment PMT (PKR), and (a3) Month-2 Interest portion (PKR).\nPart B: Separately, the firm deposits PKR 250,000 at the BEGINNING of each year for 6 years at 10% annually. Find (b) Year-6 accumulated Future Value (PKR).',
        parts: [
          { id: 'm3q1_eff', label: 'a1. Effective Annual Rate EFF% (%)', unit: '%', expected: 12.68, tolerance: 0.05, decimals: 2 },
          { id: 'm3q1_pmt', label: 'a2. Monthly loan installment PMT (PKR)', unit: '', expected: 222444.48, tolerance: 50, decimals: 2 },
          { id: 'm3q1_int2', label: 'a3. Month-2 interest paid (PKR)', unit: '', expected: 98775.56, tolerance: 25, decimals: 2 },
          { id: 'm3q1_fvdue', label: 'b. Year-6 Annuity Due Future Value (PKR)', unit: '', expected: 2121792.75, tolerance: 100, decimals: 2 },
        ],
        hints: [
          'Monthly r = 1.0%: PVIFA(1%, 60) = [1 - 1.01^-60]/0.01 = 44.955038.',
          'Month-1 Int = 1% × 10M = PKR 100,000 → Principal repaid = 222,444.48 - 100,000 = PKR 122,444.48.',
        ],
        manualFormula: '\\text{PMT} = \\frac{\\text{PV}}{[1 - (1 + r)^{-60}]/r}, \\qquad FV_{\\text{due}} = PMT\\left[\\frac{(1+r)^N - 1}{r}\\right](1 + r)',
        solutionSteps: [
          {
            label: 'Part A: Monthly EFF%, PMT & Month-2 Interest',
            detail: 'EFF = 1.01^12 - 1 = 12.68%. PMT = 10,000,000 / 44.955038 = PKR 222,444.48. End Month-1 balance = 10,000,000 - 122,444.48 = PKR 9,877,555.52 → Month-2 Int = 1% × 9,877,555.52 = PKR 98,775.56.',
            formulaLatex: '\\text{EFF} = 12.68\\%, \\quad \\text{PMT} = 222,444.48, \\quad \\text{Int}_2 = 98,775.56',
          },
          {
            label: 'Part B: 6-Year Annuity Due Accumulation',
            detail: '250,000 × [(1.10^6 - 1)/0.10] × 1.10 = 250,000 × 7.71561 × 1.10 = PKR 2,121,792.75.',
            formulaLatex: 'FV_{\\text{due}} = \\text{PKR } 2,121,792.75',
          },
        ],
        rubricCriteria: [
          'Matches monthly compounding frequency r = 1.0% across N = 60 periods (7 pts)',
          'Updates balance before computing Month-2 interest (4 pts)',
          'Applies (1 + 0.10) annuity-due multiplier accurately (4 pts)',
        ],
      },
      {
        id: 'm3-q2',
        number: 2,
        title: 'PSX Historical Portfolio Risk (Est. σ with N - 1), Sharpe & KSE-100 Beta',
        topicTag: '15e Ch 8 · Historical Returns & CAPM',
        marks: 25,
        prompt:
          'Over the past 5 years (2019–2023), PSX Cement Co. earned [-12%, +24%, +18%, -6%, +36%], PSX Bank earned [+6%, +14%, +10%, +4%, +16%], and the KSE-100 Market Index earned [-8%, +18%, +14%, -2%, +28%]. T-bill r_RF = 8.0%.\nUsing 15e Eq. 8.2b (N - 1 denominator), compute (a) Cement 5-yr mean return (%), (b) Cement Est. σ (%), (c) Cement Sharpe Ratio, (d) Cement historical Beta vs. KSE-100, and (e) Est. σ (%) of a 60% Cement / 40% Bank portfolio.',
        parts: [
          { id: 'm3q2_avg', label: 'a. Cement historical average return (%)', unit: '%', expected: 12.0, tolerance: 0.05, decimals: 2 },
          { id: 'm3q2_sd', label: 'b. Cement sample Est. σ (%) [N - 1 = 4]', unit: '%', expected: 20.35, tolerance: 0.1, decimals: 2 },
          { id: 'm3q2_sh', label: 'c. Cement Sharpe Ratio (r_RF = 8%)', unit: '', expected: 0.1966, tolerance: 0.01, decimals: 4 },
          { id: 'm3q2_beta', label: 'd. Cement Beta vs. KSE-100', unit: '', expected: 1.376, tolerance: 0.03, decimals: 3 },
          { id: 'm3q2_sdp', label: 'e. 60/40 Portfolio sample Est. σ_p (%)', unit: '%', expected: 14.17, tolerance: 0.15, decimals: 2 },
        ],
        hints: [
          'Cement sum = 60% / 5 = 12.00%; sum squared dev = (-24)^2 + 12^2 + 6^2 + (-18)^2 + 24^2 = 1,656 → divide by 4 → sqrt(414) = 20.35%!',
          'For portfolio SD: compute yearly 60/40 returns [-4.8%, 20.0%, 14.8%, -2.0%, 28.0%] → Est. σ with N - 1 = 4!',
        ],
        manualFormula: '\\text{Est. }\\sigma = \\sqrt{\\frac{\\sum(\\bar{r}_t - \\bar{r}_{\\text{Avg}})^2}{N-1}}, \\qquad b = \\frac{\\sum (r_{i,t} - \\bar{r}_i)(r_{M,t} - \\bar{r}_M)}{\\sum (r_{M,t} - \\bar{r}_M)^2}',
        solutionSteps: [
          {
            label: 'a, b & c. Cement Mean, Est. σ & Sharpe Ratio',
            detail: 'Mean = 12.00%. Sum sq dev = 0.1656 / 4 = 0.0414 → Est. σ = 20.35%. Sharpe = (12.0 - 8.0)/20.347 = 0.1966.',
            formulaLatex: '\\bar{r}_C = 12.00\\%, \\quad \\text{Est. }\\sigma_C = 20.35\\%, \\quad \\text{Sharpe} = 0.1966',
          },
          {
            label: 'd & e. Sample Slope Beta & 60/40 Portfolio Realized Est. σ',
            detail: 'KSE mean = 10.00%. Cov_sum = 0.1140, Market_sum = 0.0828 → Beta = 0.1140 / 0.0828 = 1.376. Portfolio yearly returns [-4.8, 20.0, 14.8, -2.0, 28.0]% (avg 11.20%) → Est. σ_p = 14.17%.',
            formulaLatex: 'b_C = 1.376, \\qquad \\text{Est. }\\sigma_p = 14.17\\%',
          },
        ],
        rubricCriteria: [
          'Divides sample variance by (N - 1 = 4) for both single stock and portfolio (10 pts)',
          'Computes manual covariance / market variance ratio accurately for Beta (9 pts)',
          'Subtracts r_RF = 8% in Sharpe Ratio (6 pts)',
        ],
      },
      {
        id: 'm3-q3',
        number: 3,
        title: 'Fauji Energy Multistage Dividends & Indus Tech Corporate FCF (PKR)',
        topicTag: '15e Ch 9 · Equity Valuation',
        marks: 20,
        prompt:
          'Part A (DDM): Fauji Energy just paid D_0 = PKR 8.00. Dividends grow 20% in Years 1 & 2, 12% in Year 3, and 6% forever thereafter. Shareholders require r_s = 16%. Compute (a1) Horizon Price P_3 (PKR) and (a2) current stock price P_0 (PKR).\nPart B (FCF Model): Indus Tech projects FCFs of -PKR 200M (Yr 1), PKR 400M (Yr 2), and PKR 700M (Yr 3), followed by 7% constant growth. WACC = 14%, Nonoperating Cash = PKR 300M, Market Debt = PKR 1,200M, and Common Shares = 50M. Compute (b1) HV_3 (PKR M), (b2) V_op (PKR M), and (b3) P_0 per share (PKR).',
        parts: [
          { id: 'm3q3_p3', label: 'a1. Fauji Horizon Price P_3 (PKR)', unit: '', expected: 136.77, tolerance: 0.25, decimals: 2 },
          { id: 'm3q3_p0a', label: 'a2. Fauji Stock Price today P_0 (PKR)', unit: '', expected: 112.72, tolerance: 0.25, decimals: 2 },
          { id: 'm3q3_hv3', label: 'b1. Indus Tech Horizon Value HV_3 (PKR M)', unit: '', expected: 10700.0, tolerance: 5.0, decimals: 2 },
          { id: 'm3q3_vop', label: 'b2. Indus Tech Value of Operations V_op (PKR M)', unit: '', expected: 7827.02, tolerance: 5.0, decimals: 2 },
          { id: 'm3q3_p0b', label: 'b3. Indus Tech Share Price P_0 (PKR)', unit: '', expected: 138.54, tolerance: 0.3, decimals: 2 },
        ],
        hints: [
          'Fauji: D_1 = 9.60, D_2 = 11.52, D_3 = 12.9024 → P_3 = 12.9024(1.06)/(0.16 - 0.06).',
          'Indus Tech: Equity = 7,827.02 + 300 - 1,200 = PKR 6,927.02M / 50M shares!',
        ],
        manualFormula: 'V_{op} = \\sum_{t=1}^3 \\frac{FCF_t}{1.14^t} + \\frac{HV_3}{1.14^3}, \\qquad P_0 = \\frac{V_{op} + \\text{Cash} - \\text{Debt}}{\\text{Shares}}',
        solutionSteps: [
          {
            label: 'Part A: Fauji Multistage DDM',
            detail: 'D_1 = 9.60, D_2 = 11.52, D_3 = 12.9024. P_3 = 12.9024(1.06)/0.10 = PKR 136.77. P_0 = 9.60/1.16 + 11.52/1.16^2 + (12.9024+136.7654)/1.16^3 = PKR 112.72.',
            formulaLatex: 'P_3 = 136.77, \\qquad P_0 = 112.72',
          },
          {
            label: 'Part B: Indus Tech Entity-to-Equity Valuation',
            detail: 'HV_3 = 700(1.07)/(0.14 - 0.07) = PKR 10,700M. V_op = -200/1.14 + 400/1.14^2 + 11400/1.14^3 = PKR 7,827.02M. P_0 = (7827.02 + 300 - 1200)/50 = PKR 138.54.',
            formulaLatex: 'HV_3 = 10,700\\text{M}, \\quad V_{op} = 7,827.02\\text{M}, \\quad P_0 = 138.54',
          },
        ],
        rubricCriteria: [
          'Discounts P_3 by 1.16^3 alongside D_3 (8 pts)',
          'Applies 14% WACC to negative early FCF (-200M) and includes +300M Cash - 1,200M Debt bridge (12 pts)',
        ],
      },
      {
        id: 'm3-q4',
        number: 4,
        title: 'Lucky Textile Corporate WACC & Retained Earnings Breakpoint (T = 35%)',
        topicTag: '15e Ch 10 · Cost of Capital (PKR)',
        marks: 20,
        prompt:
          'Lucky Textile targets 40% Debt, 10% Preferred, and 50% Common Equity, and faces T = 35%:\n• Debt: 10-year, 14% semiannual bonds (PKR 70/period, par PKR 1,000) selling at PKR 1,114.70.\n• Preferred: PKR 15 annual dividend netting PKR 95.00 per share after flotation.\n• Common equity: D_0 = PKR 6.00, g = 8%, P_0 = PKR 100.00, new equity flotation F = 10%. Addition to retained earnings = PKR 450M.\nCompute (a) after-tax debt cost (%), (b) preferred cost r_p (%), (c) retained earnings cost r_s (%) & external r_e (%), (d) WACC with retained earnings (%) vs. new stock (%), and (e) BP_RE (PKR M).',
        parts: [
          { id: 'm3q4_rdat', label: 'a. After-tax cost of debt (%)', unit: '%', expected: 7.8, tolerance: 0.05, decimals: 2 },
          { id: 'm3q4_rp', label: 'b. Cost of preferred stock r_p (%)', unit: '%', expected: 15.79, tolerance: 0.05, decimals: 2 },
          { id: 'm3q4_re', label: 'c. Cost of external equity r_e (%)', unit: '%', expected: 15.2, tolerance: 0.05, decimals: 2 },
          { id: 'm3q4_wacc1', label: 'd1. WACC using retained earnings (%)', unit: '%', expected: 11.94, tolerance: 0.08, decimals: 2 },
          { id: 'm3q4_bp', label: 'e. Retained Earnings Breakpoint BP_RE (PKR M)', unit: '', expected: 900.0, tolerance: 1.0, decimals: 2 },
        ],
        hints: [
          'Check 6% semiannual (12% annual) on bond: 70×11.46992 + 1000/1.06^20 = 802.89 + 311.80 = PKR 1,114.70 exact!',
          'D_1 = 6.00(1.08) = PKR 6.48 → r_s = 14.48%, r_e = 6.48/90 + 8% = 15.20%.',
        ],
        manualFormula: 'r_{d,\\text{AT}} = r_d(1 - 0.35), \\qquad BP_{RE} = \\frac{450\\text{M}}{0.50}',
        solutionSteps: [
          {
            label: 'a, b & c. Marginal Component Costs',
            detail: 'Pre-tax YTM = 2 × 6% = 12.00% → r_d(1-T) = 12%(0.65) = 7.80%. Preferred = 15/95 = 15.79%. Common: D_1 = 6.48 → r_s = 6.48/100 + 8% = 14.48%; r_e = 6.48/90 + 8% = 15.20%.',
            formulaLatex: 'r_{d,\\text{AT}} = 7.80\\%, \\quad r_p = 15.79\\%, \\quad r_s = 14.48\\%, \\quad r_e = 15.20\\%',
          },
          {
            label: 'd & e. Composite WACC & Breakpoint',
            detail: 'WACC_RE = 0.40(7.80) + 0.10(15.79) + 0.50(14.48) = 11.94% (New equity WACC = 12.30%). BP_RE = 450 / 0.50 = PKR 900.00M.',
            formulaLatex: '\\text{WACC}_{RE} = 11.94\\%, \\qquad BP_{RE} = \\text{PKR } 900.00\\text{M}',
          },
        ],
        rubricCriteria: [
          'Identifies 6% semiannual / 12% nominal bond YTM and multiplies by 0.65 (6 pts)',
          'Leaves preferred untaxed and places (1 - 0.10) only under D_1 in r_e (6 pts)',
          'Computes WACC_RE = 11.94% and BP_RE = PKR 900M accurately (8 pts)',
        ],
      },
      {
        id: 'm3-q5',
        number: 5,
        title: 'Gwadar Solar vs. Port Terminal Ranking Conflict & Unequal-Life EAA',
        topicTag: '15e Ch 11 & Sec. 12-7 · Capital Budgeting (PKR)',
        marks: 20,
        prompt:
          'Part A (Scale Conflict): At WACC = 12%, mutually exclusive Solar Project S = [-500, 260, 220, 150, 110] (PKR M) and Port Terminal P = [-900, 100, 250, 450, 720] (PKR M). Compute (a1) Solar NPV_S (PKR M), (a2) Port Terminal NPV_P (PKR M), (a3) Port Terminal MIRR_P (%), and (a4) Crossover Rate (%).\nPart B (Sec. 12-7): Two repeatable machines at 12% WACC: U1 = [-100, 65, 65] (2 yrs) and U2 = [-150, 52, 52, 52, 52] (4 yrs). Compute winning EAA (PKR M/yr) of U1.',
        parts: [
          { id: 'm3q5_npvs', label: 'a1. Solar Project S NPV at 12% (PKR M)', unit: '', expected: 84.2, tolerance: 0.5, decimals: 2 },
          { id: 'm3q5_npvp', label: 'a2. Port Terminal P NPV at 12% (PKR M)', unit: '', expected: 166.46, tolerance: 0.5, decimals: 2 },
          { id: 'm3q5_mirrp', label: 'a3. Port Terminal P MIRR at 12% (%)', unit: '%', expected: 16.85, tolerance: 0.1, decimals: 2 },
          { id: 'm3q5_cross', label: 'a4. Crossover Rate between S & P (%)', unit: '%', expected: 16.87, tolerance: 0.2, decimals: 2 },
          { id: 'm3q5_eaa', label: 'b. Winning Machine U1 EAA (PKR M/yr)', unit: '', expected: 5.83, tolerance: 0.1, decimals: 2 },
        ],
        hints: [
          'Solar has higher IRR (21.14% > 18.41%), yet WACC = 12% < 16.87% crossover makes Port Terminal P win on NPV (166.46 > 84.20)!',
          'For U1: NPV_1 = -100 + 65×1.69005 = 9.853 → EAA = 9.853 / 1.69005 = 5.83.',
        ],
        manualFormula: '\\text{NPV}_P - \\text{NPV}_S \\implies \\Delta CF = [-400, -160, +30, +300, +610]',
        solutionSteps: [
          {
            label: 'Part A: Scale Ranking Conflict Resolved by NPV & MIRR',
            detail: 'NPV_S = 84.20M; NPV_P = 166.46M (Choose P!). TV_P = 100(1.12^3) + 250(1.12^2) + 450(1.12) + 720 = 1,678.09M → MIRR_P = (1678.09/900)^0.25 - 1 = 16.85%. Solve ΔCF = [-400, -160, +30, +300, +610] = 0 → r_cross = 16.87%.',
            formulaLatex: '\\text{NPV}_P = 166.46, \\quad \\text{MIRR}_P = 16.85\\%, \\quad r_{\\text{cross}} = 16.87\\%',
          },
          {
            label: 'Part B: Machine U1 vs. U2 EAA',
            detail: 'NPV_U1 = 9.853 → EAA_U1 = 9.853 / PVIFA(12%,2) = 5.83/yr (> U2’s 2.61/yr).',
            formulaLatex: '\\text{EAA}_{U1} = \\text{PKR } 5.83\\text{M/yr}',
          },
        ],
        rubricCriteria: [
          'Correctly rejects Solar despite higher IRR (21.14%) below 16.87% crossover (7 pts)',
          'Compounds Port Terminal inflows to t = 4 at 12% for MIRR = 16.85% (5 pts)',
          'Computes Crossover Rate manually via ΔCF bracketing (4 pts)',
          'Converts unequal-life NPV to EAA accurately (4 pts)',
        ],
      },
    ],
  },

  {
    id: 'mock-4-gauntlet',
    number: 4,
    title: 'Mock Final 4: Hardest Past-Exam 15e Synthesis Gauntlet',
    domain: 'Challenging Tier Brigham & Houston 15e Problems · Maximum Difficulty',
    totalMarks: 100,
    durationMinutes: 180,
    difficulty: 'Challenge Gauntlet',
    scenario:
      'Designed specifically to bullet-proof you against the toughest problem types in Brigham & Houston 15e: escalating multi-year college tuition (5-40 & 5-33), scenario market returns & beta hurdles (8-21 & 8-13), delayed zero-dividend startups & Brandtly FCF (9-14 & 9-19), Skye MV WACC + Olsen Double Breakpoints (10-21 & 10-10), and irregular multi-outflow MIRR + Overton Unequal Lives (11-17, 11-19, 11-22, 12-14).',
    topicsTested: [
      'Ch 5: Escalating College Funding (5-40) & Growing Annuity (5-33)',
      'Ch 8: Kish Multi-State Market Return & Hurdle (8-21) + 8-13',
      'Ch 9: Computech Delayed Stock (9-14) & Brandtly FCF (9-19)',
      'Ch 10: Skye Computer MV WACC (10-21) & Olsen Last-Dollar WACC (10-10)',
      'Ch 11 & 12-7: 11-17 Multi-Outflow MIRR, 11-22 Reverse Outflow & Overton 12-14',
    ],
    pacingGuide: [
      { window: '00–35 min', target: 'Q1 (20 pts: Timeline Discipline on 5-40 & 5-33)' },
      { window: '35–65 min', target: 'Q2 (15 pts: Scenario Market CAPM 8-21 & Implied RP_M 8-13)' },
      { window: '65–102 min', target: 'Q3 (20 pts: Computech Delayed DDM 9-14 & Brandtly FCF 9-19)' },
      { window: '102–140 min', target: 'Q4 (20 pts: Skye MV Weights + CAPM-Diff r_e & Olsen BP)' },
      { window: '140–180 min', target: 'Q5 (25 pts: 11-17 Year-7 Outflow, 11-22 & Overton 12-14)' },
    ],
    questions: [
      {
        id: 'm4-q1',
        number: 1,
        title: 'Escalating 4-Year College Fund (5-40) & Growing Savings Deposits (5-33)',
        topicTag: '15e Ch 5 · Complex Multi-Step Timelines',
        marks: 20,
        prompt:
          'Part A (15e 5-40): A child turns 13 today (5 years until starting college at 18). Tuition costs $12,000 today and rises 6% annually; 4 equal annual bills are due at ages 18, 19, 20, and 21 (t = 5, 6, 7, 8). Account earns 9%, starts with $10,000 today (t = 0), and receives 6 equal annual deposits starting TODAY (t = 0, 1, 2, 3, 4, 5). Compute (a1) PV needed at age 18 (t = 5, $) and (a2) each of the 6 deposits ($).\nPart B (15e 5-33): You deposit $9,000 at the end of Year 1, increasing deposits 5% in Year 2 and 5% in Year 3, earning 8% compounded annually. Find Year-3 Future Value ($).',
        parts: [
          { id: 'm4q1_pv18', label: 'a1. College PV needed at age 18 / t = 5 ($)', unit: '$', expected: 61631.26, tolerance: 10, decimals: 2 },
          { id: 'm4q1_pmt40', label: 'a2. Required 6 equal annual deposits ($)', unit: '$', expected: 6146.88, tolerance: 5, decimals: 2 },
          { id: 'm4q1_fv33', label: 'b. Year-3 FV of 5% growing deposits ($)', unit: '$', expected: 30626.1, tolerance: 5, decimals: 2 },
        ],
        hints: [
          '5-40 tuition checks: Age 18 = 12,000(1.06)^5 = $16,058.71 → Age 19 = $17,022.23 → Age 20 = $18,043.56 → Age 21 = $19,126.18. Discount 19..21 back to t = 5 at 9%!',
          'Remaining gap at t = 5 = 61,631.26 - 10,000(1.09)^5 = $46,245.02. Because the 6th deposit sits AT t = 5, this is an ORDINARY 6-payment FVIFA at 9% (7.52333)!',
        ],
        manualFormula: 'PV_{t=5} = \\sum_{k=0}^3 \\frac{12,000(1.06)^{5+k}}{1.09^k}, \\qquad PMT = \\frac{PV_5 - 10,000(1.09)^5}{\\text{FVIFA}(9\\%, 6)}',
        solutionSteps: [
          {
            label: 'Part A (5-40): Age-18 Target & 6-Deposit Ordinary FVIFA Match',
            detail: 'PV at age 18 = 16,058.71 + 17,022.23/1.09 + 18,043.56/1.09^2 + 19,126.18/1.09^3 = $61,631.26. FV($10k) = $15,386.24 → Gap = $46,245.02. Divide by FVIFA(9%,6) = 7.523335 → $6,146.88.',
            formulaLatex: 'PV_{18} = \\$61,631.26, \\qquad PMT = \\$6,146.88',
          },
          {
            label: 'Part B (5-33): Growing-Deposit Terminal Sum',
            detail: 'Deposits at t=1,2,3 are $9,000, $9,450, $9,922.50 → FV = 9,000(1.08)^2 + 9,450(1.08) + 9,922.50 = 10,497.60 + 10,206.00 + 9,922.50 = $30,626.10.',
            formulaLatex: 'FV_3 = \\$30,626.10',
          },
        ],
        rubricCriteria: [
          'Aligns all 4 escalating tuition bills cleanly at age 18 (t = 5) (8 pts)',
          'Recognizes t=0..5 deposits form a 6-payment ordinary annuity ending at t = 5 (7 pts)',
          'Compounds each growing deposit by appropriate remaining years (5 pts)',
        ],
      },
      {
        id: 'm4-q2',
        number: 2,
        title: 'Scenario Market Return, Portfolio Beta & CAPM Hurdle (8-21 & 8-13)',
        topicTag: '15e Ch 8 · CAPM & Portfolio Weights',
        marks: 15,
        prompt:
          'Part A (15e 8-21 Kish Hedge Fund): Market returns have probabilities [0.1, 0.2, 0.4, 0.2, 0.1] for states [-28%, 0%, 12%, 30%, 50%], and r_RF = 6%. Kish’s $500M portfolio holds $160M (b=0.5), $120M (b=1.2), $80M (b=1.8), $80M (b=1.0), and $60M (b=1.6). Compute (a1) expected market return r_M (%), (a2) Kish portfolio Beta b_p, and (a3) minimum hurdle return (%) on a proposed b = 1.50 investment.\nPart B (15e 8-13): An equal-weighted 3-stock fund holds A (r̂=9.55%, b=0.9), B (b=1.1), and C (b=1.6) in CAPM equilibrium with r_RF = 5.5%. Find (b) fund required return (%).',
        parts: [
          { id: 'm4q2_rm', label: 'a1. Expected market return r_M (%)', unit: '%', expected: 13.0, tolerance: 0.05, decimals: 2 },
          { id: 'm4q2_bp', label: 'a2. Kish portfolio Beta b_p', unit: '', expected: 1.088, tolerance: 0.01, decimals: 3 },
          { id: 'm4q2_hurd', label: 'a3. Required hurdle return at b = 1.50 (%)', unit: '%', expected: 16.5, tolerance: 0.05, decimals: 2 },
          { id: 'm4q2_f13', label: 'b. Fund P required return in 8-13 (%)', unit: '%', expected: 10.9, tolerance: 0.05, decimals: 2 },
        ],
        hints: [
          'Kish r_M = 13.0% → RP_M = 13.0% - 6.0% = 7.0%! Weighted beta = (160×0.5 + 120×1.2 + 80×1.8 + 80×1.0 + 60×1.6) / 500.',
          '8-13: 9.55% = 5.5% + 0.9(RP_M) → RP_M = 4.5%, b_p = (0.9 + 1.1 + 1.6)/3 = 1.20.',
        ],
        manualFormula: 'b_p = \\sum w_i b_i, \\qquad r = r_{RF} + (r_M - r_{RF})b',
        solutionSteps: [
          {
            label: 'Part A (8-21): Kish Portfolio Market Premium & Beta Hurdle',
            detail: 'E[r_M] = -2.8 + 0 + 4.8 + 6.0 + 5.0 = 13.0% (RP_M = 7.0%). b_p = 544 / 500 = 1.088. Hurdle(b=1.50) = 6% + 1.50(7%) = 16.50%.',
            formulaLatex: 'r_M = 13.0\\%, \\quad b_p = 1.088, \\quad r_{\\text{hurdle}} = 16.50\\%',
          },
          {
            label: 'Part B (8-13): Implied RP_M & Fund Return',
            detail: 'RP_M = (9.55 - 5.5)/0.9 = 4.5%. b_p = 1.20 → r_p = 5.5% + 1.20(4.5%) = 10.90%.',
            formulaLatex: 'r_{P,8\\text{-}13} = 10.90\\%',
          },
        ],
        rubricCriteria: [
          'Subtracts r_RF = 6% from r_M = 13% rather than treating 13% as RP_M (6 pts)',
          'Computes dollar-weighted portfolio beta accurately (5 pts)',
          'Implies RP_M cleanly from equilibrium Stock A in 8-13 (4 pts)',
        ],
      },
      {
        id: 'm4-q3',
        number: 3,
        title: 'Delayed Dividend Startup (Computech 9-14) & Brandtly FCF Valuation (9-19)',
        topicTag: '15e Ch 9 · Advanced Equity Valuation',
        marks: 20,
        prompt:
          'Part A (15e 9-14 Computech): Pays $0 dividends in Years 1–2, D_3 = $0.50 in Year 3, grows 35% in Years 4 & 5, then 7% constantly forever at r_s = 13%. Find (a1) Horizon Price P_5 ($) and (a2) Intrinsic Stock Price P_0 ($).\nPart B (15e 9-19 Brandtly): Projects FCFs [$3M, $6M, $8M, $16M] in Years 1–4, then 3% constant growth. WACC = 9%, Nonoperating Assets = $15M, Debt+Preferred = $75M, 7.5M shares. Compute (b1) HV_4 ($M), (b2) V_op ($M), and (b3) P_0 ($).',
        parts: [
          { id: 'm4q3_p5', label: 'a1. Computech Horizon Price P_5 ($)', unit: '$', expected: 16.25, tolerance: 0.05, decimals: 2 },
          { id: 'm4q3_p0c', label: 'a2. Computech Stock Price today P_0 ($)', unit: '$', expected: 10.08, tolerance: 0.05, decimals: 2 },
          { id: 'm4q3_hv4', label: 'b1. Brandtly Horizon Value HV_4 ($M)', unit: '$', expected: 274.67, tolerance: 0.5, decimals: 2 },
          { id: 'm4q3_vop', label: 'b2. Brandtly Value of Operations V_op ($M)', unit: '$', expected: 219.9, tolerance: 0.5, decimals: 2 },
          { id: 'm4q3_p0b', label: 'b3. Brandtly Share Price P_0 ($)', unit: '$', expected: 21.32, tolerance: 0.1, decimals: 2 },
        ],
        hints: [
          'Computech: D_3 = 0.50, D_4 = 0.675, D_5 = 0.91125 → P_5 = 0.91125(1.07)/0.06 = $16.25. Discount P_5 back 5 years!',
          'Brandtly: Equity = V_op ($219.90M) + NonOp ($15M) - Debt/Pref ($75M) = $159.90M / 7.5M.',
        ],
        manualFormula: '\\hat{P}_0 = \\frac{D_3}{1.13^3} + \\frac{D_4}{1.13^4} + \\frac{D_5 + P_5}{1.13^5}, \\qquad P_0 = \\frac{V_{op} + 15 - 75}{7.5}',
        solutionSteps: [
          {
            label: 'Part A (9-14): Computech Delayed Dividend Growth',
            detail: 'D_5 = 0.50(1.35)^2 = $0.91125 → P_5 = 0.91125(1.07)/0.06 = $16.25. P_0 = 0.50/1.13^3 + 0.675/1.13^4 + (0.91125+16.2506)/1.13^5 = $10.08.',
            formulaLatex: 'P_5 = \\$16.25, \\qquad P_0 = \\$10.08',
          },
          {
            label: 'Part B (9-19): Brandtly Multistage FCF',
            detail: 'HV_4 = 16(1.03)/0.06 = $274.67M. V_op = 3/1.09 + 6/1.09^2 + 8/1.09^3 + (16+274.67)/1.09^4 = $219.90M. P_0 = (219.90 + 15 - 75)/7.5 = $21.32.',
            formulaLatex: 'HV_4 = \\$274.67\\text{M}, \\quad V_{op} = \\$219.90\\text{M}, \\quad P_0 = \\$21.32',
          },
        ],
        rubricCriteria: [
          'Anchors P_5 at Year 5 and discounts zero-dividend years cleanly (8 pts)',
          'Computes Brandtly HV_4, discounts 4 years of FCFs at 9%, and completes entity-to-equity bridge (12 pts)',
        ],
      },
      {
        id: 'm4-q4',
        number: 4,
        title: 'Skye Computer Market-Value WACC (10-21) & Olsen Last-Dollar Marginal WACC (10-10)',
        topicTag: '15e Ch 10 · Breakpoints & MV Weights',
        marks: 20,
        prompt:
          'Part A (15e 10-21 Skye Computer): Debt MV = $1,200k (r_d = 10%, T = 35%), Preferred = 10k shares @ $30 ($300k MV, $3.30 div), Common = 50k shares @ $55 ($2,750k MV, D_0 = $2.10, g = 9%, F = 10%). Also CAPM gives r_s = 6% + 1.516(5%) = 13.58%, and you add DCF’s flotation spread (r_e,DCF - r_s,DCF = 0.46%) to CAPM for r_e = 14.04%. Compute (a1) WACC with retained earnings (%) and (a2) WACC with new common stock (%).\nPart B (15e 10-10 Olsen Outfitters): Target 55% equity / 45% debt, T = 40%. Olsen has $4M retained earnings (r_s = 11%, then r_e = 12.5%) and $4M debt at 9% (then 13%). Budget = $8.2M. Find (b) WACC for the LAST ($8.2M-th) dollar (%).',
        parts: [
          { id: 'm4q4_sk1', label: 'a1. Skye MV WACC with retained earnings (%)', unit: '%', expected: 11.4, tolerance: 0.1, decimals: 2 },
          { id: 'm4q4_sk2', label: 'a2. Skye MV WACC with new stock (%)', unit: '%', expected: 11.7, tolerance: 0.1, decimals: 2 },
          { id: 'm4q4_olsen', label: 'b. Olsen last-dollar marginal WACC (%)', unit: '%', expected: 9.31, tolerance: 0.05, decimals: 2 },
        ],
        hints: [
          'Skye weights: Total MV = $1,200k + $300k + $2,750k = $4,250k → w_d = 28.24%, w_p = 7.06%, w_c = 64.71%.',
          'Olsen breakpoints: BP_RE = $4M/0.55 = $7.27M; BP_debt = $4M/0.45 = $8.89M → at $8.2M, RE is exhausted (use r_e = 12.5%), while cheap debt is NOT exhausted (keep r_d = 9%)!',
        ],
        manualFormula: 'BP_{RE} = \\frac{4}{0.55} = \\$7.27\\text{M} < \\$8.2\\text{M} < BP_{\\text{debt}} = \\frac{4}{0.45} = \\$8.89\\text{M}',
        solutionSteps: [
          {
            label: 'Part A (10-21): Skye Market-Value WACC (CAPM Basis)',
            detail: 'w_d = 28.24% × 6.50% = 1.84%; w_p = 7.06% × 11.00% = 0.78%; w_c = 64.71% × 13.58% = 8.79% → WACC_RE = 11.40%. With r_e = 14.04% → WACC_new = 11.70%.',
            formulaLatex: '\\text{WACC}_{RE} = 11.40\\%, \\qquad \\text{WACC}_{new} = 11.70\\%',
          },
          {
            label: 'Part B (10-10): Double-Breakpoint Marginal Location',
            detail: 'Since $7.27M < $8.2M < $8.89M, blend 45% × 9%(0.60) + 55% × 12.5% = 2.43% + 6.875% = 9.31%.',
            formulaLatex: '\\text{WACC}_{\\$8.2\\text{M}} = 9.31\\%',
          },
        ],
        rubricCriteria: [
          'Excludes AP and computes exact Skye market weights ($1,200 / $300 / $2,750) (8 pts)',
          'Applies 0.46% flotation differential cleanly to CAPM r_s (4 pts)',
          'Locates $8.2M accurately between BP_RE ($7.27M) and BP_debt ($8.89M) for Olsen (8 pts)',
        ],
      },
      {
        id: 'm4-q5',
        number: 5,
        title: 'Multi-Sign Outflow MIRR (11-17), Reverse Outflow (11-22) & Overton EAA (12-14)',
        topicTag: '15e Ch 11 & Sec. 12-7 · Capital Budgeting Gauntlet',
        marks: 25,
        prompt:
          'Part A (15e 11-17 Project A): Cash flows at t = 0..7 are [-300, -387, -193, -100, +600, +600, +850, -180] at WACC = 11%. Compute (a1) NPV_A ($) and (a2) MIRR_A (%).\nPart B (15e 11-19): Strip mine [-2M, +13M, -12M] → compute (b1) lower IRR (%) and (b2) MIRR at WACC = 20% (%).\nPart C (15e 11-22): Cash flows [-500, 202, X, 196, 350, 451] have Year-2 outflow X, WACC = 10%, and MIRR = 14.14%. Find (c) Year-2 outflow magnitude |X| ($).\nPart D (15e 12-14 Overton): Machine 356-6 = [-$356k, $102.4k/yr × 6 yrs] at WACC = 13%. Find (d) 356-6’s winning EAA ($/yr).',
        parts: [
          { id: 'm4q5_npv17', label: 'a1. Problem 11-17 Project A NPV at 11% ($)', unit: '$', expected: 240.64, tolerance: 0.5, decimals: 2 },
          { id: 'm4q5_mirr17', label: 'a2. Problem 11-17 Project A MIRR at 11% (%)', unit: '%', expected: 14.59, tolerance: 0.1, decimals: 2 },
          { id: 'm4q5_irr19', label: 'b1. Strip mine 11-19 lower IRR (%)', unit: '%', expected: 11.4, tolerance: 0.15, decimals: 1 },
          { id: 'm4q5_mirr20', label: 'b2. Strip mine 11-19 MIRR at 20% WACC (%)', unit: '%', expected: 22.87, tolerance: 0.1, decimals: 2 },
          { id: 'm4q5_x22', label: 'c. Problem 11-22 Year-2 outflow magnitude |X| ($)', unit: '$', expected: 250.01, tolerance: 0.5, decimals: 2 },
          { id: 'm4q5_eaa14', label: 'd. Overton 356-6 winning EAA ($)', unit: '$', expected: 13345.45, tolerance: 15, decimals: 2 },
        ],
        hints: [
          '11-17A: Discount negative flows at t = 0, 1, 2, 3 AND t = 7 (-180/1.11^7) into PV_Costs ($965.11); compound ONLY inflows 4,5,6 to t = 7 ($2,503.34).',
          '11-19 at 20%: PV_Costs = 2 + 12/1.20^2 = $10.3333M; TV = 13(1.20) = $15.60M → (15.60/10.3333)^0.5 - 1 = 22.87%!',
        ],
        manualFormula: '\\text{MIRR}_A = \\left(\\frac{\\sum CIF_t(1.11)^{7-t}}{\\sum |COF_t|/1.11^t}\\right)^{1/7} - 1, \\qquad |X| = 1.10^2\\left(\\frac{\\text{TV}}{1.1414^5} - 500\\right)',
        solutionSteps: [
          {
            label: 'Parts A & B (11-17 & 11-19): Multi-Outflow NPV/MIRR & Strip Mine',
            detail: '11-17A: NPV = $240.64, MIRR = (2503.34/965.11)^(1/7) - 1 = 14.59%. 11-19: IRRs = 11.4% & 438.6%; at 20%, MIRR = (15.60/10.3333)^0.5 - 1 = 22.87% (> 20% Accept!).',
            formulaLatex: '\\text{MIRR}_{11\\text{-}17A} = 14.59\\%, \\qquad \\text{MIRR}_{11\\text{-}19}(20\\%) = 22.87\\%',
          },
          {
            label: 'Parts C & D (11-22 & 12-14): Reverse Outflow & Overton EAA',
            detail: '11-22: TV = $1,368.78 → PV_Costs = 1,368.78/1.1414^5 = $706.62 → |X| = (706.62 - 500)×1.21 = $250.01. 12-14: NPV_356-6 = $53,349.10 → EAA = 53,349.10 / PVIFA(13%,6) = $13,345.45.',
            formulaLatex: '|X| = \\$250.01, \\qquad \\text{EAA}_{356\\text{-}6} = \\$13,345.45',
          },
        ],
        rubricCriteria: [
          'Discounts Year-7 -180 outflow cleanly into PV_Costs without contaminating TV (7 pts)',
          'Applies quadratic formula & 20%-WACC MIRR accurately on 11-19 (7 pts)',
          'Back-solves Year-2 outflow |X| algebraically from MIRR (6 pts)',
          'Computes Overton EAA accurately over 6-yr PVIFA(13%, 6) (5 pts)',
        ],
      },
    ],
  },
];
