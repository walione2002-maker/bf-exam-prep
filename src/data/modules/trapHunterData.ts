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
  {
    id: 'trap-16',
    number: 16,
    title: 'Leaving Lawsuit Pain/Legal Lump Sums at t = 0 Instead of Payout Date',
    topic: 'Time Value of Money',
    chapterRef: '15e Ch 5 · Problem 5-38 (Lawsuit Settlement)',
    symptom:
      'Bringing all 5 annual wage awards to Dec 31, 2017 while leaving $360,000 pain/legal uncompounded before the actual Dec 31, 2018 payment date.',
    flawedWork:
      'PV_2017 = (2016–2020 wages w/ 3% raises at 8%) + $300,000 + $60,000 = $537,214.22 (paid unchanged Dec 31, 2018)',
    flawedAnswer: '$537,214.22',
    questionPrompt:
      'On Dec 31, 2017 (t = 0), a jury awards lost wages starting at Dec 31, 2016 ($36,000 rising 3%/yr across 5 total years: 2016–2020) plus $300,000 pain/suffering and $60,000 legal fees based on Dec 31, 2017. All amounts adjust at 8% compound interest to the Dec 31, 2018 settlement date. Find the true check ($).',
    expectedAnswer: 580191.36,
    unit: '$',
    tolerance: 2.0,
    decimals: 2,
    fixFormulaLatex: '\\text{Award}_{2018} = \\left(\\sum_{k=0}^{4} \\frac{36{,}000(1.03)^k}{1.08^{k-1}} + 360{,}000\\right)(1.08)',
    fixedSteps: [
      'Value 5 wage years (2016–2020 @ 3% raises) as of Dec 31, 2018 at 8%: $41,990.40 + $40,046.40 + $38,192.40 + $36,424.23 + $34,737.93 = $191,391.36.',
      'Compound Dec 31, 2017 pain/legal award 1 year forward to Dec 31, 2018: $360,000 × 1.08 = $388,800.00.',
      'Total settlement check at Dec 31, 2018 = $191,391.36 + $388,800.00 = $580,191.36.',
    ],
    hint: 'Every component—both the 5-year growing wages AND the $360,000 pain/legal sum—must be moved to Dec 31, 2018 at 8%!',
    explanation:
      'Per 15e Problem 5-38, moving all past, present, and future streams to the common Dec 31, 2018 settlement date compounds t = 0 values by (1.08)^1.',
  },
  {
    id: 'trap-17',
    number: 17,
    title: 'Omitting Existing Savings Growth in 6-Deposit College Plan',
    topic: 'Time Value of Money',
    chapterRef: '15e Ch 5 · Problem 5-40 (College Funding)',
    symptom:
      'Dividing full Year-5 tuition PV ($61,631.26) by the 6-deposit factor without subtracting the compounded $10,000 starting account balance.',
    flawedWork:
      'PMT = $61,631.26 / [(1.09^6 - 1) / 0.09] = $61,631.26 / 7.523335 = $8,192.00',
    flawedAnswer: '$8,192.00',
    questionPrompt:
      'College costs ($12,000 today) inflate 6%/yr across 4 start-of-year bills paid at t = 5, 6, 7, 8 (PV at Year 5 at 9% = $61,631.26). The account earns 9%/yr and starts with $10,000 today (t = 0). A father makes 6 equal deposits at t = 0, 1, 2, 3, 4, 5. Subtract compounded initial savings to find each required deposit ($).',
    expectedAnswer: 6146.88,
    unit: '$',
    tolerance: 1.5,
    decimals: 2,
    fixFormulaLatex: 'PMT = \\frac{PV_5(\\text{Tuition}) - 10{,}000(1.09)^5}{(1.09^6 - 1) / 0.09}',
    fixedSteps: [
      'Compound initial $10,000 over 5 years to enrollment day (t = 5): $10,000 × 1.09^5 = $15,386.24.',
      'Net funding shortfall at t = 5 = $61,631.26 - $15,386.24 = $46,245.02.',
      'Divide by FVIFA(9%, 6) = 7.523335 (since 6 deposits at t = 0..5 land right at t = 5 as an ordinary 6-payment FV!): PMT = $46,245.02 / 7.523335 = $6,146.88.',
    ],
    hint: 'Initial $10,000 grows to $15,386.24 by t = 5, leaving $46,245.02 to fund with 6 deposits!',
    explanation:
      'Deposits at t = 0, 1, 2, 3, 4, 5 end right ON enrollment day t = 5, matching ordinary FVIFA(9%, 6) after netting out $10,000(1.09)^5.',
  },
  {
    id: 'trap-18',
    number: 18,
    title: 'Plugging Real Risk-Free Rate r* into CAPM Without Inflation Premium',
    topic: 'Risk & Return',
    chapterRef: '15e Ch 8 · Problem 8-11 & Eq. 8.6',
    symptom:
      'Inserting real risk-free rate r* = 1.0% directly into SML instead of building nominal r_RF = r* + IP = 4.6% (or using historical average return 8.5%).',
    flawedWork:
      'r_i = r* + b × RP_M = 1.0% + 1.5(6.0%) = 10.00%',
    flawedAnswer: '10.00%',
    questionPrompt:
      'Mudd Enterprises has beta = 1.5, real risk-free rate r* = 1.0%, expected inflation IP = 3.6%, Market Risk Premium RP_M = 6.0%, and 5-year historical return of 8.5%. Fix the omitted inflation premium to find CAPM required return (%).',
    expectedAnswer: 13.6,
    unit: '%',
    tolerance: 0.05,
    decimals: 2,
    fixFormulaLatex: 'r_{\\text{RF}} = r^* + \\text{IP}, \\qquad r_i = r_{\\text{RF}} + b_i(\\text{RP}_M)',
    fixedSteps: [
      'Construct nominal risk-free rate under 15e Eq. 8.6: r_RF = r* + IP = 1.0% + 3.6% = 4.60%.',
      'Apply CAPM SML (ignoring backward-looking 8.5% historical average): r_i = 4.60% + 1.5(6.0%) = 4.60% + 9.00% = 13.60%.',
    ],
    hint: 'CAPM requires the NOMINAL risk-free rate (r* + IP = 4.6%), never r* alone!',
    explanation:
      'Per 15e Ch 8, nominal Treasury T-bill return r_RF embeds both real r* and expected inflation IP; past realized averages do not enter SML.',
  },
  {
    id: 'trap-19',
    number: 19,
    title: 'Applying Future 4% Growth at Year 0 Across Flat Zero-Growth Years',
    topic: 'Stocks & Valuation',
    chapterRef: '15e Ch 9 · Problem 9-23(h)',
    symptom:
      'Applying g = 4% immediately in D_1 = $2.08 / (0.09 - 0.04) even though Years 1, 2, and 3 pay flat $2.00 dividends (0% growth).',
    flawedWork:
      'P_0 = $2.00(1.04) / (0.09 - 0.04) = $41.60 (skipped 3 zero-growth years!)',
    flawedAnswer: '$41.60',
    questionPrompt:
      'Bon Temps pays D_0 = $2.00 today, has required return r_s = 9%, expects ZERO dividend growth (g = 0%) during Years 1, 2, and 3 ($2.00 each), and then 4% constant growth starting in Year 4. Find true share price P_0 ($).',
    expectedAnswer: 37.19,
    unit: '$',
    tolerance: 0.05,
    decimals: 2,
    fixFormulaLatex: 'P_3 = \\frac{D_3(1 + g)}{r_s - g}, \\qquad P_0 = \\frac{D_1}{1.09} + \\frac{D_2}{1.09^2} + \\frac{D_3 + P_3}{1.09^3}',
    fixedSteps: [
      'Hold dividends flat in Years 1–3: D_1 = D_2 = D_3 = $2.00.',
      'Begin 4% constant growth at Year 4: D_4 = $2.00(1.04) = $2.08 → P_3 = $2.08 / (0.09 - 0.04) = $41.60.',
      'Discount all cash flows back to t = 0: P_0 = 2.00/1.09 + 2.00/1.09^2 + ($2.00 + $41.60)/1.09^3 = 1.8349 + 1.6834 + 33.6672 = $37.19.',
    ],
    hint: 'Find P_3 = $2.08 / (0.09 - 0.04) = $41.60 at Year 3, then discount $2, $2, and ($2 + $41.60)!',
    explanation:
      'Nonconstant horizon pricing always anchors P_N one year before constant growth begins (here N = 3 because 4% growth starts in Year 4).',
  },
  {
    id: 'trap-20',
    number: 20,
    title: 'Forgetting D_1 = D_0(1 + g) Shrinkage on Negative-Growth Stock',
    topic: 'Stocks & Valuation',
    chapterRef: '15e Ch 9 · Problem 9-10 (Maxwell Mining)',
    symptom:
      'Correctly setting denominator (r_s - g) = 0.10 - (-0.06) = 0.16, but leaving numerator as unadjusted D_0 = $3.00 instead of $2.82.',
    flawedWork:
      'P_0 = $3.00 / [0.10 - (-0.06)] = $3.00 / 0.16 = $18.75',
    flawedAnswer: '$18.75',
    questionPrompt:
      'Maxwell Mining’s ore reserves are depleting so earnings and dividends decline constantly at g = -6% per year. If D_0 = $3.00 and required return r_s = 10%, adjust D_1 properly to find true stock value P_0 ($).',
    expectedAnswer: 17.63,
    unit: '$',
    tolerance: 0.05,
    decimals: 2,
    fixFormulaLatex: '\\hat{P}_0 = \\frac{D_0(1 + g)}{r_s - g} = \\frac{D_0(1 - 0.06)}{0.10 - (-0.06)}',
    fixedSteps: [
      'Compute expected Year-1 shrinking dividend: D_1 = D_0(1 + g) = $3.00(1 - 0.06) = $2.82.',
      'Subtract negative growth in denominator: r_s - g = 0.10 - (-0.06) = 0.16.',
      'Intrinsic price: P_0 = $2.82 / 0.16 = $17.63.',
    ],
    hint: 'Both numerator AND denominator use g = -0.06: D_1 = $3.00(0.94) = $2.82, divided by 0.16!',
    explanation:
      'Gordon Growth still holds when g < 0 as long as g applies consistently to D_1 = D_0(1 + g) and (r_s - g) > 0.',
  },
  {
    id: 'trap-21',
    number: 21,
    title: 'Including Accounts Payable & Accruals in Market-Value WACC Weights',
    topic: 'Cost of Capital',
    chapterRef: '15e Ch 10 · Problem 10-21 (Skye Computer)',
    symptom:
      'Adding $900k of non-interest-bearing Accounts Payable & Accruals into Total Debt ($2,100k instead of $1,200k), diluting equity weight.',
    flawedWork:
      'Included $900k AP → Debt = $2,100k, Total = $5,150k → WACC = (2100/5150)(6.5%) + (300/5150)(11%) + (2750/5150)(13.58%) = 10.54%',
    flawedAnswer: '10.54%',
    questionPrompt:
      'Skye Computer reports $900k AP & Accruals, $100k Short-Term Debt, $1,100k Long-Term Debt (after-tax cost = 6.50%), 10,000 Preferred shares trading @ $30 (r_p = 11.00%), and 50,000 Common shares trading @ $55 (CAPM retained equity r_s = 13.58%). Exclude AP & Accruals to find true Market-Value WACC (%).',
    expectedAnswer: 11.4,
    unit: '%',
    tolerance: 0.05,
    decimals: 2,
    fixFormulaLatex: 'V_{\\text{cap}} = D_{\\text{ST+LT}} + V_p + V_c \\quad (\\text{Exclude AP \\& Accruals})',
    fixedSteps: [
      'Sum ONLY investor-supplied market capital: Debt = $100k + $1,100k = $1,200k; Preferred = 10k × $30 = $300k; Common = 50k × $55 = $2,750k → Total = $4,250k.',
      'Compute weights: w_d = 1,200/4,250 = 28.235%, w_p = 300/4,250 = 7.059%, w_c = 2,750/4,250 = 64.706%.',
      'WACC = 0.28235(6.50%) + 0.07059(11.00%) + 0.64706(13.58%) = 1.835% + 0.776% + 8.787% = 11.40%.',
    ],
    hint: 'Drop $900k AP & Accruals completely so Total Market Capital = $1,200k + $300k + $2,750k = $4,250k!',
    explanation:
      'Accounts payable and accruals are spontaneous operating working-capital liabilities, never investor-supplied WACC capital.',
  },
  {
    id: 'trap-22',
    number: 22,
    title: 'Misreading WACC Breakpoints by Checking Total Budget Instead of Component Share',
    topic: 'Cost of Capital',
    chapterRef: '15e Ch 10 · Problem 10-10 (Olsen Outfitters)',
    symptom:
      'Comparing total $8.2M budget directly against $4M debt + $4M RE limits rather than testing each target capital slice separately.',
    flawedWork:
      'Since $8.2M > $4M + $4M = $8.0M, student jumps BOTH components: 0.45(13%)(0.6) + 0.55(12.5%) = 10.39%',
    flawedAnswer: '10.39%',
    questionPrompt:
      'Olsen Outfitters targets 45% Debt / 55% Common Equity (T = 40%) for an $8.2M expansion. Retained earnings cap at $4.0M (r_s = 11%, new equity r_e = 12.5%); cheap 9% debt caps at $4.0M (extra debt costs 13%). Test each component’s dollar share of $8.2M to compute true marginal WACC (%).',
    expectedAnswer: 9.31,
    unit: '%',
    tolerance: 0.05,
    decimals: 2,
    fixFormulaLatex: '\\text{Need}_{\\text{Eq}} = 0.55(8.2) = \\$4.51\\text{M} > \\$4\\text{M}, \\quad \\text{Need}_{\\text{Debt}} = 0.45(8.2) = \\$3.69\\text{M} \\le \\$4\\text{M}',
    fixedSteps: [
      'Equity needed = 55% × $8.2M = $4.51M (> $4.0M RE breakpoint = $4.0M/0.55 = $7.27M) → marginal equity requires new stock at r_e = 12.50%.',
      'Debt needed = 45% × $8.2M = $3.69M (≤ $4.0M debt breakpoint = $4.0M/0.45 = $8.89M) → marginal debt stays at r_d(1-T) = 9%(1 - 0.40) = 5.40%.',
      'True Marginal WACC = 0.45(5.40%) + 0.55(12.50%) = 2.430% + 6.875% = 9.31%.',
    ],
    hint: 'Compare $3.69M debt against $4.0M cap (stays 9%!) and $4.51M equity against $4.0M RE (uses 12.5%!)!',
    explanation:
      'A marginal capital component breakpoint equals Available Component Capital / Target Component Weight, so debt and equity break at different total budgets.',
  },
  {
    id: 'trap-23',
    number: 23,
    title: 'Skipping Month-9 Compounding When Equating a Deferred Lease Payment',
    topic: 'Capital Budgeting',
    chapterRef: '15e Ch 11 · Problem 11-18(b) (Mall Lease)',
    symptom:
      'Dividing Month-0 old lease PV ($89,910.08) directly by PVIFA(1%, 51) instead of compounding it 9 months forward to match the Month 10–60 annuity start date.',
    flawedWork:
      'PMT_indiff = $89,910.08 / PVIFA(1%, 51) = $89,910.08 / 39.79814 = $2,259.15',
    flawedAnswer: '$2,259.15',
    questionPrompt:
      'A store’s remaining 60-month lease costs $2,000/mo at 1% monthly WACC (Month-0 PV = $89,910.08). A new lease waives rent for Months 1–9 and charges equal payments for Months 10–60 (51 payments). Align timelines at Month 9 to find the true indifference monthly rent ($).',
    expectedAnswer: 2470.8,
    unit: '$',
    tolerance: 0.5,
    decimals: 2,
    fixFormulaLatex: 'PMT = \\frac{PV_0 \\times (1.01)^9}{\\text{PVIFA}(1\\%, 51)}',
    fixedSteps: [
      'A 51-payment ordinary annuity covering Months 10–60 anchors its PV one month earlier at Month 9.',
      'Compound old lease’s Month-0 PV forward 9 months: FV_9 = $89,910.08 × (1.01)^9 = $98,333.33.',
      'Divide by 51-month PVIFA(1%, 51) = 39.798136: Indifference Rent = $98,333.33 / 39.798136 = $2,470.80/mo.',
    ],
    hint: 'Multiply $89,910.08 by (1.01)^9 = $98,333.33 FIRST so both lease PVs sit at Month 9!',
    explanation:
      'Under 15e Problem 11-18(b), deferred annuities (Months 10–60) value to t = 9, requiring Month-0 benchmark costs to compound 9 months forward.',
  },
  {
    id: 'trap-24',
    number: 24,
    title: 'Repeating Plane A at Historical $95M Cost Instead of $105M Replacement Cost',
    topic: 'Capital Budgeting',
    chapterRef: '15e Ch 12 · Problem 12-15 (Rini Airlines)',
    symptom:
      'Comparing unequal-life Plane A (5 yrs) either without repeating to 10 yrs OR repeating Year-5 replacement at Year-0 cost ($95M) instead of inflated $105M.',
    flawedWork:
      'NPV_A(10yr, wrong $95M) = $41.14M + $41.14M / 1.09^5 = $67.87M',
    flawedAnswer: '$67.87M',
    questionPrompt:
      'Plane A costs $95M today, lasts 5 years, and delivers $35M/yr after-tax inflows at 9% WACC. Replacing Plane A at Year 5 will cost $105M (due to aircraft inflation) while still delivering $35M/yr for Years 6–10. Compute Plane A’s true 10-year common-life Replacement Chain NPV ($M).',
    expectedAnswer: 61.38,
    unit: '$M',
    tolerance: 0.15,
    decimals: 2,
    fixFormulaLatex: '\\text{NPV}_{A,10} = -95 + \\sum_{t=1}^{10} \\frac{35}{1.09^t} - \\frac{105}{1.09^5}',
    fixedSteps: [
      'Cycle-1 5-yr NPV (Year 0): -95 + 35 × PVIFA(9%, 5) = -95 + 35(3.889651) = $41.14M.',
      'Cycle-2 5-yr NPV discounted at Year 5 uses $105M replacement cost: NPV_cycle2(at t=5) = -105 + 136.1378 = $31.14M.',
      '10-year Replacement Chain NPV = $41.14M + $31.14M / 1.09^5 = $41.14M + $20.24M = $61.38M (still beats Plane B’s $48.44M).',
    ],
    hint: 'You cannot shortcut with NPV_1 + NPV_1/1.09^5 when replacement costs $105M instead of $95M — use $31.14M for Cycle 2!',
    explanation:
      'Per 15e Problem 12-15, EAA and symmetric replication shortcuts fail when future replacement capital expenditure rises with inflation ($95M → $105M).',
  },
  {
    id: 'trap-25',
    number: 25,
    title: 'Omitting Tax-Loss Shield When Selling Old Machine Below Book Value',
    topic: 'Tax, FCF & Ratios',
    chapterRef: '15e Ch 12 · Problem 12-21 (Bigbee Bottling)',
    symptom:
      'Subtracting only old machine cash salvage ($265,000) from new purchase outlay ($1,175,000) while ignoring 35% tax refund on the $335,000 book loss.',
    flawedWork:
      'CF_0 = -$1,175,000 + $265,000 = -$910,000 (forgot tax savings on $600,000 BV vs $265,000 sale)',
    flawedAnswer: '-$910,000',
    questionPrompt:
      'Bigbee Bottling buys a new machine for $1,175,000 and sells its old machine today for $265,000 when its remaining Book Value is $600,000 (T = 35%). Include the tax loss shield on disposal to find the true Year-0 Net Cash Flow ($ — enter negative number).',
    expectedAnswer: -792750,
    unit: '$',
    tolerance: 50,
    decimals: 0,
    fixFormulaLatex: 'CF_0 = -\\text{Cost}_{\\text{new}} + SV_{\\text{old}} + T(BV_{\\text{old}} - SV_{\\text{old}})',
    fixedSteps: [
      'Sale of old asset realizes a taxable capital/operating loss = $265,000 - $600,000 = -$335,000.',
      'Tax shield (cash tax savings at T = 35%) = 0.35 × $335,000 = +$117,250.',
      'Year-0 Net Initial Cash Flow = -$1,175,000 + $265,000 + $117,250 = -$792,750.',
    ],
    hint: 'Selling below Book Value creates a TAX REFUND (+$117,250) that lowers your Year-0 cash outlay!',
    explanation:
      'Under 15e Ch 12 replacement analysis, disposing of an old machine below BV reduces corporate taxes by T(BV - SV), increasing Year-0 after-tax salvage proceeds.',
  },
];
