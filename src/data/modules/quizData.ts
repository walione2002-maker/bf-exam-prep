import type { QuizQuestion } from '../../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // ---------- TVM (15e Ch 5) ----------
  {
    id: 'q1',
    topic: 'TVM',
    difficulty: 'Core',
    question:
      'If two bank CDs quote identical nominal APR = 8.0%, Bank A compounds quarterly while Bank B compounds monthly (15e Ch 5 ST-4 pattern). Which bank gives investors a higher Effective Annual Rate (EFF%)?',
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

  // ---------- HARD 15e EXPANSION: TVM (q41 - q45) ----------
  {
    id: 'q41',
    topic: 'TVM',
    difficulty: 'Calculation',
    question:
      'In a 15e Problem 5-35 seller take-back mortgage ($126,000 financed at 5% annual rate, amortized over 30 years with end-of-year annual payments and a full balloon payoff at Year 3), what is the Year-3 balloon remaining principal balance (after the 3rd payment)?',
    formulaLatex: 'BAL_3 = PMT \\times \\left[\\frac{1 - 1.05^{-27}}{0.05}\\right], \\quad PMT = \\frac{126{,}000}{\\text{PVIFA}(5\\%, 30)}',
    options: [
      '$120,021.34 (with regular annual payment PMT = $8,196.48)',
      '$113,400.00 (straight-line 3/30 principal paydown)',
      '$128,217.83 (including Year-3 regular payment inside balance)',
      '$101,403.52 (discounting 27 remaining years at 5% without PMT)',
    ],
    correctIndex: 0,
    explanation:
      'First find 30-yr PMT = $126,000 / 15.372451 = $8,196.48. The remaining balance immediately after Year 3 equals the PV of the 27 remaining payments: $8,196.48 × PVIFA(5%, 27) = $8,196.48 × 14.643034 = $120,021.34.',
  },
  {
    id: 'q42',
    topic: 'TVM',
    difficulty: 'Exam Trap',
    question:
      'In 15e Problem 5-28, a jewelry store borrows from its bank at a nominal 9% compounded monthly and wants to charge credit customers an Effective Annual Rate (EFF%) that is 3.00 percentage points HIGHER than the bank’s EFF%. What quoted monthly-compounded APR should the store charge?',
    formulaLatex: '\\text{EAR}_{\\text{cust}} = \\left(1 + \\frac{0.09}{12}\\right)^{12} - 1 + 0.03, \\quad I_{\\text{Nom}} = 12\\left[(1 + \\text{EAR}_{\\text{cust}})^{1/12} - 1\\right]',
    options: [
      '11.73% nominal APR (effective rate 12.38% = bank 9.38% + 3.00%)',
      '12.00% nominal APR (adding 3.00% directly to 9.00% APR)',
      '12.38% nominal APR (using target EAR directly as monthly APR)',
      '11.15% nominal APR (continuously compounding 12% nominal)',
    ],
    correctIndex: 0,
    explanation:
      'Bank EFF% = (1.0075)^12 - 1 = 9.3807%. Target customer EFF% = 9.3807% + 3.00% = 12.3807%. Inverting back to monthly APR gives 12 × [(1.123807)^(1/12) - 1] = 11.729% ≈ 11.73%.',
  },
  {
    id: 'q43',
    topic: 'TVM',
    difficulty: 'Core',
    question:
      'In 15e Twin Millionaires (Problem 5-30), Allison earns 8% and Leslie earns 13%, each starting with $10,000 at age 25 plus $5,000/yr. Why does Leslie reach $1,000,000 almost 10 years earlier (age 50.08 vs 59.89), and in Problem 5-42h why must a 40-year-old save $9,648.64/yr vs a 20-year-old’s $1,825/yr?',
    options: [
      'Exponential compounding (1 + r)^N: higher rate r and longer horizon N multiply interest-on-interest geometrically rather than linearly',
      'Because annuity-due timing shifts cash flows by 2 periods whenever r > 10%',
      'Simple interest grows faster once balances cross the $100,000 threshold',
      'Banks credit fractional years with continuous compounding after Year 10',
    ],
    correctIndex: 0,
    explanation:
      'Compounding is nonlinear in both r and N: 5% extra return compounds geometrically (~9.8 years faster to $1M), while cutting horizon from 45 yrs to 25 yrs requires 5.29× larger annual savings ($9,648.64 vs $1,825).',
  },
  {
    id: 'q44',
    topic: 'TVM',
    difficulty: 'Calculation',
    question:
      'Per 15e Problem 5-37, Simon buys a $372.71 iPhone on a credit card charging 18% nominal APR (1.5%/month) with no new charges. Approximately how many months does it take to pay off the balance paying only the $10/month minimum vs $35/month?',
    formulaLatex: 'N = \\frac{-\\ln\\left(1 - \\frac{PV \\times i_m}{PMT}\\right)}{\\ln(1 + i_m)}',
    options: [
      '55.00 months at $10/mo vs 11.69 months at $35/mo ($140.87 more total paid at $10/mo)',
      '37.27 months at $10/mo vs 10.65 months at $35/mo (ignoring interest)',
      '42.10 months at $10/mo vs 9.40 months at $35/mo (treating 18% as effective rate)',
      'Never pays off because $10/mo is below the $15 monthly interest charge',
    ],
    correctIndex: 0,
    explanation:
      'Month-1 interest is $372.71 × 1.5% = $5.59 (< $10). Using logarithms: N_10 = -ln(1 - 5.59065/10)/ln(1.015) = 55.00 mos; N_35 = -ln(1 - 5.59065/35)/ln(1.015) = 11.69 mos. Total payment gap = 54.999(10) - 11.689(35) = $140.87.',
  },
  {
    id: 'q45',
    topic: 'TVM',
    difficulty: 'Exam Trap',
    question:
      'In 15e Problem 5-41 deferred annuity, $1,000/yr is received at the end of Years 6 through 15 (10 payments) at r = 10%. A student computes PVA = $1,000 × PVIFA(10%, 10) = $6,144.57 and divides by 1.10^6. What error did they commit?',
    formulaLatex: 'PV_0 = \\frac{1{,}000 \\times \\text{PVIFA}(10\\%, 10)}{1.10^5}',
    options: [
      'PVIFA puts the lump sum at Year 5 (one period BEFORE Year 6), so dividing by 1.10^6 over-discounts by 1 year (correct PV = $3,815.30, not $3,468.46)',
      'They should divide by 1.10^5 ONLY if payments are annuities due, otherwise 1.10^6 is right',
      'They forgot to multiply $6,144.57 by (1.10)^15 before discounting',
      'They should have used 11 payments instead of 10 payments in PVIFA',
    ],
    correctIndex: 0,
    explanation:
      'An ordinary annuity formula values cash flows ONE period before the first payment (t = 6 - 1 = 5). Discounting Year-5 lump sum $6,144.57 by 1.10^5 gives $3,815.30.',
  },

  // ---------- HARD 15e EXPANSION: RISK & RETURN (q46 - q50) ----------
  {
    id: 'q46',
    topic: 'Risk & Return',
    difficulty: 'Calculation',
    question:
      'Using 15e Problem 8-22 (Reynolds Inc. 2012–2017 prices/dividends giving 5 annual returns [11.66%, -0.42%, -10.04%, 13.23%, -1.05%] with sample avg = 2.68%, sample σ = 9.71%, and Winslow 5000 beta = -0.560), if r_RF = 4.5% and r_M = 10.0%, what is Reynolds’s CAPM required return vs Bartman’s (b = 1.539)?',
    formulaLatex: 'r_i = r_{RF} + b_i(r_M - r_{RF})',
    options: [
      'Reynolds = 1.42% (< r_RF because beta is negative!) and Bartman = 12.96% → 50/50 portfolio = 7.19%',
      'Reynolds = 7.58% (ignoring minus sign on beta) and Bartman = 12.96%',
      'Reynolds = -3.08% (multiplying -0.56 by r_M instead of RP_M)',
      'Reynolds = 4.50% because negative-beta stocks must equal r_RF in CAPM',
    ],
    correctIndex: 0,
    explanation:
      'Counter-cyclical assets with b < 0 lower portfolio market variance and require LESS than r_RF: r_Reynolds = 4.5% + (-0.560)(5.5%) = 1.42%. Bartman = 4.5% + 1.539(5.5%) = 12.96%, giving 50/50 avg = 7.19%.',
  },
  {
    id: 'q47',
    topic: 'Risk & Return',
    difficulty: 'Core',
    question:
      'Suppose expected inflation rises by +2% across the economy while investors also become MORE risk-averse (raising Market Risk Premium RP_M by +1.5%). How does the Security Market Line (SML) shift?',
    options: [
      'Its vertical intercept shifts up +2% (parallel shift from higher r_RF) AND its slope steepens by +1.5% per unit of beta (rotating upward more sharply for high-beta stocks)',
      'Only high-beta stocks rise; low-beta and risk-free assets stay anchored at old r_RF',
      'Both intercept and slope drop because risk aversion depresses future dividends',
      'Only expected inflation changes slope, whereas risk aversion shifts intercept upward',
    ],
    correctIndex: 0,
    explanation:
      'Per 15e Sec. 8-6, r_RF = r* + IP lifts EVERY asset equally (+ΔIP parallel shift), whereas increased risk aversion raises RP_M = r_M - r_RF, rotating the SML counter-clockwise around the intercept.',
  },
  {
    id: 'q48',
    topic: 'Risk & Return',
    difficulty: 'Calculation',
    question:
      'In 15e Integrated Case 8-23 (Merrill Finch), T-bills pay 3.0% while a 50/50 Two-Stock Portfolio (High Tech + Collections) has expected return E[r_p] = 5.525% and probability-weighted standard deviation σ_p = 4.62%. What is the Two-Stock Portfolio’s Sharpe Ratio?',
    formulaLatex: '\\text{Sharpe} = \\frac{E[r_p] - r_{RF}}{\\sigma_p}',
    options: [
      '0.547 (surpassing Collections’s standalone Sharpe of -0.16 because negative correlation cuts risk)',
      '1.196 (forgetting to subtract the 3.0% T-bill risk-free return)',
      '0.147 (dividing excess return by portfolio variance instead of σ_p)',
      '0.345 (taking the simple 50/50 average of standalone Sharpe ratios)',
    ],
    correctIndex: 0,
    explanation:
      'Sharpe Ratio = (5.525% - 3.000%) / 4.621% = 2.525% / 4.621% = 0.547. Notice you CANNOT average individual Sharpe ratios because diversification compresses σ_p nonlinearly!',
  },
  {
    id: 'q49',
    topic: 'Risk & Return',
    difficulty: 'Exam Trap',
    question:
      'In 15e Problem 8-16, you manage a $5.0M portfolio (beta = 1.15, CAPM required return = 11.475%) when r_RF = 4.0%. You receive $500,000 more cash and invest it in a stock with b = 0.85. What is your new $5.5M portfolio’s required return?',
    formulaLatex: 'b_p = w_{\\text{old}}b_{\\text{old}} + w_{\\text{new}}b_{\\text{new}}, \\quad RP_M = \\frac{r_{\\text{old}} - r_{RF}}{b_{\\text{old}}}',
    options: [
      '11.30% (since implied RP_M = 6.50% and b_p = 1.1227)',
      '10.00% (taking an unweighted 50/50 average of betas 1.15 and 0.85)',
      '11.15% (wrongly treating 11.475% as market return r_M instead of required return)',
      '12.62% (adding the $500k asset’s return directly onto $5.0M without weights)',
    ],
    correctIndex: 0,
    explanation:
      'Solve implied Market Risk Premium: RP_M = (11.475% - 4.0%) / 1.15 = 6.50%. New b_p = (5.0/5.5)(1.15) + (0.5/5.5)(0.85) = 1.1227 → r_p = 4.0% + 1.1227(6.50%) = 11.298% ≈ 11.30%.',
  },
  {
    id: 'q50',
    topic: 'Risk & Return',
    difficulty: 'Core',
    question:
      'According to 15e Ch 8 (Sec. 8-5 & 8-6), why does an equilibrium market portfolio price ONLY beta (b_i) rather than standalone standard deviation (σ_i), and what happens if Stock X plots BELOW the Security Market Line (SML)?',
    options: [
      'Diversifiable firm-specific risk is eliminated costlessly in diversified portfolios; plotting below SML means expected return < CAPM required return (overpriced → sell price down)',
      'Beta captures firm-specific bankruptcy risk while σ_i captures interest-rate risk; below SML is undervalued',
      'Standard deviation only applies to bonds; plotting below SML creates positive alpha',
      'CAPM compensates investors equally for both systematic and unsystematic risk',
    ],
    correctIndex: 0,
    explanation:
      'In well-diversified portfolios, idiosyncratic variance averages out toward zero, leaving market beta as the sole priced systematic risk. Expected return < required CAPM return → negative alpha → sell pressure lowers price until E[r] rises back onto SML.',
  },

  // ---------- HARD 15e EXPANSION: STOCKS & FCF (q51 - q55) ----------
  {
    id: 'q51',
    topic: 'Stocks & FCF',
    difficulty: 'Calculation',
    question:
      'In 15e Problem 9-13 (Justus Corp.), D_1 = $2.25, b = 0.9, r_RF = 4.9%, RP_M = 5.0%, and current price P_0 = $46.00 in equilibrium. What does the market expect the stock price P_3 to be at the end of Year 3?',
    formulaLatex: 'g = r_s - \\frac{D_1}{P_0}, \\qquad \\hat{P}_3 = P_0(1 + g)^3',
    options: [
      '$52.59 (because CAPM r_s = 9.40%, D_1/P_0 = 4.89%, so g = 4.51%/yr)',
      '$59.78 (growing P_0 by full required return r_s = 9.40%/yr instead of g)',
      '$48.07 (applying 1 year of growth instead of 3 years)',
      '$46.00 (constant-growth stock price remains flat while only dividends grow)',
    ],
    correctIndex: 0,
    explanation:
      'Equilibrium r_s = 4.9% + 0.9(5.0%) = 9.40%. Thus constant growth rate g = 9.40% - ($2.25 / $46.00) = 9.40% - 4.8913% = 4.5087%. Under constant growth, stock price grows at exact rate g: P_3 = $46.00(1.045087)^3 = $52.59.',
  },
  {
    id: 'q52',
    topic: 'Stocks & FCF',
    difficulty: 'Exam Trap',
    question:
      'In 15e Problem 9-12(b), Mather Co. has required return r_s = 8% and last dividend D_0 = $1.25. An analyst plugs g = 8% and g = 12% into the constant-growth formula P_0 = D_1 / (r_s - g). Why do those inputs produce nonsense results?',
    options: [
      'When g = r_s, P_0 → ∞ (division by zero); when g > r_s, P_0 turns negative — violating economic equilibrium because no firm can outgrow r_s forever',
      'Gordon Growth allows g > r_s for tech firms as long as D_1 is positive',
      'Gordon Growth requires ROE to exceed WACC before D_0 can grow above 5%',
      'If g > r_s you simply flip the denominator to (g - r_s) to get a positive price',
    ],
    correctIndex: 0,
    explanation:
      'The infinite geometric series Σ D_0(1+g)^t / (1+r_s)^t converges ONLY when g < r_s. Forever sustaining g ≥ r_s would imply infinite present wealth.',
  },
  {
    id: 'q53',
    topic: 'Stocks & FCF',
    difficulty: 'Calculation',
    question:
      'In 15e Problem 9-22(d) (TTC Corp.), 10-year projected FCFs ($5.5M to $161.3M in Year 10) grow at a constant 6% after Year 10 at WACC = 9%. Discounting FCF_1..10 plus HV_10 at 9% gives Value of Operations V_op = $2,829.44M. With $1,200M debt, $0 preferred, $0 nonoperating assets, and 20M common shares, what is TTC’s share price P_0?',
    formulaLatex: 'HV_{10} = \\frac{161.3(1.06)}{0.09 - 0.06} = \\$5{,}699.27\\text{M}, \\quad \\hat{P}_0 = \\frac{V_{op} - \\text{Debt}}{20\\text{M}}',
    options: [
      '$81.47 per share ($1,629.44M equity / 20M shares)',
      '$141.47 per share (forgetting to subtract $1,200M market value of debt)',
      '$201.47 per share (adding debt instead of subtracting it from V_op)',
      '$64.08 per share (discounting HV_10 by 1.09^11 instead of 1.09^10)',
    ],
    correctIndex: 0,
    explanation:
      'Horizon value at Year 10 is $5,699.27M; discounting FCF_1..10 + HV_10 at 9% gives V_op = $2,829.44M. Subtracting $1,200M debt leaves $1,629.44M equity across 20M shares → P_0 = $81.47.',
  },
  {
    id: 'q54',
    topic: 'Stocks & FCF',
    difficulty: 'Core',
    question:
      'In 15e Appendix 9A Problem 9A-3 (Chance Chemical: r_RF = 6%, r_M = 9%, D_0 = $2.00), expanding into lower-risk consumer products cuts beta from 1.2 to 0.9 (lowering r_s from 9.6% to 8.7%) but lowers growth g from 6% to 4%. What happens to share price P_0, and how low must beta fall to break even?',
    formulaLatex: 'P_{\\text{old}} = \\frac{2.12}{0.096 - 0.06} = \\$58.89, \\quad P_{\\text{new}} = \\frac{2.08}{r_{\\text{new}} - 0.04}',
    options: [
      'Price FALLS from $58.89 to $44.26 (reject expansion!); beta must drop all the way to b* = 0.511 just to keep P_0 = $58.89',
      'Price RISES because lower beta always increases stock valuation regardless of growth',
      'Price stays unchanged because 0.3 beta reduction exactly offsets 2% growth drop',
      'Management should expand whenever CAPM r_s declines below 9.0%',
    ],
    correctIndex: 0,
    explanation:
      'Even though r_s falls 0.9%, losing 2% growth shrinks (r_s - g) denominator spread AND D_1: $2.08 / (0.087 - 0.04) = $44.26 < $58.89. Setting $2.08 / (0.06 + 0.03b* - 0.04) = $58.8889 yields b* = 0.511.',
  },
  {
    id: 'q55',
    topic: 'Stocks & FCF',
    difficulty: 'Calculation',
    question:
      'In 15e Problem 9-23(g) (Bon Temps: D_0 = $2.00, r_s = 9%, supernormal dividend growth [30%, 20%, 10%] for Years 1–3, then 4% constant growth), we find P_0 = $62.78 and D_1 = $2.60. What are Year-1 Expected Dividend Yield (DY_1) and Capital Gains Yield (CGY_1)?',
    formulaLatex: '\\text{DY}_1 = \\frac{D_1}{P_0}, \\qquad \\text{CGY}_1 = r_s - \\text{DY}_1',
    options: [
      'DY_1 = 4.14% and CGY_1 = 4.86% (summing to r_s = 9.00%; CGY ≠ 4% during supernormal years!)',
      'DY_1 = 5.00% and CGY_1 = 4.00% (assuming Year-1 CGY already equals terminal g = 4%)',
      'DY_1 = 3.19% and CGY_1 = 5.81% (dividing D_0 = $2.00 instead of D_1 = $2.60)',
      'DY_1 = 4.14% and CGY_1 = 30.00% (equating CGY_1 to Year-1 dividend growth rate)',
    ],
    correctIndex: 0,
    explanation:
      'In Year 1, DY_1 = D_1 / P_0 = $2.60 / $62.78 = 4.14%. Since equilibrium total return is r_s = 9.00%, CGY_1 = 9.00% - 4.14% = 4.86% (equal to (P_1 - P_0)/P_0 = ($65.83 - $62.78)/$62.78 = 4.86%).',
  },

  // ---------- HARD 15e EXPANSION: COST OF CAPITAL (q56 - q60) ----------
  {
    id: 'q56',
    topic: 'Cost of Capital',
    difficulty: 'Calculation',
    question:
      'Per 15e Problem 10-12 (Empire Electric), target weights are 35% debt and 65% common equity, r_d = 9% (unlimited), D_0 = $2.20, g = 6%, stock price P_0 = $26.00, T = 40%, using retained earnings. What is Empire’s WACC, and should it accept Project A (12%) and Project B (11%)?',
    formulaLatex: 'r_s = \\frac{2.20(1.06)}{26.00} + 0.06 = 14.97\\%, \\quad \\text{WACC} = 0.35(5.40\\%) + 0.65(14.97\\%)',
    options: [
      'WACC = 11.62% → Accept Project A (12% > 11.62%) and Reject Project B (11% < 11.62%)',
      'WACC = 10.67% (forgot D_1 = D_0 × 1.06 in DCF) → Accept BOTH A and B',
      'WACC = 12.88% (forgot 40% interest tax shield on debt) → Reject BOTH A and B',
      'WACC = 14.97% (using cost of equity alone as project hurdle)',
    ],
    correctIndex: 0,
    explanation:
      'r_d(1-T) = 9%(0.60) = 5.40%, r_s = $2.332/$26 + 6% = 14.97%. WACC = 0.35(5.40%) + 0.65(14.97%) = 1.89% + 9.73% = 11.62%. Only Project A clears 11.62%.',
  },
  {
    id: 'q57',
    topic: 'Cost of Capital',
    difficulty: 'Exam Trap',
    question:
      'In 15e Problem 10-16 (Bouchard Co.), EPS grew from $4.42 in 2013 to $6.50 in 2018 (5 years), dividend payout is 40% (D_0 = $2.60), and P_0 = $36.00. What is Bouchard’s retention-implied growth g and DCF cost of retained earnings r_s?',
    formulaLatex: 'g = \\left(\\frac{6.50}{4.42}\\right)^{1/5} - 1, \\qquad r_s = \\frac{D_0(1 + g)}{P_0} + g',
    options: [
      'g = 8.02% (≈ 8%) and r_s = 15.81%–15.82%',
      'g = 9.41% (dividing total 5-year growth 47.06% linearly by 5) and r_s = 17.31%',
      'g = 6.72% (mistaking 2013–2018 for 6 compounding periods) and r_s = 14.43%',
      'g = 8.02% and r_s = 15.24% (forgetting to multiply D_0 = $2.60 by (1 + g) for D_1)',
    ],
    correctIndex: 0,
    explanation:
      'From 2013 to 2018 is 5 compounding intervals: g = (6.50/4.42)^(1/5) - 1 = 8.02% (8% rounded in App. B). D_1 = $2.60(1.0802) = $2.81 → r_s = $2.81/$36.00 + 8.02% = 15.82% (15.81% at g = 8%).',
  },
  {
    id: 'q58',
    topic: 'Cost of Capital',
    difficulty: 'Calculation',
    question:
      'In 15e Problem 10-11 (Hook Industries), the firm uses ONLY debt and common equity. Pre-tax r_d = 11%, T = 35%, D_0 = $2.00, g = 7%, P_0 = $24.75, and overall WACC = 13.95%. What percentage of Hook’s target capital structure consists of debt (w_d)?',
    formulaLatex: '\\text{WACC} = w_d r_d(1-T) + (1 - w_d)r_s \\implies w_d = \\frac{r_s - \\text{WACC}}{r_s - r_d(1-T)}',
    options: [
      '19.97% debt (so 80.03% common equity)',
      '29.60% debt (forgetting to multiply 11% debt cost by (1 - 0.35))',
      '24.15% debt (omitting (1 + g) when computing r_s = D_1/P_0 + g)',
      '45.00% debt (equal-weighted guess matching standard corporate ratios)',
    ],
    correctIndex: 0,
    explanation:
      'r_d(1-T) = 11%(0.65) = 7.15%. r_s = $2.00(1.07)/$24.75 + 7% = 8.6465% + 7.00% = 15.6465%. Setting 13.95 = 7.15 w_d + 15.6465(1 - w_d) solves w_d = (15.6465 - 13.95) / (15.6465 - 7.15) = 19.97%.',
  },
  {
    id: 'q59',
    topic: 'Cost of Capital',
    difficulty: 'Core',
    question:
      'Per 15e Sec. 10-6 & Problem 10-19 (Ziege Systems), what systematic investment distortion occurs if a diversified firm uses one unadjusted corporate WACC (say 10%) for ALL divisions regardless of risk?',
    options: [
      'It mistakenly REJECTS safe, positive-NPV low-risk projects (requiring < 10%) while mistakenly ACCEPTING speculative, negative-NPV high-risk projects (requiring > 10%), raising overall firm risk',
      'It underinvests equally in every division regardless of beta',
      'It maximizes shareholder wealth because corporate portfolio diversification cancels division risk',
      'It biases managers toward excessive debt issuance in high-risk divisions',
    ],
    correctIndex: 0,
    explanation:
      'A flat hurdle underprices risk on risky projects (letting 11.5% projects pass 10% WACC when their true hurdle is 12%+) and overprices safety on safe projects (rejecting 9.5% projects when their hurdle is 8%).',
  },
  {
    id: 'q60',
    topic: 'Cost of Capital',
    difficulty: 'Exam Trap',
    question:
      'Under 15e Sec. 10-4, when should flotation cost F on a brand-new external common equity issue NOT be permanently baked into WACC via D_1 / [P_0(1 - F)] + g?',
    options: [
      'Whenever equity comes from internal Retained Earnings (F = 0) or for a finite one-time project where Brigham & Houston recommend adding dollar PV flotation cost directly to Year-0 CF_0',
      'Whenever bond flotation cost exceeds 1%, because debt flotation always forces perpetual r_e use',
      'Only when preferred stock outweighs common stock on the balance sheet',
      'Flotation adjustments only change the tax shield on depreciation, not capital budgeting',
    ],
    correctIndex: 0,
    explanation:
      'Retained earnings incur zero underwriting fee (r_s, not r_e). Even when external stock is raised, adjusting WACC assumes perpetuity reinvestment; for finite projects, adding the upfront dollar flotation fee to Year-0 outlay is more exact.',
  },

  // ---------- HARD 15e EXPANSION: CAPITAL BUDGETING (q61 - q65) ----------
  {
    id: 'q61',
    topic: 'Capital Budgeting',
    difficulty: 'Calculation',
    question:
      'In 15e Problem 11-22, a project has cash flows [t=0: -$500, t=1: $202, t=2: X (an outflow), t=3: $196, t=4: $350, t=5: $451], WACC = 10%, and MIRR = 14.14%. What is the exact magnitude of the Year-2 cash outflow |X|?',
    formulaLatex: '\\text{PV}_{\\text{Costs}} = 500 + \\frac{|X|}{1.10^2} = \\frac{\\text{TV}_{\\text{Inflows}}}{1.1414^5}',
    options: [
      '$250.01 (TV_inflows = $1,368.78 → PV_Costs = $706.62 → |X| = $206.62 × 1.21)',
      '$206.62 (forgetting to compound PV_2 back forward from t = 0 to t = 2 by 1.10^2)',
      '$296.45 (leaving X inside Terminal Value and compounding X forward by 1.10^3)',
      '$170.76 (dividing $206.62 by 1.10^2 instead of multiplying by 1.10^2)',
    ],
    correctIndex: 0,
    explanation:
      'Positive inflows at t = 1, 3, 4, 5 compound at 10% to TV = 202(1.1)^4 + 196(1.1)^2 + 350(1.1)^1 + 451 = $1,368.78. Then PV_Costs = 1,368.78 / 1.1414^5 = $706.62 → |X|/1.21 = $206.62 → |X| = $250.01.',
  },
  {
    id: 'q62',
    topic: 'Capital Budgeting',
    difficulty: 'Exam Trap',
    question:
      'In 15e Ch 11 Integrated Case 11-24(i) (World’s Fair Pavilion: CF_0 = -$0.8M, CF_1 = +$5.0M, CF_2 = -$5.0M; WACC = 10%), you solve NPV = -$0.39M and MIRR = 5.60%, while Descartes’s sign rule yields TWO IRRs (~25% and ~400%). Should the firm accept this project?',
    formulaLatex: '\\text{NPV} = -0.8 + \\frac{5.0}{1.10} - \\frac{5.0}{1.10^2} = -\\$0.39\\text{M}',
    options: [
      'NO — NPV is -$0.39M (< 0) and MIRR is 5.60% (< 10% WACC); the two IRRs between 25% and 400% only identify the region where borrowing/reinvestment looks artificially good',
      'YES — because BOTH IRRs (25% and 400%) far exceed the 10% WACC',
      'YES — because total undiscounted cash flows sum to -$0.8M + $5M - $5M positive interim',
      'Indeterminate — firms must ignore NPV whenever multiple IRRs appear',
    ],
    correctIndex: 0,
    explanation:
      'For this nonnormal borrowing-plus-decommissioning flow, NPV < 0 at low WACC (10%) and above 400%, only turning positive between 25% and 400%. Both NPV (-$0.39M) and MIRR (5.60% < 10%) correctly say REJECT.',
  },
  {
    id: 'q63',
    topic: 'Capital Budgeting',
    difficulty: 'Calculation',
    question:
      'In 15e Problem 11-23, mutually exclusive Project A = [-$30M, $5M, $10M, $15M, $20M] and Project B = [-$30M, $20M, $10M, $8M, $6M] at WACC = 10%. Which project wins under NPV, and what is the crossover discount rate?',
    formulaLatex: '\\text{NPV}_{A - B}(r_{\\text{cross}}) = 0',
    options: [
      'Project A wins on NPV ($7.74M vs $6.55M), even though B has higher IRR (22.52% vs 19.19%); crossover rate = 13.53%',
      'Project B wins on NPV because its Year-1 $20M inflow beats Project A at all positive rates',
      'Project A wins at all WACCs above 13.53% and B wins below 13.53%',
      'Both projects tie on NPV and MIRR (16.50%) at WACC = 10%',
    ],
    correctIndex: 0,
    explanation:
      'Project A’s back-loaded inflows give it a steeper NPV profile: below the 13.53% crossover rate, NPV_A > NPV_B ($7.74M vs $6.55M at 10%). Above 13.53%, Project B dominates.',
  },
  {
    id: 'q64',
    topic: 'Capital Budgeting',
    difficulty: 'Core',
    question:
      'Why does the IRR method implicitly favor early-paying short projects over large/back-loaded projects when WACC is LOW (below the crossover rate)?',
    options: [
      'IRR assumes interim inflows reinvest at the project’s own high IRR (e.g., 22%), overstating the value of early cash flows compared to realistic reinvestment at WACC (10%)',
      'IRR ignores cash flows occurring after the payback cutoff year',
      'NPV automatically compounds cash flows at the Treasury bill risk-free rate',
      'Depreciation shields count twice under IRR when projects exceed 3 years',
    ],
    correctIndex: 0,
    explanation:
      'Per 15e Sec. 11-4, mathematically discounting at IRR assumes every dollar returned early earns IRR until project end, whereas capital markets realistically offer WACC as the marginal opportunity cost.',
  },
  {
    id: 'q65',
    topic: 'Capital Budgeting',
    difficulty: 'Calculation',
    question:
      'In 15e Problem 11-21, a project costs $1,000 today and pays identical equal annual cash inflows for Years 1 through 10. Its IRR is 16.0% and the firm’s WACC is 8.0%. What is the project’s MIRR?',
    formulaLatex: 'PMT = \\frac{1{,}000}{\\text{PVIFA}(16\\%, 10)}, \\quad \\text{MIRR} = \\left(\\frac{PMT \\times \\text{FVIFA}(8\\%, 10)}{1{,}000}\\right)^{1/10} - 1',
    options: [
      '11.60% (using exact implied annuity PMT = $206.90 compounded at 8% to TV = $2,997.29)',
      '12.00% (taking simple midpoint between 16% IRR and 8% WACC)',
      '16.00% (MIRR always equals IRR when annual cash inflows are level)',
      '8.00% (MIRR collapses to WACC whenever N = 10)',
    ],
    correctIndex: 0,
    explanation:
      'Back out level payment: $1,000 / PVIFA(16%, 10) = $1,000 / 4.833227 = $206.90/yr. Compound those 10 payments at 8% WACC: TV = $206.90 × 14.486562 = $2,997.29 → MIRR = (2,997.29/1,000)^(0.1) - 1 = 11.60%.',
  },

  // ---------- HARD 15e EXPANSION: TAX, FCF & RATIOS (q66 - q70) ----------
  {
    id: 'q66',
    topic: 'Tax, FCF & Ratios',
    difficulty: 'Calculation',
    question:
      'In 15e Problem 12-14 (Overton Clothes, WACC = 13%), 6-year Machine 356-6 costs $356,000 and delivers $102,400/yr after-tax cash flow (NPV_6 = $53,349.10), beating 3-year Machine 171-3 (-$171,000, $85,000/yr). What is Machine 356-6’s Equivalent Annual Annuity (EAA)?',
    formulaLatex: '\\text{EAA}_{356\\text{-}6} = \\frac{\\text{NPV}_6}{\\text{PVIFA}(13\\%, 6)}',
    options: [
      '$13,345.45/yr (using 6-year PVIFA at 13% = 3.99755)',
      '$8,891.52/yr (dividing $53,349.10 naively by 6 years without time value)',
      '$11,521.40/yr (evaluating Overton EAA at simple 10% instead of 13%)',
      '$14,910.20/yr (using 5-year PVIFA by mistake)',
    ],
    correctIndex: 0,
    explanation:
      'Dividing 6-yr NPV $53,349.10 by PVIFA(13%, 6) = 3.997550 converts lump-sum wealth into a constant annual annuity of $13,345.45/yr (beating 171-3’s EAA of $12,674.08/yr).',
  },
  {
    id: 'q67',
    topic: 'Tax, FCF & Ratios',
    difficulty: 'Exam Trap',
    question:
      'A company is analyzing a new plant (15e Ch 12 Sec. 12-2) and compiles three items: (1) $150,000 paid last year for R&D feasibility testing; (2) an idle warehouse owned by the firm that could currently be sold for $420,000 after tax; and (3) $70,000 annual after-tax profit lost on an existing line due to sales cannibalization. Which belong in project FCF?',
    options: [
      'EXCLUDE #1 (sunk cost), INCLUDE -$420,000 at t = 0 (#2 opportunity cost), and INCLUDE -$70,000/yr (#3 externality/cannibalization)',
      'Include ALL three ($150k, $420k, $70k) because every item relates to the division',
      'Include #1 and #3, but exclude #2 because no cash check is written to buy the already-owned warehouse',
      'Exclude #3 cannibalization because existing products fall under a different product manager',
    ],
    correctIndex: 0,
    explanation:
      'Incremental capital budgeting cash flow asks "with vs without the project": prior R&D (#1) is sunk regardless; giving up a $420k after-tax sale (#2) is a real Year-0 opportunity outflow; lost existing-line profits (#3) are a real negative externality.',
  },
  {
    id: 'q68',
    topic: 'Tax, FCF & Ratios',
    difficulty: 'Calculation',
    question:
      'In 15e Replacement Problem 12-20 (Darlington Equipment: WACC = 9%, T = 40%), new machine costs $170,000 with 3-yr MACRS rates [33%, 45%, 15%, 7%] and saves $40,000/yr cash opex. Old machine has remaining straight-line depreciation $8,500/yr (BV = $42,500 today) and could sell for $55,000 today. Find Year-0 and Year-1 incremental cash flows.',
    formulaLatex: 'CF_t = \\Delta\\text{OpSav}(1 - T) + (\\text{Dep}_{\\text{new}, t} - \\text{Dep}_{\\text{old}})T',
    options: [
      'CF_0 = -$120,000 (after $5,000 tax on $12,500 gain) and CF_1 = +$43,040 ($24,000 after-tax opex + $19,040 net dep tax shield)',
      'CF_0 = -$115,000 (ignoring $5,000 gain tax) and CF_1 = +$46,440',
      'CF_0 = -$120,000 and CF_1 = +$24,000 (omitting ΔDep × T tax shield)',
      'CF_0 = -$170,000 and CF_1 = +$43,040 (omitting old machine disposal at t = 0)',
    ],
    correctIndex: 0,
    explanation:
      'Old BV_0 = $85k - 5($8.5k) = $42.5k → Gain = $55k - $42.5k = $12.5k → Tax = $5k → Net old inflow = $50k → CF_0 = -$170k + $50k = -$120,000. Year 1: Dep_new = 0.33($170k) = $56,100; ΔDep = $56,100 - $8,500 = $47,600 → CF_1 = $40,000(0.60) + $47,600(0.40) = $24,000 + $19,040 = $43,040.',
  },
  {
    id: 'q69',
    topic: 'Tax, FCF & Ratios',
    difficulty: 'Calculation',
    question:
      'In 15e DuPont Case 4-24, a firm reports Net Sales = $795.0M, Net Income = $27.0M, Total Assets = $450.0M, and Common Equity = $315.0M (vs Industry ROE = 12.86%, Total Assets Turnover = 3.0×, Profit Margin = 3.0%). Using the 3-factor DuPont equation, what are the firm’s ROE and primary operational bottleneck?',
    formulaLatex: '\\text{ROE} = \\underbrace{\\frac{NI}{\\text{Sales}}}_{\\text{PM}} \\times \\underbrace{\\frac{\\text{Sales}}{\\text{TA}}}_{\\text{TATO}} \\times \\underbrace{\\frac{\\text{TA}}{\\text{Equity}}}_{\\text{EM}}',
    options: [
      'ROE = 8.57% (PM = 3.40%, TATO = 1.77×, EM = 1.43×) — dragged down by weak Asset Turnover (1.77× vs 3.0× industry)',
      'ROE = 6.00% (confusing Return on Assets ROA with Return on Equity ROE)',
      'ROE = 14.30% (using EBITDA $61.5M instead of Net Income $27.0M)',
      'ROE = 8.57% — caused by sub-industry Profit Margin (3.40% < 3.00%)',
    ],
    correctIndex: 0,
    explanation:
      'PM = 27/795 = 3.40% (actually beats 3.0% industry!), TATO = 795/450 = 1.77× (far below 3.0× industry!), Equity Multiplier = 450/315 = 1.43×. Multiplying 3.396% × 1.767 × 1.429 = 8.57%.',
  },
  {
    id: 'q70',
    topic: 'Tax, FCF & Ratios',
    difficulty: 'Exam Trap',
    question:
      'When projecting a 15e Ch 12 capital budgeting cash-flow table (Sec. 12-2), why do you NEVER subtract Interest Expense or Dividends inside annual Project Operating Cash Flows (OCF = EBIT(1 - T) + Dep)?',
    options: [
      'Financing costs are ALREADY embedded inside the WACC discount rate — deducting interest in OCF as well would double-count debt financing cost',
      'Depreciation already shields interest from corporate income taxes automatically',
      'Corporate tax law prohibits deducting interest when accelerated MACRS is used',
      'Interest expense only affects the salvage value at the final termination year',
    ],
    correctIndex: 0,
    explanation:
      'Under Brigham & Houston Ch 3 & Ch 12, WACC blends r_d(1 - T) and r_s across all project cash flows; OCF measures pre-financing asset cash flow EBIT(1 - T) + Dep so NPV cleanly separates investing from financing.',
  },
];
