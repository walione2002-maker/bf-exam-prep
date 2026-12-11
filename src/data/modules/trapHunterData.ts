import type { TrapDrillItem } from '../../types';

export const TRAP_HUNTER_ITEMS: TrapDrillItem[] = [
  {
    id: 'trap-01',
    number: 1,
    title: 'Ordinary Annuity Instead of Annuity Due',
    topic: 'Time Value of Money',
    chapterRef: '15e Ch 5 · Sec. 5-5 & Eq. 5.5',
    symptom:
      'Deposits occur at the BEGINNING of each year ("starting today"), yet the ordinary annuity formula was applied directly.',
    flawedWork:
      'FV = $2,000 × [(1.06^5 - 1) / 0.06] = $2,000 × 5.63709 = $11,274.19',
    flawedAnswer: '$11,274.19',
    questionPrompt:
      'You deposit $2,000 at the BEGINNING of each year for 5 years into an account earning 6% compounded annually. Fix the flawed ordinary calculation to find the true Year-5 Future Value ($).',
    expectedAnswer: 11950.64,
    unit: '$',
    tolerance: 0.25,
    decimals: 2,
    fixFormulaLatex: 'FV_{\\text{due}} = FV_{\\text{ordinary}} \\times (1 + r)',
    fixedSteps: [
      'Compute ordinary FV factor: [(1.06^5 - 1) / 0.06] = 5.637093 → Ordinary FV = $11,274.19.',
      'Multiply by (1 + 0.06) = 1.06 because every deposit compounds 1 extra full year → $11,274.19 × 1.06 = $11,950.64.',
    ],
    hint: 'Every payment in an annuity due sits on the timeline one period EARLIER, earning (1 + r) extra growth.',
    explanation:
      'Under 15e Eq. 5.5, FV(Annuity Due) = PMT × PV/FV factor × (1 + r). Beginning-of-period deposits always outperform end-of-period deposits by exactly r%.',
  },
  {
    id: 'trap-02',
    number: 2,
    title: 'Deferred Annuity Discounted Back the Wrong Number of Years',
    topic: 'Time Value of Money',
    chapterRef: '15e Ch 5 · Problem 5-31 Pattern',
    symptom:
      'Four $1,500 cash flows start at Year 4 (t = 4, 5, 6, 7), and the student treats Year 3 PV as final PV or discounts by 2 years instead of 3.',
    flawedWork:
      'PV_3 = $1,500 × [(1 - 1.08^-4) / 0.08] = $4,968.19 → reported PV = $4,968.19 / 1.08^2 = $4,259.42',
    flawedAnswer: '$4,259.42',
    questionPrompt:
      'An annuity pays $1,500 at the end of Years 4, 5, 6, and 7 at an 8% annual discount rate. What is its true Present Value today at t = 0 ($)?',
    expectedAnswer: 3943.91,
    unit: '$',
    tolerance: 0.25,
    decimals: 2,
    fixFormulaLatex: 'PV_0 = \\frac{PMT \\times \\text{PVIFA}(r, 4)}{(1 + r)^3}',
    fixedSteps: [
      'An ordinary 4-payment annuity starting at t = 4 lands ONE period earlier at t = 3: PV_3 = $1,500 × 3.312127 = $4,968.19.',
      'Discount PV_3 back ALL 3 years to t = 0: PV_0 = $4,968.19 / 1.08^3 = $3,943.91.',
    ],
    hint: 'If first payment is at t = k, ordinary PVIFA places the lump sum at t = k - 1 (= 3), so discount by (1 + r)^(k - 1).',
    explanation:
      'An ordinary annuity formula ALWAYS sums value one period BEFORE its first cash flow (t = 4 - 1 = 3). Discounting only 2 years leaves the valuation at Year 1 instead of Year 0.',
  },
  {
    id: 'trap-03',
    number: 3,
    title: 'Quoting Monthly Car-Loan APR Instead of Effective Annual Rate (EFF%)',
    topic: 'Time Value of Money',
    chapterRef: '15e Ch 5 · Problem 5-8 & Eq. 5.8',
    symptom:
      'Reporting a 9.0% APR monthly-compounded auto loan as a 9.00% true annual interest cost.',
    flawedWork:
      'r_Nom = 9.00%, M = 12 → Student reports EFF% = 9.00%',
    flawedAnswer: '9.00%',
    questionPrompt:
      'A dealer quotes a 5-year auto loan at 9.0% nominal APR compounded monthly (0.75% per month). Find the true Effective Annual Rate EFF% (%).',
    expectedAnswer: 9.38,
    unit: '%',
    tolerance: 0.03,
    decimals: 2,
    fixFormulaLatex: '\\text{EFF\\%} = \\left(1 + \\frac{r_{\\text{Nom}}}{M}\\right)^M - 1',
    fixedSteps: [
      'Periodic monthly rate r_per = 9.0% / 12 = 0.75% = 0.0075.',
      'EFF% = (1.0075)^12 - 1 = 1.093807 - 1 = 9.38%.',
    ],
    hint: 'Monthly compounding applies interest 12 times per year: compute (1 + 0.09/12)^12 - 1.',
    explanation:
      'In 15e Eq. 5.8, whenever compounding M > 1, EFF% strictly exceeds nominal APR. Always use periodic rate I_Nom/M when M matches payment frequency.',
  },
  {
    id: 'trap-04',
    number: 4,
    title: 'Applying Year-2 Loan Interest to Original Principal Instead of Remaining Balance',
    topic: 'Time Value of Money',
    chapterRef: '15e Ch 5 · Sec. 5-9 & Problem 5-22',
    symptom:
      'Multiplying 8% against the starting $20,000 loan again in Year 2 instead of reducing principal by Year 1 amortization.',
    flawedWork:
      'PMT = $6,038.42; Yr-1 Int = $1,600.00; Student writes Yr-2 Int = 0.08 × $20,000 = $1,600.00',
    flawedAnswer: '$1,600.00',
    questionPrompt:
      'A $20,000 loan at 8% annual interest is amortized over 4 equal annual year-end payments of $6,038.42. What is the exact Year-2 INTEREST portion ($)?',
    expectedAnswer: 1244.93,
    unit: '$',
    tolerance: 0.25,
    decimals: 2,
    fixFormulaLatex: '\\text{Bal}_1 = \\text{Bal}_0 - (PMT - \\text{Int}_1), \\qquad \\text{Int}_2 = r \\times \\text{Bal}_1',
    fixedSteps: [
      'Yr-1 Interest = 8% × $20,000 = $1,600.00 → Yr-1 Principal repaid = $6,038.42 - $1,600.00 = $4,438.42.',
      'End Yr-1 Balance = $20,000 - $4,438.42 = $15,561.58 → Yr-2 Interest = 8% × $15,561.58 = $1,244.93.',
    ],
    hint: 'Subtract Year-1 principal amortization from $20,000 before multiplying by 8%!',
    explanation:
      'On every amortized loan in 15e Table 5.3, interest declines each year while principal repayment rises monotonically.',
  },
  {
    id: 'trap-05',
    number: 5,
    title: 'Dividing Historical Sample Variance by N Instead of (N - 1) for Est. σ',
    topic: 'Risk & Return',
    chapterRef: '15e Ch 8 · Eq. 8.2b (Problem 8-20 Pattern)',
    symptom:
      'Computing historical sample standard deviation Est. σ by dividing squared deviations by N = 4 instead of (N - 1) = 3.',
    flawedWork:
      'Returns [-10%, +20%, +10%, +20%], mean = 10%, sum of sq dev = 0.06 → sqrt(0.06 / 4) = 12.25%',
    flawedAnswer: '12.25%',
    questionPrompt:
      'Four years of realized stock returns are [-10%, +20%, +10%, +20%] (mean = 10.0%). Using 15e Eq. 8.2b for historical sample standard deviation Est. σ, find the true Est. σ (%).',
    expectedAnswer: 14.14,
    unit: '%',
    tolerance: 0.05,
    decimals: 2,
    fixFormulaLatex: '\\text{Est. }\\sigma = \\sqrt{\\frac{\\sum_{t=1}^N (\\bar{r}_t - \\bar{r}_{\\text{Avg}})^2}{N - 1}}',
    fixedSteps: [
      'Sum of squared deviations = (-0.20)^2 + (0.10)^2 + (0)^2 + (0.10)^2 = 0.04 + 0.01 + 0 + 0.01 = 0.06.',
      'Divide by degrees of freedom N - 1 = 3: Est. σ^2 = 0.06 / 3 = 0.02 → Est. σ = sqrt(0.02) = 14.14%.',
    ],
    hint: 'Historical time-series returns ALWAYS divide by (N - 1), whereas probability states divide by P_i directly!',
    explanation:
      '15e Eq. 8.2b uses (N - 1) in the denominator to produce an unbiased sample estimate (Est. σ) from historical observations.',
  },
  {
    id: 'trap-06',
    number: 6,
    title: 'Averaging Stand-Alone SDs Instead of Accounting for Correlation ρ',
    topic: 'Risk & Return',
    chapterRef: '15e Ch 8 · Sec. 8-3 Quick Question',
    symptom:
      'Taking the simple weighted average of Stock A and Stock B standard deviations, ignoring correlation ρ = +0.40.',
    flawedWork:
      'σ_p = 0.50(25%) + 0.50(35%) = 30.00%',
    flawedAnswer: '30.00%',
    questionPrompt:
      'You invest 50% in Stock A (σ = 25%) and 50% in Stock B (σ = 35%), with return correlation ρ = +0.40 (15e Sec. 8-3). Compute true portfolio standard deviation σ_p (%).',
    expectedAnswer: 25.25,
    unit: '%',
    tolerance: 0.08,
    decimals: 2,
    fixFormulaLatex: '\\sigma_p = \\sqrt{w_A^2\\sigma_A^2 + w_B^2\\sigma_B^2 + 2w_Aw_B\\rho\\sigma_A\\sigma_B}',
    fixedSteps: [
      'Variance = 0.5^2(25^2) + 0.5^2(35^2) + 2(0.5)(0.5)(0.40)(25)(35) = 156.25 + 306.25 + 175.00 = 637.50.',
      'Portfolio σ_p = sqrt(637.50) = 25.25% (strictly below 30% due to imperfect correlation ρ < +1.0!).',
    ],
    hint: 'Compute Var_p = 156.25 + 306.25 + 175 = 637.50, then take square root!',
    explanation:
      'Weighted average SD holds ONLY when ρ = +1.0. For any ρ < 1.0, diversification reduces portfolio σ_p strictly below w_A σ_A + w_B σ_B.',
  },
  {
    id: 'trap-07',
    number: 7,
    title: 'Plugging Expected Market Return r_M Into Market Risk Premium RP_M in CAPM',
    topic: 'Risk & Return',
    chapterRef: '15e Ch 8 · Eq. 8.8 (Problem 8-8 Pattern)',
    symptom:
      'Multiplying Beta directly by r_M = 10% instead of RP_M = (r_M - r_RF) = 6%.',
    flawedWork:
      'r_s = 4% + 1.4(10%) = 18.00%',
    flawedAnswer: '18.00%',
    questionPrompt:
      'Treasury bonds yield r_RF = 4.0%, the EXPECTED RETURN ON THE MARKET portfolio r_M is 10.0%, and a stock has beta b = 1.40. Find the true CAPM required return r_s (%).',
    expectedAnswer: 12.4,
    unit: '%',
    tolerance: 0.05,
    decimals: 2,
    fixFormulaLatex: 'r_i = r_{RF} + (r_M - r_{RF})b_i',
    fixedSteps: [
      'Extract Market Risk Premium first: RP_M = r_M - r_RF = 10.0% - 4.0% = 6.0%.',
      'Apply SML: r_s = 4.0% + 1.40(6.0%) = 4.0% + 8.4% = 12.40%.',
    ],
    hint: '"Return on the market" is r_M — always subtract r_RF before multiplying by beta!',
    explanation:
      'Adding r_RF to b × r_M double-counts the risk-free rate and wildly overstates equity cost.',
  },
  {
    id: 'trap-08',
    number: 8,
    title: 'Putting D_0 (Just Paid) Into Gordon Numerator Instead of D_1',
    topic: 'Stocks & Valuation',
    chapterRef: '15e Ch 9 · Sec. 9-5 & Q 9-2',
    symptom:
      'Dividing yesterday’s dividend D_0 by (r_s - g) instead of growing it to D_1 = D_0(1 + g).',
    flawedWork:
      'P_0 = $2.00 / (0.12 - 0.05) = $28.57',
    flawedAnswer: '$28.57',
    questionPrompt:
      'A company JUST PAID a dividend of D_0 = $2.00, expected to grow at constant g = 5% forever, with required return r_s = 12%. Compute the true intrinsic stock price P_0 ($).',
    expectedAnswer: 30.0,
    unit: '$',
    tolerance: 0.05,
    decimals: 2,
    fixFormulaLatex: '\\hat{P}_0 = \\frac{D_0(1 + g)}{r_s - g} = \\frac{D_1}{r_s - g}',
    fixedSteps: [
      'Grow D_0 into next year’s expected dividend: D_1 = $2.00(1.05) = $2.10.',
      'Discount perpetuity: P_0 = $2.10 / (0.12 - 0.05) = $2.10 / 0.07 = $30.00.',
    ],
    hint: '"Just paid" means D_0! Multiply by (1 + 0.05) before dividing by 0.07.',
    explanation:
      '15e Q 9-2 specifically tests this classic mistake: today’s buyer does not receive D_0 (paid yesterday), only D_1 onward.',
  },
  {
    id: 'trap-09',
    number: 9,
    title: 'Discounting Horizon Price P_N by (N + 1) Years Instead of N Years',
    topic: 'Stocks & Valuation',
    chapterRef: '15e Ch 9 · Sec. 9-6 Nonconstant Growth',
    symptom:
      'Computing P_2 from D_3 / (r_s - g), then accidentally discounting P_2 by 1.11^3 instead of 1.11^2.',
    flawedWork:
      'D_1 = $2.40, D_2 = $2.88, P_2 = $50.40 → Student discounts P_2 by 1.11^3 → P_0 = $41.35',
    flawedAnswer: '$41.35',
    questionPrompt:
      'A stock just paid D_0 = $2.00, grows 20% for 2 years (D_1 = $2.40, D_2 = $2.88), and then grows 5% constantly from Year 3 onward. Required return r_s = 11%. Find the true intrinsic price P_0 ($).',
    expectedAnswer: 45.41,
    unit: '$',
    tolerance: 0.08,
    decimals: 2,
    fixFormulaLatex: '\\hat{P}_0 = \\frac{D_1}{1 + r_s} + \\frac{D_2 + \\hat{P}_2}{(1 + r_s)^2}, \\qquad \\hat{P}_2 = \\frac{D_2(1 + g)}{r_s - g}',
    fixedSteps: [
      'D_3 = $2.88(1.05) = $3.024 → Horizon price at END OF YEAR 2: P_2 = $3.024 / (0.11 - 0.05) = $50.40.',
      'Combine Year-2 cash flows: D_2 + P_2 = $53.28, discounted at 1.11^2: P_0 = 2.40/1.11 + 53.28/1.11^2 = 2.1622 + 43.2432 = $45.41.',
    ],
    hint: 'Even though D_3 sits in P_2’s numerator, P_2 itself is received at t = 2!',
    explanation:
      'Constant-growth valuation one period before the first constant dividend puts P_N right at t = N alongside D_N.',
  },
  {
    id: 'trap-10',
    number: 10,
    title: 'Omitting Nonoperating Assets in Corporate FCF Valuation',
    topic: 'Stocks & Valuation',
    chapterRef: '15e Ch 9 · Sec. 9-7 & Q 9-8',
    symptom:
      'Subtracting Debt directly from Value of Operations (V_op) while ignoring $40M of nonoperating marketable securities.',
    flawedWork:
      'Equity = $500M - $120M = $380M → P_0 = $380M / 20M = $19.00',
    flawedAnswer: '$19.00',
    questionPrompt:
      'Using the Corporate FCF Valuation Model, a firm’s Value of Operations V_op = $500M, Nonoperating Marketable Securities = $40M, Market Value of Debt = $120M, Preferred Stock = $0, and Common Shares = 20M. Find true share price P_0 ($).',
    expectedAnswer: 21.0,
    unit: '$',
    tolerance: 0.05,
    decimals: 2,
    fixFormulaLatex: '\\hat{P}_0 = \\frac{V_{op} + \\text{Nonoperating Assets} - \\text{Debt} - \\text{Preferred}}{\\text{Shares}}',
    fixedSteps: [
      'Total Firm Value = V_op + Nonoperating Assets = $500M + $40M = $540M.',
      'Common Equity = $540M - $120M Debt = $420M → P_0 = $420M / 20M shares = $21.00.',
    ],
    hint: 'V_op captures ONLY operations; spare cash/securities above operating needs belong to shareholders too!',
    explanation:
      'Per 15e Sec. 9-7 & Question 9-8, Total Entity Value equals V_op plus Nonoperating Assets before claiming Debt and Preferred obligations.',
  },
  {
    id: 'trap-11',
    number: 11,
    title: 'Using Historical Coupon Rate & Tax-Adjusting Preferred Stock at T = 40%',
    topic: 'Cost of Capital',
    chapterRef: '15e Ch 10 · Sec. 10-2 & 10-3',
    symptom:
      'Plugging old 7% embedded coupon rate instead of 10% current bond YTM, AND multiplying preferred cost r_p by (1 - 0.40).',
    flawedWork:
      'WACC = 0.40(7%)(0.60) + 0.10(10%)(0.60) + 0.50(14%) = 1.68% + 0.60% + 7.00% = 9.28%',
    flawedAnswer: '9.28%',
    questionPrompt:
      'Target structure: 40% Debt, 10% Preferred, 50% Common Equity; T = 40%. Existing bonds pay a 7% coupon but yield 10% YTM today (new par debt costs 10%); preferred pays $8 on $80 price (10%); common equity costs r_s = 14%. Compute true WACC (%).',
    expectedAnswer: 10.4,
    unit: '%',
    tolerance: 0.05,
    decimals: 2,
    fixFormulaLatex: '\\text{WACC} = w_d r_{d,\\text{YTM}}(1 - T) + w_p r_p + w_c r_s',
    fixedSteps: [
      'Use MARGINAL bond YTM (10%) with tax shield: r_d(1-T) = 10%(1 - 0.40) = 6.00%.',
      'Leave preferred untaxed (r_p = 10.00%): WACC = 0.40(6.00%) + 0.10(10.00%) + 0.50(14.00%) = 2.40 + 1.00 + 7.00 = 10.40%.',
    ],
    hint: 'Two fixes: drop 7% coupon for 10% YTM, and REMOVE (1 - 0.40) from preferred stock!',
    explanation:
      '15e WACC uses current marginal YTM for new debt (tax-deductible) and never applies (1 - T) to preferred dividends.',
  },
  {
    id: 'trap-12',
    number: 12,
    title: 'Dividing Flotation Cost Into Constant Growth g Instead of Stock Price P_0',
    topic: 'Cost of Capital',
    chapterRef: '15e Ch 10 · Eq. 10.8 (Evanec / Jarett)',
    symptom:
      'Applying flotation factor (1 - F) = 0.90 under the ENTIRE DCF expression (D_1 / P_0 + g) instead of ONLY under D_1.',
    flawedWork:
      'r_e = (3.00 / 40.00 + 0.05) / 0.90 = 0.125 / 0.90 = 13.89%',
    flawedAnswer: '13.89%',
    questionPrompt:
      'A firm expects D_1 = $3.00, sells today at P_0 = $40.00, grows constantly at g = 5%, and pays F = 10% flotation cost on newly issued common stock. Compute true cost of external equity r_e (%).',
    expectedAnswer: 13.33,
    unit: '%',
    tolerance: 0.05,
    decimals: 2,
    fixFormulaLatex: 'r_e = \\frac{D_1}{P_0(1 - F)} + g',
    fixedSteps: [
      'Reduce issuing proceeds by flotation F = 10%: P_net = $40.00(1 - 0.10) = $36.00.',
      'Divide ONLY D_1 by P_net, then add unadjusted g: r_e = $3.00 / $36.00 + 5.00% = 8.333% + 5.00% = 13.33%.',
    ],
    hint: 'Underwriters take 10% out of $40.00 ($36.00 net), leaving growth g = 5% outside the fraction!',
    explanation:
      'In 15e Eq. 10.8, flotation alters ONLY net proceeds received per share P_0(1 - F), never the firm’s long-run dividend growth rate g.',
  },
  {
    id: 'trap-13',
    number: 13,
    title: 'Subtracting Notes Payable Inside NOWC (Distorting FCF at T = 40%)',
    topic: 'Tax, FCF & Ratios',
    chapterRef: '15e Ch 3 · Eq. 3.1 & 3.3 (ST-2 Rattner Pattern)',
    symptom:
      'Treating Short-Term Notes Payable ($30k) as an operating current liability when finding ΔNOWC and Free Cash Flow.',
    flawedWork:
      'NOWC_new = 200k - (40k + 20k + 30k) = $110k → ΔNOWC = -$10k → FCF = 100k(0.6) - (-10k) - 10k = $60k',
    flawedAnswer: '$60,000',
    questionPrompt:
      'Operating Current Assets = $200,000 (all operating), Accounts Payable = $40,000, Accruals = $20,000, Notes Payable = $30,000. Prior-year NOWC was $120,000. Given EBIT = $100,000, T = 40%, and ΔNFA = $10,000, find true Free Cash Flow ($).',
    expectedAnswer: 30000,
    unit: '$',
    tolerance: 10,
    decimals: 0,
    fixFormulaLatex: '\\text{NOWC} = \\text{Op CA} - (\\text{AP} + \\text{Accruals}), \\qquad \\text{FCF} = \\text{EBIT}(1 - T) - \\Delta\\text{NOWC} - \\Delta\\text{NFA}',
    fixedSteps: [
      'Exclude $30,000 Notes Payable: NOWC_new = $200,000 - ($40,000 + $20,000) = $140,000 → ΔNOWC = +$20,000.',
      'FCF = $100,000(1 - 0.40) - $20,000 - $10,000 = $60,000 - $30,000 = $30,000.',
    ],
    hint: 'Cross out $30k Notes Payable before computing NOWC_new ($140k vs $120k last year → +$20k working capital drain)!',
    explanation:
      'Notes Payable is interest-bearing financing debt. Putting it inside NOWC hides real working capital absorption and double-counts cash flow.',
  },
  {
    id: 'trap-14',
    number: 14,
    title: 'Picking Higher IRR Instead of Higher NPV Below Crossover Rate',
    topic: 'Capital Budgeting',
    chapterRef: '15e Ch 11 · Table 11.1 (Projects S & L)',
    symptom:
      'Choosing mutually exclusive Project S (IRR 14.49%) instead of Project L (IRR 13.55%) when WACC = 10% (< 11.98% crossover).',
    flawedWork:
      'Student picks S because 14.49% > 13.55%, getting NPV_S = $78.82 instead of Project L.',
    flawedAnswer: '$78.82',
    questionPrompt:
      'Mutually exclusive Table 11.1 Project S = [-$1,000, $500, $400, $300, $100] (IRR = 14.49%) and Project L = [-$1,000, $100, $300, $400, $675] (IRR = 13.55%) have WACC = 10% (< 11.98% crossover). Compute the TRUE winning project’s NPV ($).',
    expectedAnswer: 100.4,
    unit: '$',
    tolerance: 0.2,
    decimals: 2,
    fixFormulaLatex: '\\text{NPV}_L = -1,000 + \\frac{100}{1.1} + \\frac{300}{1.1^2} + \\frac{400}{1.1^3} + \\frac{675}{1.1^4}',
    fixedSteps: [
      'Since WACC = 10% < 11.98% crossover rate, NPV and IRR conflict: NPV ALWAYS dictates mutually exclusive choice!',
      'NPV_L = -1,000 + 90.91 + 247.93 + 300.53 + 461.03 = $100.40 (beating S’s $78.82).',
    ],
    hint: 'Compute NPV of Project L at 10% WACC!',
    explanation:
      'NPV assumes intermediate inflows reinvest at WACC (10%) and measures exact dollar shareholder wealth created.',
  },
  {
    id: 'trap-15',
    number: 15,
    title: 'Leaving Future Outflows Inside Terminal Value When Calculating MIRR',
    topic: 'Capital Budgeting',
    chapterRef: '15e Ch 11 · Sec. 11-6 & Prob. 11-17 Pattern',
    symptom:
      'Subtracting the Year-3 cleanup outflow (-$100) from Terminal Value instead of discounting it to Year 0 PV of Costs.',
    flawedWork:
      'TV = 600(1.1)^2 + 700(1.1) - 100 = $1,396 → (1,396 / 1,000)^(1/3) - 1 = 11.76%',
    flawedAnswer: '11.76%',
    questionPrompt:
      'A 3-year project has cash flows [-$1,000, +$600, +$700, -$100] and WACC = 10%. Fix the MIRR calculation by discounting ALL negative outflows to t = 0: enter true MIRR (%).',
    expectedAnswer: 11.64,
    unit: '%',
    tolerance: 0.05,
    decimals: 2,
    fixFormulaLatex: '\\text{MIRR} = \\left(\\frac{\\sum CIF_t(1 + \\text{WACC})^{N-t}}{\\sum |COF_t| / (1 + \\text{WACC})^t}\\right)^{1/N} - 1',
    fixedSteps: [
      'PV of ALL outflows at 10%: PV_Costs = $1,000 + $100 / 1.10^3 = $1,000 + $75.13 = $1,075.13.',
      'Terminal Value of positive inflows at t = 3: TV = $600(1.10)^2 + $700(1.10)^1 = $726.00 + $770.00 = $1,496.00.',
      'MIRR = (1,496.00 / 1,075.13)^(1/3) - 1 = 11.64%.',
    ],
    hint: 'Move -$100 out of TV and discount it 3 years into PV_Costs ($1,075.13), keeping TV = $1,496.00!',
    explanation:
      'By 15e Ch 11 definition, ALL cash outflows discount to Year 0 at WACC and ALL inflows compound to Year N at WACC.',
  },
];
