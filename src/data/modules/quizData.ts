import type { QuizQuestion } from '../../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // ---------- TVM (15e Ch 5) ----------
  {
    id: 'q1',
    topic: 'TVM',
    difficulty: 'Core',
    question:
      'If two bank CDs quote identical nominal APR = 8.0%, Bank A compounds quarterly while Bank B compounds monthly (15e Ch 5 ST-3). Which bank gives investors a higher Effective Annual Rate (EFF%)?',
    formulaLatex: '\\text{EFF\\%} = \\left(1 + \\frac{I_{\\text{Nom}}}{M}\\right)^M - 1',
    options: [
      'Bank B (monthly compounding: 8.30% vs. Bank A’s 8.24%)',
      'Bank A (quarterly compounding gives higher EFF% than monthly)',
      'Both yield the exact same EFF% of 8.00%',
      'Cannot compare without knowing principal amount',
    ],
    correctIndex: 0,
    explanation:
      'More frequent compounding within the year earns interest on interest sooner: monthly (8.30%) beats quarterly (8.24%) for the same 8.0% nominal APR.',
  },
  {
    id: 'q2',
    topic: 'TVM',
    difficulty: 'Exam Trap',
    question:
      'You must use manual algebra (NO financial calculator) to value an annuity paying $2,000 AT THE BEGINNING of each year for 5 years at r = 7% (15e Sec. 5-5). How do you adjust the ordinary PV factor?',
    formulaLatex: 'PVA_{\\text{due}} = PMT \\left[\\frac{1 - (1+r)^{-N}}{r}\\right](1 + r)',
    options: [
      'Multiply the ordinary PV factor by (1 + 0.07)',
      'Divide the ordinary PV factor by (1 + 0.07)',
      'Subtract 1 from N before computing PVIFA',
      'Use r = 7% / 12 in the ordinary factor',
    ],
    correctIndex: 0,
    explanation:
      'Each annuity-due payment occurs 1 period sooner than an ordinary annuity, so its PV and FV are both higher by exact factor (1 + r) = 1.07.',
  },
  {
    id: 'q3',
    topic: 'TVM',
    difficulty: 'Calculation',
    question:
      'Using 15e Eq. 5.6, what is the Present Value of a perpetual preferred dividend paying $45 every year forever if required return is 9%?',
    formulaLatex: 'PV = \\frac{PMT}{r}',
    options: ['$500.00', '$405.00', '$495.00', '$4,050.00'],
    correctIndex: 0,
    explanation:
      'A perpetuity has PV = PMT / r = $45 / 0.09 = $500.00.',
  },
  {
    id: 'q4',
    topic: 'TVM',
    difficulty: 'Exam Trap',
    question:
      'In a 15-year fixed-payment monthly home mortgage amortization schedule (15e Sec. 5-9), how do the monthly interest and principal portions behave over time?',
    options: [
      'Interest dollar amount falls each month while principal repayment rises each month',
      'Interest and principal stay identical 50/50 every month',
      'Interest dollar amount rises each month as principal shrinks',
      'Principal repayment is zero until the final maturity month',
    ],
    correctIndex: 0,
    explanation:
      'Each month’s payment stays level while unpaid balance shrinks, so Interest = r × Balance drops and Principal = PMT - Interest climbs.',
  },
  {
    id: 'q5',
    topic: 'TVM',
    difficulty: 'Calculation',
    question:
      'Using manual logarithms (15e Ch 5 Prob. 5-4), roughly how many years does it take to double an investment at 4% compounded annually?',
    formulaLatex: 'N = \\frac{\\ln(2)}{\\ln(1.04)}',
    options: ['17.67 years', '25.00 years', '12.50 years', '8.00 years'],
    correctIndex: 0,
    explanation:
      'N = ln(2) / ln(1.04) = 0.69315 / 0.03922 = 17.67 years (note Rule of 72 estimates 72/4 = 18.0 years!).',
  },
  {
    id: 'q6',
    topic: 'TVM',
    difficulty: 'Exam Trap',
    question:
      'A college savings plan pays $12,000 per year for 4 years starting AT AGE 18 (Years 18, 19, 20, 21) via annual tuition bills at the start of college. If you compute ordinary PVIFA(r, 4) for those 4 bills, at what exact timeline point does that lump sum sit (15e Prob. 5-40)?',
    options: [
      'One period before the first withdrawal: at t = 17 (if discounted from t = 18..21)',
      'Directly at Today (t = 0)',
      'At the final withdrawal t = 21',
      'At t = 18 simultaneously with the first ordinary annuity flow',
    ],
    correctIndex: 0,
    explanation:
      'An ordinary annuity formula always places PV one period BEFORE its first payment (just as annuity-due PV sits AT the first payment date!).',
  },
  {
    id: 'q7',
    topic: 'TVM',
    difficulty: 'Core',
    question:
      'When solving a monthly car loan (15e Prob. 5-8: 60 monthly payments, 8% APR compounded monthly), what interest rate MUST be inserted into the annuity formula?',
    options: [
      'Periodic monthly rate r_per = 8% / 12 = 0.6667% per month with N = 60',
      'Effective annual rate EFF% = 8.30% with N = 60',
      'Nominal 8.00% annual rate with N = 60',
      'Annual 8% rate with N = 5',
    ],
    correctIndex: 0,
    explanation:
      'Compounding frequency M MUST match payment frequency! Monthly payments require monthly periodic rate I_Nom/12 and N = Years × 12.',
  },

  // ---------- RISK & RETURN (15e Ch 8) ----------
  {
    id: 'q8',
    topic: 'Risk & Return',
    difficulty: 'Core',
    question:
      '15e Chapter 8 (Prob. 8-6) teaches that when comparing two stand-alone investments with DIFFERENT expected returns (say Martin Products vs. U.S. Water), which metric measures stand-alone risk per unit of expected return?',
    formulaLatex: '\\text{CV} = \\frac{\\sigma}{\\hat{r}}',
    options: [
      'Coefficient of Variation (CV = σ / r̂)',
      'Historical sample Beta (b_i)',
      'R-squared (R^2)',
      'Sharpe Ratio without subtracting r_RF',
    ],
    correctIndex: 0,
    explanation:
      'CV = Stand-Alone SD / Expected Return standardizes stand-alone risk per dollar/percent of expected return; Sharpe Ratio compares excess return (r - r_RF) per unit of SD.',
  },
  {
    id: 'q9',
    topic: 'Risk & Return',
    difficulty: 'Exam Trap',
    question:
      'You are given 5 years of HISTORICAL realized returns on Stock A [-24.25%, 18.50%, 38.67%, 14.33%, 39.13%] (15e Ch 8 ST-2). What denominator do you divide by to compute 15e Estimated Standard Deviation (Est. σ)?',
    formulaLatex: '\\text{Est. }\\sigma = \\sqrt{\\frac{\\sum (\\bar{r}_t - \\bar{r}_{\\text{Avg}})^2}{N - 1}}',
    options: [
      'N - 1 = 4 (degrees-of-freedom sample correction, Eq. 8.2b)',
      'N = 5 (number of years)',
      'State probabilities P_i',
      'N + 1 = 6',
    ],
    correctIndex: 0,
    explanation:
      'Historical sample variance in 15e Eq. 8.2b always divides by N - 1 to avoid understating population volatility from historical data.',
  },
  {
    id: 'q10',
    topic: 'Risk & Return',
    difficulty: 'Core',
    question:
      'If an investor builds an equally weighted portfolio of ~40+ randomly chosen NYSE stocks (15e Sec. 8-3 & Fig. 8.4), what happens to total portfolio σ_p?',
    options: [
      'Company-specific (diversifiable) risk disappears, leaving ~20% undiversifiable market risk—never 0%',
      'Portfolio σ_p drops smoothly all the way down to 0%',
      'Both stand-alone risk and market risk are completely eliminated',
      'Portfolio beta automatically equals zero',
    ],
    correctIndex: 0,
    explanation:
      'Because almost all stocks correlate positively (ρ ≈ +0.3 to +0.6) with macro cycles, diversification eliminates ONLY firm-specific risk, flooring σ_p near ~20%.',
  },
  {
    id: 'q11',
    topic: 'Risk & Return',
    difficulty: 'Exam Trap',
    question:
      'Stock A has σ = 35% and b = -0.5; Stock B has σ = 10% and b = +1.0 (15e Q 8-5). Which stock is RISKIER to a well-diversified investor?',
    options: [
      'Stock B (b = 1.0), because Beta measures relevant market risk and Stock A’s negative beta actually reduces portfolio volatility',
      'Stock A (σ = 35%), because standard deviation is higher',
      'Both carry identical market risk in a 50-stock portfolio',
      'Neither stock has any relevant risk',
    ],
    correctIndex: 0,
    explanation:
      'Diversified investors diversify away Stock A’s stand-alone σ = 35%; Stock A even hedges recessions because its beta is -0.5!',
  },
  {
    id: 'q12',
    topic: 'Risk & Return',
    difficulty: 'Calculation',
    question:
      'A $20M portfolio has Beta = 1.70 (15e Prob. 8-17). You receive an extra $5M (new total $25M) and want the NEW portfolio beta to equal 1.50. What average Beta must the new $5M stocks have?',
    formulaLatex: 'b_p = \\left(\\frac{20}{25}\\right)(1.70) + \\left(\\frac{5}{25}\\right)b_{\\text{new}} = 1.50',
    options: ['0.70', '1.30', '1.50', '0.50'],
    correctIndex: 0,
    explanation:
      '0.80(1.70) + 0.20(b_new) = 1.50 → 1.36 + 0.20 b_new = 1.50 → 0.20 b_new = 0.14 → b_new = 0.70!',
  },
  {
    id: 'q13',
    topic: 'Risk & Return',
    difficulty: 'Core',
    question:
      'In 15e Chapter 8 Sec. 8-4, what shifts the ENTIRE Security Market Line (SML) upward in a parallel shift, vs. rotating its slope steeper?',
    options: [
      'Higher expected inflation raises r_RF (parallel shift up); higher investor risk aversion raises RP_M (steeper slope)',
      'Higher expected inflation steepens SML slope while lowering r_RF',
      'Raising stock beta shifts the SML parallel upward',
      'Higher risk aversion leaves r_RF unchanged and flattens SML slope',
    ],
    correctIndex: 0,
    explanation:
      'Inflation lifts the intercept r_RF uniformly across all betas; greater investor risk aversion widens RP_M = (r_M - r_RF), pivoting the line steeper around r_RF.',
  },
  {
    id: 'q14',
    topic: 'Risk & Return',
    difficulty: 'Core',
    question:
      'According to 15e Section 8-5 (Fama-French Three-Factor Model), which two firm factors supplement the market factor (r_M - r_RF)?',
    options: [
      'Firm Size (SMB: Small-Minus-Big) and Book-to-Market ratio (HML: High-Minus-Low)',
      'Firm Liquidity (Quick Ratio) and Payout Ratio',
      'EBITDA Margin and Inventory Turnover',
      'Tax Rate and MACRS 3-yr Life',
    ],
    correctIndex: 0,
    explanation:
      'Fama and French added the Small-Minus-Big (size) premium and High-Minus-Low (value/book-to-market) factor to market excess return.',
  },

  // ---------- STOCKS & FCF VALUATION (15e Ch 9) ----------
  {
    id: 'q15',
    topic: 'Stocks & FCF',
    difficulty: 'Exam Trap',
    question:
      'Holtzman Clothiers JUST PAID D_0 = $2.00, expects g = 5% forever, and sells at $38.00 (15e Prob. 9-3). What is its required return r_s?',
    formulaLatex: 'r_s = \\frac{D_0(1 + g)}{P_0} + g',
    options: ['10.53%', '10.26%', '5.53%', '15.00%'],
    correctIndex: 0,
    explanation:
      'First compute D_1 = $2.00(1.05) = $2.10. Then r_s = ($2.10 / $38.00) + 0.05 = 5.526% + 5% = 10.53%!',
  },
  {
    id: 'q16',
    topic: 'Stocks & FCF',
    difficulty: 'Calculation',
    question:
      'Maxwell Mining’s ore reserves are depleting, causing dividends to decline at -6% per year constantly (15e Prob. 9-10). If D_0 = $3.00 and r_s = 10%, what is P_0?',
    formulaLatex: '\\hat{P}_0 = \\frac{D_0(1 + g)}{r_s - g}',
    options: ['$17.63', '$75.00', '$18.75', '$70.50'],
    correctIndex: 0,
    explanation:
      'D_1 = $3.00(1 - 0.06) = $2.82; denominator = 0.10 - (-0.06) = 0.16 → $2.82 / 0.16 = $17.625 ≈ $17.63!',
  },
  {
    id: 'q17',
    topic: 'Stocks & FCF',
    difficulty: 'Exam Trap',
    question:
      'When pricing a multistage stock whose supernormal growth ends in Year 5 (15e Prob. 9-21 WME), you calculate P_5 = D_5(1 + g) / (r_s - g). By what exponent do you discount P_5 back to today?',
    options: ['(1 + r_s)^5', '(1 + r_s)^6', '(1 + r_s)^4', '(1 + g)^5'],
    correctIndex: 0,
    explanation:
      'P_5 uses D_6 in its numerator to compute the stock price AT t = 5, so both D_5 and P_5 are discounted 5 years back by (1 + r_s)^5.',
  },
  {
    id: 'q18',
    topic: 'Stocks & FCF',
    difficulty: 'Core',
    question:
      'Why does the Corporate (FCF) Valuation Model discount projected Free Cash Flows at WACC rather than r_s, and what must happen after finding V_op (15e Sec. 9-7 & Q 9-8)?',
    options: [
      'FCF goes to ALL investors, so discount at WACC; then add Nonoperating Assets, subtract Debt & Preferred, and divide by shares',
      'FCF goes only to common shareholders, so discount at r_s and ignore debt',
      'Divide V_op directly by shares and add Debt',
      'Subtract Nonoperating Assets from V_op before adding Debt',
    ],
    correctIndex: 0,
    explanation:
      'V_op measures only operating assets owed to debtholders + preferred + common stockholders. Add nonoperating assets (cash/ST investments) and subtract claims senior to common.',
  },
  {
    id: 'q19',
    topic: 'Stocks & FCF',
    difficulty: 'Calculation',
    question:
      'TripleJ Corp. expects EBITDA = $3B in an industry with EV/EBITDA = 10x, holds $6B cash, owes $11B market debt, and has 1B common shares (15e Sec. 9-7). What is its implied stock price?',
    formulaLatex: '\\text{Equity} = \\text{EV} + \\text{Cash} - \\text{Debt}',
    options: ['$25.00', '$30.00', '$19.00', '$41.00'],
    correctIndex: 0,
    explanation:
      'EV = 10 × $3B = $30B. Common Equity = $30B EV + $6B Cash - $11B Debt = $25B → $25B / 1B = $25.00!',
  },
  {
    id: 'q20',
    topic: 'Stocks & FCF',
    difficulty: 'Calculation',
    question:
      'Avondale’s perpetual preferred stock pays $1.00 QUARTERLY and trades at $45.00 (15e Prob. 9-9). Compare its nominal vs. effective annual returns:',
    formulaLatex: 'r_{\\text{Nom}} = \\frac{4 \\times \\$1}{\\$45}, \\qquad \\text{EFF\\%} = \\left(1 + \\frac{1}{45}\\right)^4 - 1',
    options: [
      'Nominal = 8.89%, EFF% = 9.19%',
      'Nominal = 9.19%, EFF% = 8.89%',
      'Both equal 8.89%',
      'Nominal = 2.22%, EFF% = 8.89%',
    ],
    correctIndex: 0,
    explanation:
      'Nominal annual return = $4/$45 = 8.89%, while quarterly reinvestment compounds to (1 + 1/45)^4 - 1 = 9.19%.',
  },
  {
    id: 'q21',
    topic: 'Stocks & FCF',
    difficulty: 'Core',
    question:
      'Two investors agree completely on D_1, g, and r_s for GE stock, yet Investor A plans to hold for 2 years while Investor B holds for 10 years (15e Q 9-4). How do their prices compare today?',
    options: [
      'Both calculate the exact same price P_0 today (independent of holding horizon)',
      'Investor B pays more for collecting 8 extra dividends',
      'Investor A pays more due to lower discounting on P_2',
      'Only institutional holders can use Gordon’s model',
    ],
    correctIndex: 0,
    explanation:
      'Investor A’s sale price P_2 equals the PV at t = 2 of dividends from Year 3 onward, so the total PV at t = 0 is horizon-invariant!',
  },

  // ---------- COST OF CAPITAL (15e Ch 10) ----------
  {
    id: 'q22',
    topic: 'Cost of Capital',
    difficulty: 'Exam Trap',
    question:
      'Allied Food Products’ marginal tax rate (federal + state) is 40% (15e Table 10.1), and its balance sheet lists Accounts Payable, Notes Payable, Long-Term Debt, Preferred Stock, and Common Equity. Which rule applies to WACC?',
    formulaLatex: '\\text{WACC} = w_d r_d(1 - T) + w_p r_p + w_c r_s',
    options: [
      'Exclude Accounts Payable; multiply ONLY debt YTM by (1 - 0.40); leave preferred r_p and equity r_s unadjusted',
      'Include Accounts Payable at 0% weight and multiply both debt & preferred by (1 - 0.40)',
      'Use old coupon interest rate instead of current bond YTM',
      'Use book equity from the balance sheet instead of market value Shares × P_0',
    ],
    correctIndex: 0,
    explanation:
      'Only investor-supplied debt receives the (1 - T) interest tax shield. Spontaneous AP & Accruals are excluded, and preferred/common dividends are never tax-deductible.',
  },
  {
    id: 'q23',
    topic: 'Cost of Capital',
    difficulty: 'Calculation',
    question:
      'Travis Industries issues perpetual preferred paying $11.00/share at $108.50 market price, paying 5% flotation cost (net $103.075/sh) (15e Prob. 10-14). What is r_p?',
    formulaLatex: 'r_p = \\frac{D_p}{P_p(1 - F)}',
    options: ['10.67%', '10.14%', '6.40%', '15.67%'],
    correctIndex: 0,
    explanation:
      'r_p = $11.00 / $103.075 = 10.67% (remember preferred flotation reduces net price, and NO (1 - T) adjustment!).',
  },
  {
    id: 'q24',
    topic: 'Cost of Capital',
    difficulty: 'Core',
    question:
      'Why does issuing new common equity (r_e) cost MORE than using retained earnings (r_s), and why aren’t retained earnings free (15e Sec. 10-4 & 10-7)?',
    options: [
      'Retained earnings carry opportunity cost r_s, while new shares incur underwriting flotation F dropping net proceeds to P_0(1 - F)',
      'Retained earnings cost 0%, whereas new stock incurs corporate income taxes',
      'Dividends paid on new shares are not deductible while dividends on old shares are',
      'Because β rises automatically when new shares are issued',
    ],
    correctIndex: 0,
    explanation:
      'Stockholders could earn r_s elsewhere if earnings were paid out (opportunity cost r_s), and investment bankers deduct flotation cost F on newly issued common shares.',
  },
  {
    id: 'q25',
    topic: 'Cost of Capital',
    difficulty: 'Calculation',
    question:
      'Allied Food Products targets 53% common equity in its capital structure and expects $66 million in additions to retained earnings (15e Eq. 10.10). What is Allied’s Retained Earnings Breakpoint BP_RE?',
    formulaLatex: 'BP_{RE} = \\frac{\\text{Addition to Retained Earnings}}{w_c}',
    options: ['$124.53 million', '$66.00 million', '$34.98 million', '$146.67 million'],
    correctIndex: 0,
    explanation:
      'BP_RE = $66M / 0.53 = $124.53M. Total investment budgets larger than $124.53M exhaust retained earnings and force external stock issuance (r_e > r_s).',
  },
  {
    id: 'q26',
    topic: 'Cost of Capital',
    difficulty: 'Exam Trap',
    question:
      'Evanec Company expects D_1 = $3.18, constant g = 6%, P_0 = $36.00, and net new-stock proceeds P_net = $32.40 (15e Prob. 10-7). Find r_e:',
    formulaLatex: 'r_e = \\frac{D_1}{P_0(1 - F)} + g',
    options: ['15.81%', '14.83%', '16.48%', '9.81%'],
    correctIndex: 0,
    explanation:
      'Divide D_1 = $3.18 by net price $32.40 (0.09815 = 9.81%), then add unadjusted g = 6.00% → 15.81%!',
  },
  {
    id: 'q27',
    topic: 'Cost of Capital',
    difficulty: 'Core',
    question:
      'How do Market-Value weights (used in Problems 10-9 Paulson & 10-21 Skye) differ from Book-Value balance sheet figures?',
    options: [
      'Common Equity weight MUST use Shares × Market Price P_0 (never Book Common Stock + Retained Earnings)',
      'Debt weight uses Par Value × 2 instead of Market Value',
      'Book equity always equals market equity for growing firms',
      'Market-value weights include Accounts Payable',
    ],
    correctIndex: 0,
    explanation:
      'In Problem 10-9 (Paulson), book equity was $1,703 whereas MV equity was 576 × $4 = $2,304 (66.38% weight). Market prices reflect true investor capital committed.',
  },
  {
    id: 'q28',
    topic: 'Cost of Capital',
    difficulty: 'Core',
    question:
      'According to 15e Sec. 10-9, what error occurs if a multi-division conglomerate applies a single 10% corporate WACC to BOTH a low-risk division (true hurdle 8%) and a high-risk division (true hurdle 12%)?',
    options: [
      'It rejects profitable low-risk projects (9% > 8%) and accepts value-destroying high-risk projects (11% < 12%)',
      'It accepts too many low-risk projects and rejects all high-risk projects',
      'Division risk averages out so no misallocation occurs',
      'Beta of the firm drops to zero',
    ],
    correctIndex: 0,
    explanation:
      'Using composite WACC flatly biases investment away from safe divisions (rejecting 9% > 8%) and over-invests in speculative divisions (accepting 11% < 12%).',
  },

  // ---------- CAPITAL BUDGETING & UNEQUAL LIVES (15e Ch 11 & Sec. 12-7) ----------
  {
    id: 'q29',
    topic: 'Capital Budgeting',
    difficulty: 'Core',
    question:
      'Which single metric directly measures dollar increase in shareholder wealth and assumes realistic reinvestment of intermediate inflows at WACC (15e Sec. 11-2 & 11-5)?',
    options: [
      'Net Present Value (NPV)',
      'Internal Rate of Return (IRR)',
      'Regular Payback Period',
      'Accounting Rate of Return',
    ],
    correctIndex: 0,
    explanation:
      'NPV discounts all cash flows at the opportunity cost of capital (WACC) and gives exact dollar value created.',
  },
  {
    id: 'q30',
    topic: 'Capital Budgeting',
    difficulty: 'Exam Trap',
    question:
      'Non-normal Project M (15e Sec. 11-4) has cash flows [-$1.6M, +$10M, -$10M], yielding IRRs of 25% and 400%. Why do multiple IRRs happen, and what rule breaks the deadlock?',
    options: [
      'Two sign changes allow two mathematical roots where NPV = 0; compute NPV or MIRR at WACC instead',
      'Multiple IRRs occur only when WACC changes mid-project',
      'Always choose the smaller IRR (25%) and ignore the second one',
      'Discounted payback eliminates multiple-IRR ambiguity completely',
    ],
    correctIndex: 0,
    explanation:
      'Descartes’ rule allows as many IRRs as cash-flow sign reversals. Using NPV or MIRR restores one unambiguous accept/reject verdict.',
  },
  {
    id: 'q31',
    topic: 'Capital Budgeting',
    difficulty: 'Exam Trap',
    question:
      'In 15e Problem 11-12, mutually exclusive Projects S (NPV = $51.82, IRR = 12.85%) and L (NPV = $135.26, IRR = 12.70%) are evaluated at WACC = 8.5%. Which project is better, and what is its IRR?',
    options: [
      'Project L is better (NPV $135.26 > $51.82); its IRR is 12.70%',
      'Project S is better because its IRR (12.85%) is higher',
      'Accept both S and L because both IRRs exceed 8.5%',
      'Neither creates positive value at 8.5%',
    ],
    correctIndex: 0,
    explanation:
      'Because WACC = 8.5% lies below the crossover rate, NPV ($135.26 vs $51.82) picks Project L—even though L has the lower IRR (12.70%)!',
  },
  {
    id: 'q32',
    topic: 'Capital Budgeting',
    difficulty: 'Core',
    question:
      'Why does Modified IRR (MIRR) avoid BOTH the multiple-IRR bug and unrealistic reinvestment rate of regular IRR (15e Sec. 11-6)?',
    formulaLatex: '\\text{MIRR} = \\left(\\frac{\\text{TV}}{\\text{PV}_{\\text{Costs}}}\\right)^{1/N} - 1',
    options: [
      'It discounts ALL outflows to t = 0 at WACC and compounds ALL positive inflows to Year N at WACC, producing one unique return assuming WACC reinvestment',
      'It drops negative cash flows in late years completely',
      'It compounds inflows at the higher IRR rate rather than WACC',
      'It guarantees agreement with NPV even when scale differs 10x',
    ],
    correctIndex: 0,
    explanation:
      'Collapsing negative flows to t = 0 and compounding positive flows to t = N leaves just one sign change, and WACC compounding fixes the reinvestment assumption.',
  },
  {
    id: 'q33',
    topic: 'Capital Budgeting',
    difficulty: 'Core',
    question:
      'Discounted Payback improves upon Regular Payback by discounting each cash flow at WACC. Which two flaws of Regular Payback does Discounted Payback STILL suffer from (15e Q 11-2)?',
    options: [
      'Ignores cash flows arriving AFTER payback AND relies on an arbitrary cutoff year',
      'Ignores Time Value of Money AND ignores initial outlay CF_0',
      'Overstates profitability compared to regular payback',
      'Fails only when cash flows are constant annuities',
    ],
    correctIndex: 0,
    explanation:
      'Discounted Payback solves TVM, yet remains blind to huge cash inflows in Years N-1/N after the breakeven point and has no objective cutoff formula.',
  },
  {
    id: 'q34',
    topic: 'Capital Budgeting',
    difficulty: 'Exam Trap',
    question:
      'Wisconsin Dairy (15e Ch 12 ST-3) evaluates repeatable Machine W (2-yr life, raw NPV = $20,661) vs. Machine WW (4-yr life, raw NPV = $23,028) at 10% WACC. Why is picking WW from raw NPV wrong?',
    options: [
      'Ignoring Machine W’s Year-2 repeat omits its second cycle (4-yr Chain NPV_W = $37,736 and EAA_W = $11,905 > EAA_WW = $7,265)',
      'Because raw NPV always favors shorter-lived machines',
      'Because WACC changes every 2 years in Ch 12',
      'EAA is always larger for the 4-year machine regardless of inflows',
    ],
    correctIndex: 0,
    explanation:
      'Repeatable unequal-life projects MUST be compared over a common life (Replacement Chain) or annual annuity (EAA): Machine W dominates once repeated!',
  },
  {
    id: 'q35',
    topic: 'Capital Budgeting',
    difficulty: 'Exam Trap',
    question:
      'Rini Airlines (15e Prob. 12-15) compares repeatable 5-yr Plane A (-$95M initial, rising to -$105M replacement at Year 5 due to inflation) vs. 10-yr Plane B (-$112M). Should you rely on simple EAA or explicit Replacement Chain?',
    options: [
      'Explicit Replacement Chain (adding -$105M at t = 5), because EAA implicitly assumes identical non-inflating replacement costs',
      'Simple EAA from Cycle 1 because it automatically predicts equipment inflation',
      'Compare only 5-year raw NPV of Plane A to 10-year NPV of Plane B',
      'Subtract $105M from $95M at Year 0',
    ],
    correctIndex: 0,
    explanation:
      'Whenever replacement price or annual cash flows change on future cycles, EAA is biased—only explicit multi-cycle Replacement Chain models the -$105M Year-5 outflow accurately.',
  },

  // ---------- TAX, FCF & RATIOS (15e Ch 3, 4 & App. 12A) ----------
  {
    id: 'q36',
    topic: 'Tax, FCF & Ratios',
    difficulty: 'Core',
    question:
      'In 15e Chapter 3 (Sec. 3-5), what corporate tax rate applies to corporate dividends received (<20% stake) in the 40% combined tax bracket vs. corporate bond interest?',
    options: [
      '70% of dividends are excluded (12% effective tax at T = 40%), whereas bond interest is 100% taxable at 40%',
      '50% of dividends are excluded (20% effective tax at T = 40%), while bond interest receives a 70% exclusion',
      '100% of both dividends and bond interest are tax-exempt',
      'Dividends are taxed at 40% while municipal bond interest is taxed at 70%',
    ],
    correctIndex: 0,
    explanation:
      '15e uses the 70% dividend-received exclusion: 30% × 40% = 12% effective tax, leaving 88% after tax vs. 60% on bond interest.',
  },
  {
    id: 'q37',
    topic: 'Tax, FCF & Ratios',
    difficulty: 'Exam Trap',
    question:
      'How do 15e Problems 3-14 (Arlington: "all cash is excess") and 3-17 (Powell Panther: "no excess cash") treat Cash and Notes Payable in Net Operating Working Capital (NOWC)?',
    options: [
      'Always exclude Notes Payable in both; exclude Cash in Arlington (excess cash) and include Cash in Powell Panther (operating cash)',
      'Exclude Notes Payable AND Cash in all companies no matter what',
      'Include Notes Payable inside Operating Current Liabilities in both firms',
      'Include excess cash in NOWC because cash is a current asset on GAAP balance sheets',
    ],
    correctIndex: 0,
    explanation:
      'NOWC = Operating CA - (AP + Accruals): short-term Notes Payable is NEVER included, while Cash enters ONLY when needed for operations (not when marked excess).',
  },
  {
    id: 'q38',
    topic: 'Tax, FCF & Ratios',
    difficulty: 'Calculation',
    question:
      'Arlington Corp. (15e Prob. 3-14) has EBIT = $44,000, T = 40%, ΔNOWC = +$8,220, and Net Plant rising from $46,000 to $48,000. What is Free Cash Flow (FCF)?',
    formulaLatex: '\\text{FCF} = \\text{EBIT}(1 - T) - \\Delta\\text{NOWC} - \\Delta\\text{NFA}',
    options: ['$16,180', '$26,400', '$18,180', '$22,180'],
    correctIndex: 0,
    explanation:
      'NOPAT = $44,000(0.60) = $26,400. Subtract ΔOperating Capital ($8,220 + $2,000 = $10,220) → FCF = $16,180!',
  },
  {
    id: 'q39',
    topic: 'Tax, FCF & Ratios',
    difficulty: 'Exam Trap',
    question:
      'Be alert for 15e Chapter 4’s textbook formula convention! In Problem 4-22 (Sales = $450,000, Inventory Turnover = 5.0x, GPM = 25% so COGS = $337,500), how does 15e compute Inventories?',
    formulaLatex: '\\text{Inventory Turnover} = \\frac{\\text{Sales}}{\\text{Inventories}}',
    options: [
      'Sales / 5.0 = $450,000 / 5 = $90,000 (uses Sales, NOT COGS!)',
      'COGS / 5.0 = $337,500 / 5 = $67,500',
      'Assets / 5.0 = $60,000',
      '(Sales + COGS) / 10.0 = $78,750',
    ],
    correctIndex: 0,
    explanation:
      'Brigham & Houston 15e Chapter 4 defines Inventory Turnover = Sales / Inventories (matching Allied 4.9x and App. B Problem 4-22 Inv = $90,000!).',
  },
  {
    id: 'q40',
    topic: 'Tax, FCF & Ratios',
    difficulty: 'Calculation',
    question:
      'A 3-year MACRS project (15e Ch 12 ST-2) has equipment + installation basis = $65,000, expected Year-3 Salvage Value = $10,000, and 3-yr MACRS rates [33%, 45%, 15%, 7%] at T = 40%. What are (1) MACRS Basis and (2) Year-3 After-Tax Salvage Value?',
    formulaLatex: '\\text{AT Salvage} = SV - T(SV - BV_{\\text{rem}}), \\quad BV_{\\text{rem}} = 0.07 \\times \\text{Basis}',
    options: [
      'Basis = $65,000; Remaining BV = $4,550; After-Tax Salvage = $7,820',
      'Basis = $55,000; Remaining BV = $0; After-Tax Salvage = $6,000',
      'Basis = $55,000; Remaining BV = $4,550; After-Tax Salvage = $10,000',
      'Basis = $65,000; Remaining BV = $0; After-Tax Salvage = $6,000',
    ],
    correctIndex: 0,
    explanation:
      'Under App. 12A MACRS, never subtract salvage value from basis ($65,000). After Years 1–3 (93%), 7% remains undepreciated ($4,550), so tax on gain = 0.40(10,000 - 4,550) = $2,180 → AT Salvage = $7,820!',
  },
];
