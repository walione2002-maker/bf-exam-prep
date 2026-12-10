import type { QuizQuestion } from '../../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // TVM (7 questions)
  {
    id: 'q1',
    topic: 'TVM',
    difficulty: 'Core',
    question:
      'An annuity due has the same payment PMT, interest rate I > 0, and number of periods N as an ordinary annuity. How do their Present Values and Future Values compare?',
    options: [
      'Both PVA_due and FVA_due are (1 + I) times larger than the ordinary annuity.',
      'PVA_due is larger by (1 + I), while FVA_due is smaller by (1 + I).',
      'FVA_due is larger by (1 + I), while PVA_due is equal to the ordinary annuity.',
      'They are identical if N > 10.',
    ],
    correctIndex: 0,
    explanation:
      'Every cash flow in an annuity due occurs one period earlier (at t = 0..N-1), so it is discounted 1 fewer period (larger PV) and compounded 1 extra period (larger FV)—both by exactly (1 + I).',
  },
  {
    id: 'q2',
    topic: 'TVM',
    difficulty: 'Exam Trap',
    question:
      'Bank A quotes 8.00% nominal compounded quarterly. What nominal rate compounded monthly gives the exact same Effective Annual Rate (EAR)?',
    formulaLatex: 'EAR_A = \\left(1 + \\frac{0.08}{4}\\right)^4 - 1 = 8.2432\\%',
    options: ['8.24%', '7.95%', '8.00%', '7.88%'],
    correctIndex: 1,
    explanation:
      'Solving (1 + I_NOM/12)^12 = 1.082432 yields I_NOM = 12 × (1.082432^(1/12) - 1) = 7.947% ≈ 7.95%. More frequent compounding requires a LOWER nominal rate to match the same EAR.',
  },
  {
    id: 'q3',
    topic: 'TVM',
    difficulty: 'Calculation',
    question:
      'What is the present value of a perpetuity paying $100 per year if the discount rate doubles from 7% to 14%?',
    options: [
      'Drops by half from $1,428.57 to $714.29.',
      'Drops by 7% from $1,428.57 to $1,328.57.',
      'Doubles from $714.29 to $1,428.57.',
      'Drops to $1,000.00.',
    ],
    correctIndex: 0,
    explanation:
      'PV_Perp = PMT / I. At 7%: $100 / 0.07 = $1,428.57. At 14%: $100 / 0.14 = $714.29 (exactly half).',
  },
  {
    id: 'q4',
    topic: 'TVM',
    difficulty: 'Exam Trap',
    question:
      'A firm’s sales grew from $6M to $12M over 5 years (a 100% total increase). Why is claiming "annual growth = 100% / 5 = 20%" wrong?',
    options: [
      'Because compounding applies growth on top of prior growth; the true CAGR is (2)^(1/5) - 1 = 14.87%.',
      'Because sales growth is always linear, making the true rate 25%.',
      'Because 5 years means 4 intervals, so the rate is 100% / 4 = 25%.',
      'Because inflation doubles the growth rate to 40%.',
    ],
    correctIndex: 0,
    explanation:
      'Problem 4-21: Dividing total percentage growth by N ignores compounding. Solving 6(1+g)^5 = 12 gives g = 2^(1/5) - 1 = 14.87% < 20%.',
  },
  {
    id: 'q5',
    topic: 'TVM',
    difficulty: 'Core',
    question:
      'In a standard 5-year fixed-payment amortized loan, what happens to the interest portion and principal portion of each annual payment over time?',
    options: [
      'Interest expense decreases each year while principal repayment increases each year.',
      'Both interest and principal stay constant every year.',
      'Interest expense increases each year while principal repayment decreases.',
      'Principal is paid first, then all interest in Year 5.',
    ],
    correctIndex: 0,
    explanation:
      'Because each payment shrinks the remaining unpaid loan balance, BegBalance × I shrinks each period, leaving a larger fraction of the fixed PMT to pay down principal.',
  },
  {
    id: 'q6',
    topic: 'TVM',
    difficulty: 'Calculation',
    question:
      'Your uncle deposits $33,872.11 today at 7% annual interest so you can withdraw $10,000/year for 4 years starting at Year 1. How much remains immediately AFTER the first $10,000 withdrawal at Year 1?',
    options: ['$26,243.16', '$23,872.11', '$28,643.16', '$30,000.00'],
    correctIndex: 0,
    explanation:
      'Problem 4-24b: During Year 1 the deposit earns 7% interest: $33,872.11 × 1.07 = $36,243.16. Subtracting the $10,000 withdrawal leaves $26,243.16 (which equals the PV of the remaining 3 withdrawals!).',
  },
  {
    id: 'q7',
    topic: 'TVM',
    difficulty: 'Exam Trap',
    question:
      'Under what condition is the nominal quoted interest rate I_NOM equal to the Effective Annual Rate (EAR) and Periodic Rate (I_PER)?',
    options: [
      'Only when compounding occurs annually (M = 1).',
      'Whenever payments occur at the beginning of each period (Annuity Due).',
      'Whenever cash flows are uneven.',
      'Never; EAR is always strictly greater than I_NOM.',
    ],
    correctIndex: 0,
    explanation:
      'Mini Case (4-i): When M = 1 (annual compounding), I_PER = I_NOM/1 = I_NOM and EAR = (1 + I_NOM)^1 - 1 = I_NOM. Whenever M > 1, EAR > I_NOM > I_PER.',
  },

  // RISK & RETURN (7 questions)
  {
    id: 'q8',
    topic: 'Risk & Return',
    difficulty: 'Core',
    question:
      'According to CAPM, why does an individual stock’s required return depend on Beta rather than its stand-alone standard deviation σ?',
    options: [
      'Well-diversified investors eliminate unsystematic (company-specific) risk, leaving only systematic market risk measured by Beta.',
      'Standard deviation is only valid for Treasury bills.',
      'Beta equals expected return divided by standard deviation.',
      'Company-specific risk cannot be diversified away.',
    ],
    correctIndex: 0,
    explanation:
      'In a large portfolio (~30–40 stocks), diversifiable risk cancels out. Investors are only rewarded for bearing non-diversifiable market risk (Beta).',
  },
  {
    id: 'q9',
    topic: 'Risk & Return',
    difficulty: 'Exam Trap',
    question:
      'Expected inflation jumps by +2 percentage points, while investors’ risk aversion (RP_M) stays unchanged. How does the Security Market Line (SML) change?',
    options: [
      'The entire SML shifts upward in parallel by +2%, increasing r_i equally for all betas.',
      'The SML rotates upward at b = 0, raising high-beta required returns more than low-beta stocks.',
      'The SML stays fixed while stock betas double.',
      'The SML slopes downward.',
    ],
    correctIndex: 0,
    explanation:
      'Higher expected inflation adds +2% to r_RF AND +2% to r_M, leaving the slope RP_M = r_M - r_RF unchanged—a parallel upward shift.',
  },
  {
    id: 'q10',
    topic: 'Risk & Return',
    difficulty: 'Exam Trap',
    question:
      'If investors become significantly MORE risk-averse (holding inflation and r_RF constant), which stock sees the largest increase in required return?',
    options: [
      'A high-beta aggressive stock (b = 1.8) increases much more than a defensive stock (b = 0.5).',
      'Both stocks increase by the exact same percentage points.',
      'A zero-beta stock increases the most.',
      'All stocks experience a decrease in required return.',
    ],
    correctIndex: 0,
    explanation:
      'Increased risk aversion steepens the SML slope RP_M. Since Δr_i = b_i × ΔRP_M, a stock with b = 1.8 increases 3.6× as much as a stock with b = 0.5.',
  },
  {
    id: 'q11',
    topic: 'Risk & Return',
    difficulty: 'Calculation',
    question:
      'Given r_RF = 5%, r_M = 12%, and Stock A has beta = 1.4. If r_M increases to 14% while r_RF stays at 5%, what is Stock A’s new required return?',
    options: ['17.6%', '16.8%', '19.6%', '14.8%'],
    correctIndex: 0,
    explanation:
      'Problem 6-8c(1): New Market Risk Premium RP_M = 14% - 5% = 9%. New r_A = 5% + 1.4(9%) = 17.6%.',
  },
  {
    id: 'q12',
    topic: 'Risk & Return',
    difficulty: 'Core',
    question:
      'When calculating historical standard deviation S from T = 5 annual past returns in Brigham & Ehrhardt 16e (Eq. 6-5 / Excel STDEV), what denominator is used inside the square root?',
    options: ['T - 1 (4)', 'T (5)', 'T + 1 (6)', 'n_i probabilities'],
    correctIndex: 0,
    explanation:
      'Historical sample standard deviation uses T - 1 degrees of freedom to avoid downward bias.',
  },
  {
    id: 'q13',
    topic: 'Risk & Return',
    difficulty: 'Core',
    question:
      'Which behavioral finance bias describes investors putting too much weight on recent prices/events when forecasting future returns?',
    options: ['Anchoring bias', 'Arbitrage pricing', 'Semistrong EMH', 'Coefficient of variation'],
    correctIndex: 0,
    explanation:
      'Anchoring is the human tendency to anchor too closely on recent events; combined with herding (following the crowd) and overconfidence, it fuels market bubbles.',
  },
  {
    id: 'q14',
    topic: 'Risk & Return',
    difficulty: 'Exam Trap',
    question:
      'If a stock’s beta doubles from 0.75 to 1.50 (with r_RF = 6%, RP_M = 5%), what happens to its required return?',
    options: [
      'It rises from 9.75% to 13.50% (its risk premium doubles, NOT its total return).',
      'It doubles from 9.75% to 19.50%.',
      'It stays at 9.75% because r_RF is unchanged.',
      'It rises by 5.00% to 14.75%.',
    ],
    correctIndex: 0,
    explanation:
      'Question 6-5: r_i = 6% + 5%(0.75) = 9.75%. Doubling b to 1.50 doubles the risk premium from 3.75% to 7.50%, giving 6% + 7.50% = 13.50%.',
  },

  // STOCKS & FCF VALUATION (7 questions)
  {
    id: 'q15',
    topic: 'Stocks & FCF',
    difficulty: 'Exam Trap',
    question:
      'In the constant dividend growth formula P_0 = D_1 / (r_s - g_L), if a problem says "The company just paid a dividend of $2.00 yesterday (g = 6%, r_s = 14%)," what belongs in the numerator?',
    options: ['$2.12 (= D_0 × 1.06)', '$2.00 (= D_0)', '$1.89 (= D_0 / 1.06)', '$2.28 (= D_0 × 1.14)'],
    correctIndex: 0,
    explanation:
      '"Just paid" means $2.00 is D_0, NOT D_1. You must multiply by (1 + g) to get D_1 = $2.00 × 1.06 = $2.12.',
  },
  {
    id: 'q16',
    topic: 'Stocks & FCF',
    difficulty: 'Core',
    question:
      'Two investors agree on D_1, constant g_L, and r_s for a stock, but Investor A plans to hold it for 2 years while Investor B plans to hold it for 10 years. How do their intrinsic valuations P_0 compare?',
    options: [
      'Identical; P_0 is independent of holding period because future buyers also price remaining dividends.',
      'Investor B pays more because they collect 8 extra years of dividends.',
      'Investor A pays more because discounting over 2 years loses less value.',
      'Investor B pays less because P_10 is discounted further.',
    ],
    correctIndex: 0,
    explanation:
      'Question 7-2 & Problem 7-22f: Expected selling price P_T equals the PV at t = T of all dividends from T+1 to ∞, so the PV over any holding period collapses to D_1 / (r_s - g_L).',
  },
  {
    id: 'q17',
    topic: 'Stocks & FCF',
    difficulty: 'Calculation',
    question:
      'Watkins Inc. has current FCF_0 = $100,000 growing constantly at 7%, WACC = 11%, nonoperating marketable securities = $325,000, Debt = $1,000,000, $0 preferred, and 50,000 shares. What is intrinsic stock price?',
    options: ['$40.00', '$33.50', '$53.50', '$37.38'],
    correctIndex: 0,
    explanation:
      'Ch 7 ST-3: V_op = 100,000(1.07)/(0.11 - 0.07) = $2,675,000. Total entity = $2,675,000 + $325,000 = $3,000,000. Equity = $3,000,000 - $1,000,000 = $2,000,000 → $40.00/share.',
  },
  {
    id: 'q18',
    topic: 'Stocks & FCF',
    difficulty: 'Exam Trap',
    question:
      'Why does the Corporate FCF Valuation Model discount Free Cash Flows at WACC rather than r_s?',
    options: [
      'Because FCF is available for distribution to ALL investors (debtholders, preferred, and common stockholders), whose blended required return is WACC.',
      'Because WACC is always higher than r_s.',
      'Because WACC ignores corporate taxes.',
      'Because FCF equals dividends paid to common stockholders.',
    ],
    correctIndex: 0,
    explanation:
      'Match cash flows to claimholders: FCF goes to all capital providers → discount at WACC to get V_op, then subtract Debt & Preferred to isolate Common Equity.',
  },
  {
    id: 'q19',
    topic: 'Stocks & FCF',
    difficulty: 'Core',
    question:
      'For a constant-growth stock in equilibrium with r_s = 12% and g_L = 5%, what are its expected dividend yield and expected capital gains yield every year?',
    options: [
      'Dividend yield = 7% and Capital gains yield = 5%.',
      'Dividend yield = 5% and Capital gains yield = 7%.',
      'Both equal 6%.',
      'Dividend yield = 12% and Capital gains yield = 0%.',
    ],
    correctIndex: 0,
    explanation:
      'In constant growth, expected price grows at g_L (so Capital Gains Yield = g_L = 5%), leaving Dividend Yield = r_s - g_L = 12% - 5% = 7%.',
  },
  {
    id: 'q20',
    topic: 'Stocks & FCF',
    difficulty: 'Calculation',
    question:
      'A preferred stock has $50 par value, pays a stated annual dividend of 7% of par, and trades at $40. What is its required rate of return r_ps?',
    options: ['8.75%', '7.00%', '11.67%', '5.00%'],
    correctIndex: 0,
    explanation:
      'Problem 7-17b: D_ps = 0.07 × $50 = $3.50. r_ps = $3.50 / $40 = 8.75%.',
  },
  {
    id: 'q21',
    topic: 'Stocks & FCF',
    difficulty: 'Core',
    question:
      'What happens to a company’s Value of Operations (V_op) if its sales growth rate increases, YET its Return on Invested Capital (ROIC) is LESS than its WACC?',
    options: [
      'Value of operations DECREASES because each new dollar of invested capital destroys value (ROIC < WACC).',
      'Value of operations always increases whenever growth increases.',
      'Value of operations stays exactly constant.',
      'WACC automatically drops below ROIC.',
    ],
    correctIndex: 0,
    explanation:
      'Section 7-9 Value Drivers: Growth only creates value when ROIC > WACC! Growing while earning less than your cost of capital (ROIC < WACC) reduces V_op.',
  },

  // COST OF CAPITAL / WACC (7 questions)
  {
    id: 'q22',
    topic: 'Cost of Capital',
    difficulty: 'Exam Trap',
    question:
      'Which balance sheet items MUST BE EXCLUDED when calculating WACC capital structure weights?',
    options: [
      'Accounts payable and accruals (operating current liabilities).',
      'Long-term bonds and permanent notes payable.',
      'Preferred stock.',
      'Market value of common equity.',
    ],
    correctIndex: 0,
    explanation:
      'Section 9-2: Accounts payable and accruals arise from operating decisions (already reflected in NOWC and FCF), NOT from investor-supplied financing.',
  },
  {
    id: 'q23',
    topic: 'Cost of Capital',
    difficulty: 'Core',
    question:
      'Why is there a cost (r_s) associated with using internal retained earnings instead of treating them as "free" money?',
    options: [
      'Opportunity cost: stockholders could invest those funds elsewhere at similar risk to earn r_s.',
      'Retained earnings incur 10% underwriting flotation fees.',
      'The IRS taxes retained earnings twice each year.',
      'Retained earnings carry a contractual coupon rate.',
    ],
    correctIndex: 0,
    explanation:
      'If management retains earnings rather than paying dividends, shareholders lose the opportunity to earn r_s on equivalent-risk stocks—so reinvested earnings must earn at least r_s.',
  },
  {
    id: 'q24',
    topic: 'Cost of Capital',
    difficulty: 'Exam Trap',
    question:
      'Suppose a firm has existing 11% coupon bonds trading at a YTM of 8.4%, and its marginal tax rate is 25% (21% federal + 4% state). What is its after-tax cost of debt for WACC?',
    options: ['6.30%', '8.25%', '8.40%', '11.00%'],
    correctIndex: 0,
    explanation:
      'Problem 9-2: Always use current marginal YTM (8.4%), NOT the historical coupon rate (11%). After-tax cost = 8.4%(1 - 0.25) = 6.30%.',
  },
  {
    id: 'q25',
    topic: 'Cost of Capital',
    difficulty: 'Calculation',
    question:
      'Burnwood Tech issues preferred stock at a market price of $70, paying an annual dividend of 6% on a $60 par value, with 5% flotation costs. What is r_ps?',
    options: ['5.41%', '5.14%', '6.00%', '6.32%'],
    correctIndex: 0,
    explanation:
      'Problem 9-4: D_ps = 6% × $60 par = $3.60! Net issue price = $70(1 - 0.05) = $66.50. r_ps = $3.60 / $66.50 = 5.41%.',
  },
  {
    id: 'q26',
    topic: 'Cost of Capital',
    difficulty: 'Exam Trap',
    question:
      'Jana’s preferred stock is riskier to investors than its debt, yet the preferred stock’s market yield is LOWER than the YTM on Jana’s debt. Why is this possible (and NOT a mistake)?',
    options: [
      'Corporate investors own most preferred stock because 50% of intercorporate dividends are excluded from taxes (10.5% effective tax under TCJA vs 21% on bond interest), bidding up preferred prices and lowering pre-tax yields.',
      'Preferred dividends are tax-deductible for the issuer.',
      'Preferred stock has shorter maturity than debt.',
      'Preferred stock has a higher beta than common stock.',
    ],
    correctIndex: 0,
    explanation:
      'Chapter 9 Mini Case c(2) + Ch 2 TCJA: Corporations receive a 50% dividend exclusion (10.5% effective tax vs 21% on interest), so corporations accept lower pre-tax yields on preferred stock.',
  },
  {
    id: 'q27',
    topic: 'Cost of Capital',
    difficulty: 'Calculation',
    question:
      'David Ortiz Motors has a target capital structure of 40% debt and 60% equity, bond YTM = 9%, tax rate T = 25%, and WACC = 9.9%. What is its cost of equity r_s?',
    options: ['12.00%', '10.50%', '11.40%', '13.50%'],
    correctIndex: 0,
    explanation:
      'Problem 9-8: 9.9% = 0.40(9%)(1 - 0.25) + 0.60(r_s) = 2.7% + 0.60(r_s) → 0.60(r_s) = 7.2% → r_s = 12.00%.',
  },
  {
    id: 'q28',
    topic: 'Cost of Capital',
    difficulty: 'Core',
    question:
      'Which method estimates a division’s beta by finding publicly traded single-business firms in that same industry and averaging their betas?',
    options: ['Pure Play Method', 'Retention Growth Method', 'Replacement Chain Method', 'Gordon DCF Method'],
    correctIndex: 0,
    explanation:
      'Section 9-11: The Pure Play method identifies comparable single-product public companies to estimate a division’s proxy beta.',
  },

  // CAPITAL BUDGETING (7 questions)
  {
    id: 'q29',
    topic: 'Capital Budgeting',
    difficulty: 'Core',
    question:
      'When two projects are INDEPENDENT with normal cash flows, when can NPV and IRR give different accept/reject recommendations?',
    options: [
      'Never; for normal independent projects, NPV > 0 if and only if IRR > WACC.',
      'Whenever WACC is below the crossover rate.',
      'Whenever one project has a larger initial outlay.',
      'Whenever the projects have different payback periods.',
    ],
    correctIndex: 0,
    explanation:
      'Conflicts between NPV and IRR only happen for MUTUALLY EXCLUSIVE projects (when WACC < Crossover Rate) or nonnormal cash flows.',
  },
  {
    id: 'q30',
    topic: 'Capital Budgeting',
    difficulty: 'Exam Trap',
    question:
      'Why do NPV and IRR conflict when evaluating two mutually exclusive projects below their crossover rate?',
    options: [
      'NPV assumes intermediate cash flows are reinvested at WACC, whereas IRR assumes reinvestment at the project’s own IRR.',
      'NPV ignores cash flows after Year 3.',
      'IRR discounts Year 0 twice.',
      'Crossover rate only affects independent projects.',
    ],
    correctIndex: 0,
    explanation:
      'Reinvestment at WACC is realistic because the firm can always raise/replace capital at WACC; IRR overvalues early cash flows when IRR > WACC.',
  },
  {
    id: 'q31',
    topic: 'Capital Budgeting',
    difficulty: 'Calculation',
    question:
      'Project A costs $40,000 and pays $9,000/year for 7 years at 11% WACC (NPV = $2,409.77). What is Project A’s Profitability Index (PI)?',
    options: ['1.06', '0.94', '1.11', '1.25'],
    correctIndex: 0,
    explanation:
      'Problem 10-4: PV of future cash flows = $40,000 + $2,409.77 = $42,409.77. PI = $42,409.77 / $40,000 = 1.06.',
  },
  {
    id: 'q32',
    topic: 'Capital Budgeting',
    difficulty: 'Core',
    question:
      'How many real IRRs can a nonnormal project have if its cash flows are [-$800k, +$5.0M, -$5.0M]?',
    options: [
      'Two IRRs (25% and 400%) because cash flows change sign twice; use NPV & MIRR instead.',
      'Exactly one IRR at 25%.',
      'Zero IRRs because NPV is negative.',
      'Three IRRs (one for each year).',
    ],
    correctIndex: 0,
    explanation:
      'Mini Case j: Two sign changes (- → + → -) produce two positive real roots (25% and 400%). Always evaluate using NPV and MIRR.',
  },
  {
    id: 'q33',
    topic: 'Capital Budgeting',
    difficulty: 'Exam Trap',
    question:
      'Project S and Project L have equal initial outlays ($10,000) and equal 4-year lives. If WACC is BELOW their crossover rate, which metric is guaranteed to agree with NPV while IRR disagrees?',
    options: ['MIRR', 'Regular Payback', 'Discounted Payback', 'Accounting Rate of Return'],
    correctIndex: 0,
    explanation:
      'Ch 10 ST-1d & Sec 10-5: For mutually exclusive projects of equal scale and equal life, MIRR always ranks identically to NPV because both compound inflows at WACC.',
  },
  {
    id: 'q34',
    topic: 'Capital Budgeting',
    difficulty: 'Core',
    question:
      'When evaluating two repeatable mutually exclusive machines with 3-year vs. 6-year lives, which two methods adjust fairly for unequal lives?',
    options: [
      'Replacement Chain (Common Life) and Equivalent Annual Annuity (EAA).',
      'Regular Payback and Profitability Index.',
      'IRR and Discounted Payback.',
      'Raw 3-year NPV vs. Raw 6-year NPV.',
    ],
    correctIndex: 0,
    explanation:
      'Section 10-9a: When repeatable projects have different lives, extend the shorter project via Replacement Chain or compare Equivalent Annual Annuities (EAA = NPV / PVIFA).',
  },
  {
    id: 'q35',
    topic: 'Capital Budgeting',
    difficulty: 'Core',
    question:
      'Why does a long-term project (most cash flows in Years 5–10) have a much steeper NPV profile than a short-term project?',
    options: [
      'Distant cash flows are raised to higher powers (1 + r)^t, making their PV far more sensitive to changes in the discount rate r.',
      'Long-term projects always have larger Year-0 outlays.',
      'Short-term projects ignore WACC.',
      'Long-term projects have negative depreciation.',
    ],
    correctIndex: 0,
    explanation:
      'Question 10-3: Discounting by (1 + r)^t magnifies discount rate sensitivity for larger t, creating a steeper downward slope on the NPV profile.',
  },

  // TCJA & FCF RULES (5 questions)
  {
    id: 'q36',
    topic: 'TCJA & FCF Rules',
    difficulty: 'Core',
    question:
      'Under the 2017 Tax Cuts and Jobs Act (TCJA) in Brigham & Ehrhardt 16e, what is the federal corporate income tax rate?',
    options: [
      'Flat 21% on all corporate taxable income (with corporate AMT eliminated).',
      'Progressive brackets peaking at 35% above $18.33M.',
      'Flat 15% on manufacturing firms and 39% on services.',
      '28% plus 5% AMT.',
    ],
    correctIndex: 0,
    explanation:
      'Section 2-9a: The 2017 TCJA replaced progressive corporate brackets with a flat 21% federal corporate tax rate and eliminated the corporate AMT.',
  },
  {
    id: 'q37',
    topic: 'TCJA & FCF Rules',
    difficulty: 'Exam Trap',
    question:
      'Under 2017 TCJA rules, what is the limit on corporate Net Operating Loss (NOL) carryforwards and carrybacks?',
    options: [
      'No carrybacks; prior NOLs carry forward indefinitely to offset up to 80% of current taxable income.',
      '2-year carryback and 100% carryforward for 20 years.',
      '5-year carryback and 50% carryforward.',
      'Losses expire completely after 1 year.',
    ],
    correctIndex: 0,
    explanation:
      'Section 2-9c: TCJA eliminated 2-year loss carrybacks and allows indefinite carryforwards capped at 80% of current-year taxable income.',
  },
  {
    id: 'q38',
    topic: 'TCJA & FCF Rules',
    difficulty: 'Calculation',
    question:
      'Corporation X owns 10% of Corporation Y and receives $1,000,000 in dividends from Y. Under TCJA (50% exclusion, 21% corporate tax), how much tax does X pay on these dividends?',
    options: ['$105,000 (10.5% effective rate)', '$210,000 (21% effective rate)', '$63,000 (6.3% effective rate)', '$0'],
    correctIndex: 0,
    explanation:
      'Section 2-9d & Problem 2-11: Taxable dividends = $1,000,000 × (1 - 0.50) = $500,000. Tax = 21% × $500,000 = $105,000.',
  },
  {
    id: 'q39',
    topic: 'TCJA & FCF Rules',
    difficulty: 'Exam Trap',
    question:
      'How does the 2017 TCJA cap corporate interest deductions (for firms above the $25M revenue threshold)?',
    options: [
      '30% of EBITDA for 2018–2021, and 30% of EBIT for 2022 and beyond (excess carried forward).',
      '10% of Total Assets indefinitely.',
      '50% of Net Income only.',
      'Interest deductions were completely repealed.',
    ],
    correctIndex: 0,
    explanation:
      'Section 2-9b: Deductible interest is limited to 30% of EBITDA (2018–2021) and 30% of EBIT (2022+), with unused interest carried forward.',
  },
  {
    id: 'q40',
    topic: 'TCJA & FCF Rules',
    difficulty: 'Exam Trap',
    question:
      'When calculating Net Operating Working Capital (NOWC), which pair of items must be EXCLUDED?',
    options: [
      'Short-Term Investments (nonoperating current asset) and Notes Payable (investor-supplied financing).',
      'Accounts Receivable and Accounts Payable.',
      'Inventories and Accruals.',
      'Operating Cash and Inventories.',
    ],
    correctIndex: 0,
    explanation:
      'Section 2-7: NOWC = Operating Current Assets (Cash + AR + Inv) - Operating Current Liabilities (AP + Accruals). Exclude Short-Term Investments and Notes Payable.',
  },
];
