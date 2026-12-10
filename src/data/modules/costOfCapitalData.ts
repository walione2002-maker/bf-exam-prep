import type { ModuleSectionContent } from '../../types';

export const costOfCapitalData: ModuleSectionContent = {
  id: 'cost-of-capital',
  overview:
    'The Cost of Capital (Syllabus Ch 10 · Brigham & Ehrhardt 16e Ch 9) determines the Weighted Average Cost of Capital (WACC)—the exact hurdle rate for discounting corporate FCFs and capital budgeting projects. Master target market-value weights (excluding AP & accruals), after-tax debt rd(1 - T), preferred stock with flotation, and the 3 ways to estimate cost of common equity.',
  learningGoals: [
    'Compute investor-supplied target market-value weights (w_d, w_std, w_ps, w_s) and explain why Accounts Payable and Accruals are excluded.',
    'Calculate after-tax cost of debt r_d(1 - T) using marginal yield to maturity (YTM) and the marginal corporate tax rate (21% federal TCJA / 25% federal+state).',
    'Estimate cost of preferred stock r_ps = D_ps / [P_ps(1 - F)] and cost of common stock r_s via CAPM, DCF (D_1/P_0 + g), Retention Growth g = (1 - Payout)(ROE), and Own-Bond-Yield + Risk Premium.',
    'Adjust for new external equity flotation costs (r_e) and adjust WACC for divisional/project risk (Pure Play & Accounting Beta).',
  ],
  analogy: {
    title: 'Your Restaurant’s Blended Funding Cost — And Why Free Supplier Credit Doesn’t Count',
    headline: 'You blend the after-tax bank loan rate, silent partner preferred payout, and common owners’ required return.',
    paragraphs: [
      'Imagine financing a restaurant using 30% bank debt at 8% pre-tax, 10% preferred investors at 9%, and 60% common equity owners requiring 13%. Because the tax authority lets you deduct interest at T = 21%, Uncle Sam absorbs 21% of the bank’s interest—dropping your effective debt cost to 8%(1 - 0.21) = 6.32%.',
      'What about your vegetable supplier who lets you pay in 30 days (Accounts Payable) or unpaid staff wages (Accruals)? Those are operating decisions already subtracted inside Free Cash Flow—never investor-supplied capital in WACC!',
    ],
    takeaway:
      'Use MARGINAL (current market) costs and TARGET market-value weights—never historical coupon rates, never book values, and never Accounts Payable or Accruals.',
  },
  keyFormulas: [
    {
      label: 'Weighted Average Cost of Capital (WACC)',
      latex: '\\text{WACC} = w_d r_d(1 - T) + w_{std} r_{std}(1 - T) + w_{ps} r_{ps} + w_s r_s',
      note: 'Weights sum to 1.0 across investor-supplied capital only (exclude AP & accruals)',
    },
    {
      label: 'After-Tax Debt & Preferred Stock (with Flotation)',
      latex: 'r_{d,\\text{AT}} = r_d(1 - T) \\qquad r_{ps} = \\frac{D_{ps}}{P_{ps}(1 - F)}',
      note: '2017 TCJA federal tax = 21% (many 16e problems add 4% state = 25%)',
    },
    {
      label: 'Three Methods for Cost of Common Equity r_s',
      latex: 'r_s = r_{RF} + b_i(RP_M) \\quad \\Big| \\quad r_s = \\frac{D_1}{P_0} + g_L \\quad \\Big| \\quad r_s = r_d + RP_{\\text{judgmental}}',
      note: 'CAPM, Dividend Growth (DCF) with g = (1 - POR)(ROE), and Own-Bond-Yield + 3–5%',
    },
    {
      label: 'New External Common Stock (Flotation Cost F)',
      latex: 'r_e = \\frac{D_1}{P_0(1 - F)} + g_L',
      note: 'Flotation adjustment is only applied if issuing NEW external stock',
    },
  ],
  mentalModelTitle: 'WACC Component Rules & Common Mistakes',
  mentalModelPoints: [
    {
      title: '1. Weights Rule — Market Value Target Weights, NO Accounts Payable/Accruals',
      detail:
        'Only interest-bearing debt (notes payable if permanent + long-term debt), preferred stock, and common equity belong in WACC. Market value of debt = (Bonds × Market Price per Bond); Market value of equity = (Shares × P_0). Never include Retained Earnings separately—stock price already reflects both common stock and retained earnings!',
      formulaLatex: 'V_{\\text{investor}} = D_{\\text{mkt}} + PS_{\\text{mkt}} + (n_{\\text{shares}} \\times P_0)',
    },
    {
      title: '2. Debt Cost — Current YTM (Not Historical Coupon) Times (1 - T)',
      detail:
        'If existing bonds have an 11% historical coupon but currently trade at an 8.4% YTM, new debt costs 8.4% before taxes! For semiannual bonds, compute the nominal YTM (2 × semiannual rate) and multiply by (1 - T). Note: Under 2017 TCJA, the federal corporate tax rate is a flat 21% (Brigham & Ehrhardt 16e uses 21% federal or 25% federal+state where specified).',
      formulaLatex: 'r_{d,\\text{AT}} = \\text{YTM}_{\\text{nominal}} \\times (1 - T)',
    },
    {
      title: '3. Preferred Stock — Adjust for Flotation Cost F (No Tax Shield!)',
      detail:
        'Preferred dividends are NOT tax-deductible, so NEVER multiply r_ps by (1 - T). Always subtract flotation costs from the offering price: r_ps = D_ps / [P_ps(1 - F)].',
      formulaLatex: 'r_{ps} = \\frac{D_{ps}}{P_{ps}(1 - F)}',
    },
    {
      title: '4. Retained Earnings Have an Opportunity Cost (r_s)',
      detail:
        'Reinvested earnings are NOT free capital! Stockholders could have received those earnings as dividends and earned r_s elsewhere. So internal equity costs r_s; external new stock issues cost r_e = D_1/[P_0(1 - F)] + g_L because of underwriting fees.',
      formulaLatex: 'g = (1 - \\text{Payout Ratio}) \\times ROE = b_{\\text{retention}} \\times ROE',
    },
    {
      title: '5. Divisional & Project Cost of Capital',
      detail:
        'Using one company-wide WACC for every division causes the firm to reject safe low-risk projects and accept dangerous high-risk projects! Use the Pure Play method (peer firms’ betas) or Accounting Beta for risky divisions.',
    },
  ],
  conceptSections: [
    {
      id: 'coc-c1',
      number: '01',
      title: 'Investor-Supplied Target Market-Value Weights (Why AP & Accruals Are Excluded)',
      subtitle: 'Building the capital-structure pie correctly: market values only, target weights, and zero operating liabilities.',
      intuition: [
        'Imagine you are buying a delivery business funded by three distinct groups who want a percentage return on their money: bondholders, preferred stockholders, and common equity owners. To figure out your blended minimum hurdle rate—the Weighted Average Cost of Capital (WACC)—you multiply what each group charges by the fraction of total funding they provide.',
        'So why do students constantly trip on Accounts Payable and Accruals? Because when your supplier gives you 30 days of free trade credit on flour or employees work two weeks before payday, those items came automatically from daily operations—and were ALREADY subtracted when calculating Net Operating Working Capital (NOWC) and Free Cash Flow! Nobody wrote a financing check with an explicit required return.',
        'Second golden rule: ALWAYS weight capital sources by their CURRENT MARKET VALUES (or management’s target weights), NEVER balance-sheet accounting book values! Common stock carried at $10M par + $30M book retained earnings might easily trade in the stock market for $76M—and note that market capitalization (Shares × P_0) ALREADY captures both Common Stock and Retained Earnings combined!',
      ],
      formulaLatex: '\\text{WACC} = w_d r_d(1 - T) + w_{std} r_{std}(1 - T) + w_{ps} r_{ps} + w_s r_s \\qquad w_d + w_{std} + w_{ps} + w_s = 1.00',
      formulaNote: 'Sum weights strictly across permanent interest-bearing debt, preferred stock, and market common equity',
      symbolLegend: [
        { symbol: 'w_d, w_std', meaning: 'Target market-value weights of long-term debt & permanent short-term notes payable' },
        { symbol: 'w_ps, w_s', meaning: 'Target market-value weights of preferred stock & common equity' },
        { symbol: 'Market Equity', meaning: 'Common Shares Outstanding × Current Price P_0 (never add book Retained Earnings!)' },
      ],
      deepExplanation: [
        'Follow this strict inclusion checklist whenever an exam hands you a full balance sheet: (1) Include Notes Payable ONLY if explicitly stated as permanent short-term financing (NOT temporary seasonal loans); (2) Include Long-Term Debt using (Number of Bonds × Market Price per Bond); (3) Include Preferred Stock using (Preferred Shares × Market Price P_ps); (4) Include Common Equity using (Common Shares × P_0).',
        'Leave OUT Accounts Payable and Accruals 100% of the time! And never list Retained Earnings separately—stock price P_0 reflects stockholders’ total ownership claim on both contributed capital and reinvested earnings.',
        'Note the hierarchy between actual vs. target weights: if management specifies a target capital structure (e.g., 30% debt, 5% preferred, 65% equity) even while book balance sheet weights differ (e.g., 50% / 8.3% / 41.7%), ALWAYS use the TARGET weights in WACC!',
      ],
      walkthrough: {
        title: 'Building Market-Value Weights From a Full Balance Sheet',
        sourceRef: 'Brigham & Ehrhardt 16e · Prob 9-16 Weight Check',
        scenario: 'A firm’s balance sheet shows Current Liabilities (AP/Accruals) = $20M, permanent Bank Notes Payable = $10M (10% rate), 30,000 Bonds ($1,000 par) trading at $659.46 each, and 1,000,000 common shares trading at $60/share (plus $39M book Retained Earnings). Compute total investor capital and market weights.',
        steps: [
          {
            label: 'Step 1: Exclude AP/Accruals & Book Retained Earnings; Value Each Capital Source at Market',
            detail: 'Notes Payable = $10.00M; L-T Bonds = 30,000 × $659.46 = $19.7837M; Common Equity = 1,000,000 × $60 = $60.00M.',
            formulaLatex: 'V_{\\text{total}} = \\$10.00\\text{M} + \\$19.7837\\text{M} + \\$60.00\\text{M} = \\$89.7837\\text{M}',
          },
          {
            label: 'Step 2: Divide Each Market Value by $89.7837M',
            detail: 'Compute exact weights summing cleanly to 100.00%.',
            formulaLatex: 'w_{std} = 11.14\\%, \\quad w_d = 22.03\\%, \\quad w_s = 66.83\\%',
          },
        ],
        finalAnswer: 'Total Market Capital = $89.78M · Weights: 11.14% STD / 22.03% LTD / 66.83% Equity',
      },
      commonMistake: {
        trap: 'Including Accounts Payable & Accruals, OR adding book Retained Earnings to Market Cap',
        whyWrong: 'Both bloat the denominator and shrink WACC artificially, causing the firm to accept bad value-destroying capital projects.',
        howToAvoid: 'Draw a quick 2-column filter: "Investor-Supplied?" Put a check next to Debt/Pref/Common Market Cap and cross out AP, Accruals, and Book Retained Earnings.',
      },
      practice: {
        mcq: {
          id: 'coc_c1_mcq',
          question: 'When calculating a company’s Weighted Average Cost of Capital (WACC), why are Accounts Payable and Accruals excluded from the capital structure weights?',
          options: [
            'Because Accounts Payable carry a tax rate higher than 21%',
            'Because AP and accruals are spontaneous operating liabilities already subtracted in NOWC / Free Cash Flow—not investor-supplied funds',
            'Because Accounts Payable always mature after 30 years',
            'Because their market value exceeds common equity',
          ],
          correctIndex: 1,
          explanation: 'Free Cash Flow already nets out changes in Accounts Payable and Accruals inside NOWC. Therefore, WACC weights ONLY investor-supplied capital (interest-bearing debt, preferred stock, and common equity).',
        },
        numerical: {
          id: 'coc_c1_num',
          title: 'Problem 9-7 · Shi Import-Export Target vs. Book Weights WACC',
          sourceRef: '16e Problem 9-7',
          difficulty: 'Core',
          marks: 6,
          prompt: 'Shi Import-Export’s balance sheet shows $300M book debt, $50M preferred stock, and $250M common equity. However, Shi’s optimal TARGET capital structure is 30% debt, 5% preferred stock, and 65% common equity. Given marginal tax rate T = 25%, pre-tax debt cost r_d = 6.0%, r_ps = 5.8%, and r_s = 12.0%, compute Shi’s WACC (%).',
          parts: [
            { id: 'wacc', label: 'Shi Import-Export WACC (%)', unit: '%', expected: 9.44, tolerance: 0.05, decimals: 2 },
          ],
          hints: [
            'Use the TARGET weights (0.30, 0.05, 0.65)—ignore the legacy book balance sheet numbers ($300M / $50M / $250M)!',
            'Apply (1 - 0.25) = 0.75 ONLY to the debt term: 0.30 × 6.0% × 0.75 = 1.35%.',
          ],
          solutionSteps: [
            {
              label: 'Select Target Weights & Apply Debt Tax Shield',
              detail: 'After-tax cost of debt = 6.0%(1 - 0.25) = 4.50%. Preferred (5.8%) and equity (12.0%) receive NO tax adjustment.',
              formulaLatex: '\\text{WACC} = 0.30(6.0\\%)(0.75) + 0.05(5.8\\%) + 0.65(12.0\\%)',
            },
            {
              label: 'Sum Weighted Terms',
              detail: '1.35% + 0.29% + 7.80% = 9.44%.',
              formulaLatex: '\\text{WACC} = 1.35\\% + 0.29\\% + 7.80\\% = 9.44\\%',
            },
          ],
        },
      },
    },
    {
      id: 'coc-c2',
      number: '02',
      title: 'Before-Tax Debt Yield (YTM) & After-Tax Cost of Debt r_d(1 - T)',
      subtitle: 'Why marginal YTM replaces old coupons, semiannual YTMs must be doubled, and interest creates a tax shield.',
      intuition: [
        'Suppose your company issued 11% coupon bonds ten years ago, yet today similar bonds sell at a Yield to Maturity (YTM) of 8.4%. Which rate belongs in WACC? 8.4%! Why? Because WACC measures the cost of raising a NEW dollar of capital today for new projects—not what you paid historically in 2016.',
        'Even better: unlike dividends, interest paid to bondholders is tax-deductible under the tax code. Suppose your marginal tax rate is 21% under TCJA (or 25% federal-plus-state in many 16e problems). Every $1.00 of interest paid trims taxable income by $1.00, cutting your tax check by $0.21 (or $0.25)—so Uncle Sam effectively subsidizes the interest, dropping true after-tax debt cost to r_d(1 - T)!',
        'For semiannual bonds (the majority of U.S. corporate bonds), solving the semiannual bond price formula with N = 2 × Years and C = Coupon / 2 gives the 6-month periodic rate r_semi (via Approx YTM = [C + (Par − P₀)/N] / [(Par + P₀)/2], refined by 2-rate linear interpolation). Always multiply that periodic rate by 2 to get nominal annual r_d BEFORE multiplying by (1 - T)!',
      ],
      formulaLatex: 'r_{d,\\text{After-Tax}} = r_d(1 - T) \\qquad r_d = 2 \\times r_{\\text{semiannual}} \\qquad P_{\\text{net}} = M_{\\text{issue}}(1 - F)',
      formulaNote: 'Note under 2017 TCJA: federal tax = flat 21% (16e Ch 9 problems state either 21% federal or 25% federal+state); apply flotation to bond proceeds if F exceeds de minimis',
      symbolLegend: [
        { symbol: 'r_d', meaning: 'Marginal pre-tax YTM on the firm’s debt (NOT old coupon rate!)' },
        { symbol: 'T', meaning: 'Marginal corporate tax rate applied to new financing' },
        { symbol: 'F', meaning: 'Underwriting flotation percentage deducted from issue proceeds if material' },
      ],
      deepExplanation: [
        'Keep the two ways debt flotation enters clean: most corporate debt is placed privately with negligible flotation costs, so you ignore F. When a problem explicitly charges significant bond flotation costs F (e.g., 2% or 10% in Problem 9-14), reduce the issuer’s net proceeds at t = 0 to PV_net = Price(1 - F), solve the bond YTM formula for the pre-tax effective rate r_d* (via Approximate YTM + linear interpolation), and THEN multiply by (1 - T)!',
        'Notice what happens under the 2017 TCJA rate cut from 35% to 21% (or 25% combined): lowering the corporate tax rate reduces the tax shield (1 - T rises from 0.65 to 0.79), which slightly raises after-tax debt cost r_d(1 - T) for identical pre-tax yields.',
      ],
      walkthrough: {
        title: 'Computing Marginal Pre-Tax Bond YTM & Applying Flotation Adjustment',
        sourceRef: 'Brigham & Ehrhardt 16e · Prob 9-14',
        scenario: 'A company issues new 20-year, $1,000 par bonds with a 9% annual coupon at par ($1,000), facing T = 25% marginal tax. Find after-tax cost of debt if flotation cost F is (a) 2% vs. (b) 10%.',
        steps: [
          {
            label: 'Step 1: With 2% Flotation (Net Issue Proceeds = $980)',
            detail: 'Solve 980 = 90×[1−(1+r_d)^(-20)]/r_d + 1000/(1+r_d)^20: Approx r_d ≈ [90+(1000−980)/20]/[(1000+980)/2] = 9.19%, interpolating 9.0%–9.5% gives exact pre-tax r_d = 9.2229%, then multiply by (1 - 0.25).',
            formulaLatex: 'r_{d,\\text{AT}}(2\\%) = 9.2229\\% \\times 0.75 = 6.92\\%\\; (6.91\\%\\text{ linear approx})',
          },
          {
            label: 'Step 2: With 10% Flotation (Net Issue Proceeds = $900)',
            detail: 'Solve 900 = 90×[1−(1+r_d*)^(-20)]/r_d* + 1000/(1+r_d*)^20: Approx YTM = 10.00%; testing 10% ($914.86) and 10.5% ($876.54) interpolates 10% + [(914.86−900)/(914.86−876.54)]×0.5% = 10.19% (exact 10.181%), then multiply by 0.75.',
            formulaLatex: 'r_{d,\\text{AT}}(10\\%) = 10.181\\% \\times 0.75 = 7.64\\%',
          },
        ],
        finalAnswer: '2% flotation → 6.92% after-tax · 10% flotation → 7.64% after-tax',
        manualFormula: 'Approx r_d* = [90+(1000−900)/20]/950 = 10.00% → test 10% ($914.86) & 10.5% ($876.54) → pre-tax r_d* = 10.181% × 0.75 = 7.64%',
      },
      commonMistake: {
        trap: 'Using the old coupon rate printed on the bond instead of current Yield to Maturity (YTM)',
        whyWrong: 'Old coupons reflect past economic conditions when the bond was printed—new debt issued today must offer investors today’s prevailing YTM.',
        howToAvoid: 'Always scan for "yield to maturity," "currently sells at," or "new bonds would yield" and solve YTM if only bond price is given.',
      },
      practice: {
        mcq: {
          id: 'coc_c2_mcq',
          question: 'A company’s existing 20-year bonds carry an 11% annual coupon rate, but market yields fell so the bonds currently sell above par at an 8.4% YTM. What pre-tax cost of debt belongs in WACC?',
          options: [
            '11.0%, because the firm still pays 11% coupon checks every year',
            '8.4%, because new debt raised to fund new projects costs today’s marginal market yield',
            '9.7%, the midpoint between coupon and YTM',
            'Cannot be found without knowing book value of debt',
          ],
          correctIndex: 1,
          explanation: 'WACC is a MARGINAL cost of NEW capital raised today. Historical coupons are sunk; investors will lend today at the current YTM (8.4%).',
        },
        numerical: {
          id: 'coc_c2_num',
          title: 'Problems 9-2 & 9-14b · Marginal After-Tax Debt & Flotation Check',
          sourceRef: '16e Problems 9-2 & 9-14',
          difficulty: 'Core',
          marks: 6,
          prompt: 'Part A (9-2): LL Inc.’s outstanding 11% coupon bonds currently have a YTM of 8.4%, and new debt would issue at par at that same YTM. With T = 25%, what is LL’s after-tax cost of debt (%)?\nPart B (9-14b): A firm issues 20-year, 9% annual coupon, $1,000 par bonds at par, paying 10% flotation costs (net proceeds = $900), with T = 25%. Compute its after-tax cost of debt (%).',
          parts: [
            { id: 'll', label: 'A. LL Inc. after-tax cost of debt (%)', unit: '%', expected: 6.3, tolerance: 0.05, decimals: 2 },
            { id: 'fl10', label: 'B. 10%-flotation bond after-tax cost (%)', unit: '%', expected: 7.64, tolerance: 0.08, decimals: 2 },
          ],
          hints: [
            'Part A: Ignore the 11% historical coupon! Compute 8.4% × (1 - 0.25).',
            'Part B: Set net proceeds 900 = 90×PVIFA(r_d*, 20) + 1000/(1+r_d*)^20 → solve via Approx YTM (10.00%) + interpolation for r_d* = 10.18%, then multiply by (1 - 0.25).',
          ],
          manualFormula: 'Approx r_d* = (90+5)/950 = 10.00% → interpolate r_d* = 10.181% × 0.75 = 7.64%',
          solutionSteps: [
            {
              label: 'Part A: After-Tax Marginal YTM',
              detail: 'Apply 25% tax shield directly to current 8.4% YTM.',
              formulaLatex: 'r_d(1 - T) = 8.4\\%(1 - 0.25) = 6.30\\%',
            },
            {
              label: 'Part B: Solve Pre-Tax YTM on Net Proceeds ($900), Then Tax Shield',
              detail: 'Testing 10% ($914.86) and 10.5% ($876.54) interpolates pre-tax r_d* ≈ 10.1813%, multiplied by (1 - 0.25) = 7.636%.',
              formulaLatex: 'r_{d,\\text{AT}} = 10.181\\%(0.75) = 7.64\\%',
            },
          ],
        },
      },
    },
    {
      id: 'coc-c3',
      number: '03',
      title: 'Cost of Preferred Stock With Flotation Cost (Zero Tax Shield)',
      subtitle: 'Calculating r_ps = D_ps / [P_ps(1 - F)]—and why (1 - T) NEVER touches preferred dividends.',
      intuition: [
        'Preferred stock sits between debt and common stock on the balance sheet—and has one super clean WACC rule. Unlike interest paid to bondholders, preferred dividends are paid OUT OF after-tax net income and give the issuing corporation ZERO tax deduction! That means you NEVER multiply r_ps by (1 - T).',
        'Why do we almost always include flotation costs F on preferred stock (unlike debt or retained earnings)? Because companies usually issue preferred stock in dedicated public offerings through investment bankers who take an underwriting fee (say 3%–5% of proceeds). If investors pay $70 per share and underwriters keep 5% ($3.50), the company actually nets only $66.50 to invest, yet must pay the $3.60 dividend forever—pushing true cost r_ps above the investor’s 5.14% yield to 5.41%!',
      ],
      formulaLatex: 'r_{ps} = \\frac{D_{ps}}{P_{ps}(1 - F)} \\qquad P_{\\text{net}} = P_{ps}(1 - F) \\;\\text{ or }\\; P_{ps} - \\text{Dollar Flotation}',
      formulaNote: 'Check whether Flotation F is given as a PERCENTAGE of price or as a DOLLAR fee per share ($5/share)',
      symbolLegend: [
        { symbol: 'D_ps', meaning: 'Fixed annual preferred dividend (Stated Rate% × Par Value)' },
        { symbol: 'P_ps', meaning: 'Current market / offering price per share of preferred stock' },
        { symbol: 'F', meaning: 'Flotation cost fraction (e.g., 0.05 = 5%), or subtract exact dollar flotation fee' },
      ],
      deepExplanation: [
        'Watch two sneaky wording traps on preferred stock: (1) Par Value vs. Market Price: Burnwood Tech issues "$60 par preferred with a 6% dividend" while similar stock trades at "$70." Here D_ps = 6% × $60 par = $3.60 (NOT 6% of $70!), while net proceeds use the $70 market issue price minus 5% = $66.50!',
        '(2) Quarterly Preferred Dividends (e.g., Travellers Inn Problem 9-17): "$2 quarterly dividend" means annualized D_ps = 4 × $2 = $8.00/year! Always annualize quarterly preferred dividends before dividing by net share proceeds P_ps(1 - F) so every WACC component sits on an annualized basis.',
      ],
      walkthrough: {
        title: 'Perpetual Preferred Stock Cost — Dollar vs. Percentage Flotation',
        sourceRef: 'Brigham & Ehrhardt 16e · Prob 9-3 & MicroDrive Example',
        scenario: 'Duggins Supplies sells preferred at $50 with $4.50 dividend and negligible flotation. Compare that to a firm issuing $100 market preferred paying $2.50/quarter ($10/yr) with 4% flotation.',
        steps: [
          {
            label: 'Step 1: Duggins Without Flotation',
            detail: 'Divide $4.50 dividend directly by $50 offering price.',
            formulaLatex: 'r_{ps} = \\frac{\\$4.50}{\\$50.00} = 9.00\\%',
          },
          {
            label: 'Step 2: Quarterly Dividend Preferred With 4% Flotation',
            detail: 'Annual dividend D_ps = 4 × $2.50 = $10.00. Net proceeds = $100(1 - 0.04) = $96.00.',
            formulaLatex: 'r_{ps} = \\frac{\\$10.00}{\\$96.00} = 10.42\\%\\; \\text{(no }(1 - T)\\text{ factor!)}',
          },
        ],
        finalAnswer: 'Duggins r_ps = 9.00% · Flotation-adjusted r_ps = 10.42%',
      },
      commonMistake: {
        trap: 'Multiplying r_ps by (1 - T) OR applying the preferred dividend % to market price instead of par',
        whyWrong: 'Preferred dividends carry no corporate tax shield, and dividend % always applies to Par Value.',
        howToAvoid: 'Write D_ps = Stated% × Par first; write r_ps = D_ps / NetProceeds without ANY (1 - T) anywhere near it!',
      },
      practice: {
        mcq: {
          id: 'coc_c3_mcq',
          question: 'Why must a financial analyst NEVER multiply the cost of preferred stock r_ps by (1 - T) inside the WACC equation?',
          options: [
            'Preferred stock has a finite 10-year maturity',
            'Preferred dividends are NOT tax-deductible to the issuing company (paid out of after-tax earnings)',
            'Flotation costs already include the corporate tax shield',
            'Preferred stockholders pay no personal taxes',
          ],
          correctIndex: 1,
          explanation: 'Only interest expense reduces corporate taxable income. Both preferred and common dividends come out of after-tax income, so ONLY debt gets the (1 - T) tax shield!',
        },
        numerical: {
          id: 'coc_c3_num',
          title: 'Problem 9-4 · Burnwood Tech Preferred Stock Cost With Flotation',
          sourceRef: '16e Problem 9-4',
          difficulty: 'Core',
          marks: 5,
          prompt: 'Burnwood Tech plans to issue $60 par preferred stock with a 6% annual dividend. Similar preferred stock currently sells on the market for $70 per share, and Burnwood must pay flotation costs equal to 5% of the $70 issue price. Calculate Burnwood’s component cost of preferred stock r_ps (%).',
          parts: [
            { id: 'rps', label: 'Cost of preferred stock r_ps (%)', unit: '%', expected: 5.41, tolerance: 0.05, decimals: 2 },
          ],
          hints: [
            'Dividend D_ps = 6% × $60 par = $3.60/share (NOT 6% of $70!).',
            'Net proceeds = $70 × (1 - 0.05) = $66.50. Compute $3.60 / $66.50.',
          ],
          solutionSteps: [
            {
              label: 'Step 1: Annual Dividend Based on Par Value',
              detail: '6% stated dividend on $60 par value yields $3.60/yr.',
              formulaLatex: 'D_{ps} = 0.06 \\times \\$60 = \\$3.60',
            },
            {
              label: 'Step 2: Divide by Net Issue Price After 5% Flotation',
              detail: 'Net proceeds per share = $70(0.95) = $66.50.',
              formulaLatex: 'r_{ps} = \\frac{\\$3.60}{\\$66.50} = 5.41\\%',
            },
          ],
        },
      },
    },
    {
      id: 'coc-c4',
      number: '04',
      title: 'Three Ways to Estimate Cost of Common Equity (r_s) & Retention Growth',
      subtitle: 'Master CAPM, DCF (Dividend Yield + g), Own-Bond-Yield + Judgmental Risk Premium, and g = (1 - Payout)(ROE).',
      intuition: [
        'Debt and preferred contracts print their payments right on the term sheet—but common stockholders have NO fixed coupon! So how do we measure r_s, the return common equity holders require on reinvested earnings?',
        'First, understand why retained earnings are NOT "free money" even though no new stock is printed: every dollar a firm keeps and reinvests instead of mailing out as a dividend belongs to shareholders. If the firm cannot earn AT LEAST r_s (what shareholders could earn on equally risky stocks elsewhere), management should pay that cash out! Thus, internal retained earnings have a true opportunity cost of r_s.',
        'Because estimating r_s is imperfect, Brigham & Ehrhardt 16e teaches THREE distinct methods—and analysts take a judgmental average across all three: (1) CAPM (r_RF + b × RP_M), (2) Dividend Growth DCF (D_1 / P_0 + g_L, where g_L can be found via Retention Growth g = (1 - Payout Ratio) × ROE!), and (3) Own-Bond-Yield + Judgmental Risk Premium (typically Bond YTM + 3% to 5%).',
      ],
      formulaLatex: '\\text{CAPM: } r_s = r_{RF} + (RP_M)b_i \\qquad \\text{DCF: } r_s = \\frac{D_1}{P_0} + g_L \\qquad \\text{Bond+RP: } r_s = r_d + RP_{\\text{judg}} \\qquad g_L = (1 - \\text{Payout})(ROE)',
      formulaNote: 'Retention Ratio b = (1 - Dividend Payout Ratio) = (1 - DPS/EPS)',
      symbolLegend: [
        { symbol: 'r_RF', meaning: 'Long-term T-bond yield (10-yr T-bond, NEVER short-term 3-mo T-bill!)' },
        { symbol: 'b_retention', meaning: 'Earnings Retention Ratio = 1 - (D_0 / EPS_0)' },
        { symbol: 'ROE', meaning: 'Expected Return on Equity on reinvested earnings' },
        { symbol: 'RP_judg', meaning: 'Judgmental equity risk premium over firm’s own bond yield (3%–5%)' },
      ],
      deepExplanation: [
        'Watch Problem 9-6’s classic risk-free rate trap: if a question gives BOTH a 3-month T-bill yield (4%) AND a 10-year T-bond yield (6%), ALWAYS pick the 10-year T-bond yield (6%) as r_RF! Why? Because corporate equities and capital projects have long horizons that match long-term Treasury bond durations.',
        'Also watch Problem 9-11 & 9-17’s Retention Growth formula: sometimes growth g isn’t handed to you directly—instead you get Dividend D_0 = $1, EPS_0 = $5, and ROE = 10%. Payout ratio = $1 / $5 = 20%, meaning the firm retains 1 - 20% = 80% of profits and compounds equity at 80% × 10% = 8.0% = g! Then D_1 = D_0(1.08) = $1.08 goes into DCF.',
      ],
      walkthrough: {
        title: 'Using 10-Year T-Bond CAPM & Historical Retention Growth (Prob 9-6 & 9-11)',
        sourceRef: 'Brigham & Ehrhardt 16e · Prob 9-6 & 9-11',
        scenario: 'Booher Stores has b = 0.80, 3-mo T-bill = 4%, 10-yr T-bond = 6%, RP_M = 5.5%. Separately, Radon Homes’ EPS grew from $4.42 to $6.50 over 5 years, pays 40% dividends ($2.60 D_0), and sells for $36. Find CAPM r_s for Booher and DCF r_s for Radon.',
        steps: [
          {
            label: 'Step 1: Booher CAPM Using 10-Yr T-Bond (6%)',
            detail: 'Skip 3-mo T-bill (4%) and use 10-yr T-bond r_RF = 6%.',
            formulaLatex: 'r_s = 6.0\\% + 0.80(5.5\\%) = 10.40\\%',
          },
          {
            label: 'Step 2: Radon Historical EPS CAGR, Expected D_1 & DCF r_s',
            detail: 'Solve g = (6.50 / 4.42)^(1/5) - 1 = 8.015% ≈ 8.0%. D_1 = $2.60(1.08) = $2.808 ≈ $2.81.',
            formulaLatex: 'r_s = \\frac{\\$2.81}{\\$36} + 8.00\\% = 7.81\\% + 8.00\\% = 15.81\\%',
          },
        ],
        finalAnswer: 'Booher r_s = 10.40% · Radon r_s = 15.81%',
      },
      commonMistake: {
        trap: 'Using Payout Ratio instead of Retention Ratio (1 - Payout) in g = ROE × Retention, OR using 3-mo T-bill in CAPM',
        whyWrong: 'Companies grow by REINVESTING retained earnings, not by paying dividends out! And long-term stocks require long-term T-bond benchmarks.',
        howToAvoid: 'Write Retention = 1 - (D/EPS) explicitly and pick the 10-yr T-bond over the 3-mo T-bill in CAPM.',
      },
      practice: {
        mcq: {
          id: 'coc_c4_mcq',
          question: 'When applying CAPM to estimate a firm’s cost of common equity r_s, which risk-free proxy does Brigham & Ehrhardt 16e recommend, and why are reinvested earnings NOT "free" capital?',
          options: [
            'Use 3-month T-bills; reinvested earnings cost 0% because no shares are issued',
            'Use 10-year T-bonds; reinvested earnings carry an opportunity cost r_s because shareholders could earn r_s elsewhere if paid out',
            'Use corporate AA bond yield; reinvested earnings cost less than debt',
            'Use inflation rate alone; retained earnings require no return',
          ],
          correctIndex: 1,
          explanation: 'Stock cash flows are long-term, matching 10-year T-bond yields. Reinvested earnings belong to shareholders and must earn at least opportunity cost r_s.',
        },
        numerical: {
          id: 'coc_c4_num',
          title: 'Problem 9-10 · Shelby Inc. Three-Method Equity Cost Comparison',
          sourceRef: '16e Problem 9-10',
          difficulty: 'Exam Level',
          marks: 8,
          prompt: 'Shelby Inc.’s common stock trades at P_0 = $23, just paid D_0 = $2.00, will pay D_1 = $2.14 at year-end, and grows constantly at 7% per year. Its beta is 1.6, r_RF = 9%, expected market return r_M = 13%, and Shelby’s own bonds yield 12% (use a 4% judgmental risk premium).\nCompute r_s (%) under all three methods: (a) DCF, (b) CAPM, and (c) Own-Bond-Yield + Judgmental Risk Premium.',
          parts: [
            { id: 'dcf', label: 'a. DCF Dividend Growth r_s (%)', unit: '%', expected: 16.3, tolerance: 0.05, decimals: 2 },
            { id: 'capm', label: 'b. CAPM SML r_s (%)', unit: '%', expected: 15.4, tolerance: 0.05, decimals: 2 },
            { id: 'byrp', label: 'c. Bond-Yield + Risk Premium r_s (%)', unit: '%', expected: 16.0, tolerance: 0.05, decimals: 2 },
          ],
          hints: [
            'DCF: D_1 is ALREADY given as $2.14 → 2.14 / 23 + 7%.',
            'CAPM: Market return r_M = 13%, so RP_M = 13% - 9% = 4%.',
          ],
          solutionSteps: [
            {
              label: 'a. Discounted Cash Flow (DCF) Method',
              detail: 'Dividend Yield = 2.14 / 23 = 9.30% plus 7.00% growth.',
              formulaLatex: 'r_s = \\frac{2.14}{23} + 7.00\\% = 9.30\\% + 7.00\\% = 16.30\\%',
            },
            {
              label: 'b & c. CAPM and Bond-Yield + RP',
              detail: 'CAPM: 9% + 1.6(13% - 9%) = 15.40%. Bond-Yield + RP: 12% + 4% = 16.00%. (Average ≈ 15.9%–16.0%)',
              formulaLatex: 'r_{s,\\text{CAPM}} = 15.40\\%, \\quad r_{s,\\text{BY+RP}} = 16.00\\%',
            },
          ],
        },
      },
    },
    {
      id: 'coc-c5',
      number: '05',
      title: 'External New Equity Flotation (r_e), Reverse WACC & Divisional Adjustment',
      subtitle: 'When issuing NEW common shares pushes equity cost from r_s to r_e—plus adjusting hurdle rates for project risk.',
      intuition: [
        'What happens if a fast-growing company runs out of retained earnings and MUST issue brand-new common shares to the public? Investment bankers typically charge heavy equity underwriting fees (flotation cost F of 5%–10%!). Instead of pocketing $30 per new share sold, the firm nets only $30(1 - F), yet still owes new shareholders the full growing dividend D_1, D_2, ...—making New External Common Equity (r_e) more expensive than internal Retained Earnings (r_s)!',
        'Equally vital on exams: NEVER apply one corporate-wide WACC blindly to every division! Suppose a safe consumer-utility company (corporate WACC = 10%) considers two projects: a super-safe power line expansion (project risk-adjusted hurdle = 8%) and a volatile blockchain startup (hurdle = 15%). Using a flat 10% corporate hurdle would mistakenly ACCEPT the reckless 12%-IRR blockchain startup while REJECTING the safe 9%-IRR utility expansion! Analysts adjust divisional WACC via Pure-Play peers’ betas or Accounting Beta.',
      ],
      formulaLatex: 'r_e = \\frac{D_1}{P_0(1 - F)} + g_L \\qquad \\text{Flotation Differential} = r_{e,\\text{DCF}} - r_{s,\\text{DCF}} \\qquad r_{\\text{project}} = r_{RF} + (RP_M)b_{\\text{division}}',
      formulaNote: 'Notice flotation F adjusts ONLY external new stock (r_e), never internal retained earnings (r_s)',
      symbolLegend: [
        { symbol: 'r_e', meaning: 'Cost of newly issued external common equity (strictly > r_s)' },
        { symbol: 'Pure-Play Method', meaning: 'Averaging unlevered betas of single-line competitors operating in the target division’s industry' },
        { symbol: 'Corporate / Stand-Alone Risk', meaning: 'Project cash flow variance vs. Market Beta risk (most relevant to diversified shareholders)' },
      ],
      deepExplanation: [
        'Notice that flotation differential rule from the textbook summary (p. 403): if a company uses CAPM for r_s, you can still incorporate flotation by computing (r_e_DCF - r_s_DCF) and adding that flotation bump onto the CAPM r_s estimate! Or in WACC, switch from r_s to r_e ONLY once retained earnings are exhausted (the "retained earnings breakpoint" concept—qualitatively noted in Prob 9-15c: issuing external equity makes WACC jump higher!).',
        'Also practice "reverse engineering" inside the WACC formula (Problem 9-8): given WACC, target weights, T, and r_d, isolate ws × rs cleanly as an unknown linear variable!',
      ],
      walkthrough: {
        title: 'Internal Cost r_s vs. External Cost r_e & Why Flotation Raises WACC',
        sourceRef: 'Brigham & Ehrhardt 16e · Prob 9-13 Concept',
        scenario: 'A firm has P_0 = $40, D_1 = $2.40, g = 6%. Compute internal equity cost r_s, external equity cost r_e with 10% flotation, and the flotation differential.',
        steps: [
          {
            label: 'Step 1: Internal Equity Cost r_s (Zero Flotation)',
            detail: 'Reinvesting retained earnings pays no underwriting fee.',
            formulaLatex: 'r_s = \\frac{2.40}{40} + 6\\% = 6.00\\% + 6.00\\% = 12.00\\%',
          },
          {
            label: 'Step 2: External Equity Cost r_e (Net Proceeds = $36)',
            detail: 'Divide D_1 = $2.40 by $40(1 - 0.10) = $36 → 6.67% + 6% = 12.67%. Flotation bump = +0.67%.',
            formulaLatex: 'r_e = \\frac{2.40}{40(0.90)} + 6\\% = 12.67\\%',
          },
        ],
        finalAnswer: 'r_s = 12.00% · r_e = 12.67% (+0.67% flotation adjustment)',
      },
      commonMistake: {
        trap: 'Using r_e (with flotation) when the problem says all new equity comes from RETAINED EARNINGS, OR using corporate WACC for risky projects',
        whyWrong: 'Retained earnings incur zero underwriting fee, and flat corporate WACC systematically over-allocates capital to high-risk divisions.',
        howToAvoid: 'Check whether equity is internal (r_s) or newly issued external stock (r_e), and ask whether a division’s risk matches the firm’s average risk.',
      },
      practice: {
        mcq: {
          id: 'coc_c5_mcq',
          question: 'A diversified conglomerate with a 10% overall WACC decides to use 10% as the uniform hurdle rate for BOTH its regulated water-utility division (true hurdle 7%) and its speculative AI-robotics division (true hurdle 15%). What mistake will occur?',
          options: [
            'The firm will under-invest in both divisions',
            'The firm will reject good safe water projects (e.g., 8.5% return) and accept overly risky AI projects (e.g., 12% return), making the firm riskier and destroying value',
            'Nothing changes because WACC averages out over time',
            'Both divisions automatically revert to the risk-free rate',
          ],
          correctIndex: 1,
          explanation: 'A uniform hurdle rate rejects safe projects returning 8%–9% (> 7% hurdle) and accepts dangerous high-risk projects returning 11%–13% (< 15% risk-adjusted hurdle).',
        },
        numerical: {
          id: 'coc_c5_num',
          title: 'Problems 9-8 & 9-12 · Reverse-Engineered Cost of Equity & Retention EPS_1',
          sourceRef: '16e Problems 9-8 & 9-12',
          difficulty: 'Exam Level',
          marks: 8,
          prompt: 'Part A (9-8): David Ortiz Motors has a target capital structure of 40% debt and 60% common equity, pre-tax YTM r_d = 9%, tax rate T = 25%, and reported WACC = 9.90%. What is Ortiz’s cost of common equity r_s (%)?\nPart B (9-12): Spencer Supply trades at P_0 = $60, is expected to earn EPS_0 = $5.40 this year, pays D_1 = $3.60 dividend, and investors require 9.00% return. If reinvested earnings earn projects yielding the stock’s expected return (9%), compute implied constant growth g_L (%) and next year’s EPS_1 ($).',
          parts: [
            { id: 'rs', label: 'A. Ortiz cost of common equity r_s (%)', unit: '%', expected: 12.0, tolerance: 0.05, decimals: 2 },
            { id: 'g', label: 'B1. Spencer expected growth rate g_L (%)', unit: '%', expected: 3.0, tolerance: 0.05, decimals: 2 },
            { id: 'eps1', label: 'B2. Spencer projected EPS_1 ($)', unit: '$', expected: 5.562, tolerance: 0.02, decimals: 3 },
          ],
          hints: [
            'Part A: 9.90% = 0.40 × 9%(1 - 0.25) + 0.60 × r_s → 9.90% = 2.70% + 0.60 r_s.',
            'Part B1: DCF gives 9% = 3.60/60 + g_L = 6% + g_L → g_L = 3%. Also check Retention Growth: retained fraction = (5.40 - 3.60)/5.40 = 1/3, × 9% ROE = 3%! Then EPS_1 = $5.40 × 1.03.',
          ],
          solutionSteps: [
            {
              label: 'Part A: Solve r_s From WACC Identity',
              detail: 'After-tax debt contribution = 0.40 × 9%(0.75) = 2.70%. Subtract from 9.90% and divide by 0.60.',
              formulaLatex: 'r_s = \\frac{9.90\\% - 2.70\\%}{0.60} = \\frac{7.20\\%}{0.60} = 12.00\\%',
            },
            {
              label: 'Part B: Implied Growth g_L & EPS_1',
              detail: 'Div yield = 3.60/60 = 6.0% → g_L = 9.0% - 6.0% = 3.0%. EPS grows at 3.0%.',
              formulaLatex: 'g_L = 3.00\\%, \\quad EPS_1 = \\$5.40(1.03) = \\$5.562',
            },
          ],
        },
      },
    },
  ],
  comparisonTable: {
    title: 'Four Classic WACC Mistakes (16e Section 9-13)',
    headers: ['Mistake', 'Why It Is Wrong', 'Correct 16e Rule'],
    rows: [
      {
        feature: 'Using historical coupon rate on old debt',
        columns: ['Old coupon reflects past market rates, not today’s marginal borrowing cost', 'Use current YTM on existing bonds or yield on new bonds'],
      },
      {
        feature: 'Using book-value balance sheet weights',
        columns: ['Common equity book value often severely understates market capitalization', 'Use target weights based on market values'],
      },
      {
        feature: 'Including Accounts Payable & Accruals',
        columns: ['AP and accruals are operating liabilities already deducted in NOWC / FCF', 'Include ONLY investor-supplied debt, preferred, and equity'],
      },
      {
        feature: 'Using corporate WACC for high-risk divisions',
        columns: ['Over-invests in risky divisions and under-invests in safe divisions', 'Adjust hurdle rate to match the specific project’s beta/risk'],
      },
    ],
  },
  traps: [
    {
      id: 'coc-trap-ap',
      title: 'Trap #1: Including Accounts Payable or Accruals in Capital Structure Weights',
      summary:
        'Dividing Long-Term Debt by Total Liabilities & Equity ($100M) instead of Total Investor-Supplied Capital.',
      whyItFails:
        'Accounts payable and accruals are spontaneous operating liabilities, NOT investor-supplied capital. Including them shrinks all weights and understates WACC.',
      fixSummary:
        'Strip out Accounts Payable and Accruals first! Sum ONLY Notes Payable (if permanent), Long-Term Debt, Preferred Stock, and Market Equity.',
    },
    {
      id: 'coc-trap-tax-pref',
      title: 'Trap #2: Multiplying Preferred Stock Cost r_ps by (1 - T)',
      summary:
        'Applying the debt tax shield (1 - T) to preferred stock dividends.',
      whyItFails:
        'Only interest on debt is tax-deductible. Preferred and common dividends are paid out of after-tax income—no tax shield!',
      fixSummary:
        'Apply (1 - T) ONLY to debt (w_d and w_std). Leave r_ps and r_s unadjusted for corporate taxes.',
      fixFormulaLatex: '\\text{WACC} = w_d r_d(1-T) + w_{ps} r_{ps} + w_s r_s',
    },
    {
      id: 'coc-trap-book-shares',
      title: 'Trap #3: Adding Book Retained Earnings on Top of Market Cap (P_0 × Shares)',
      summary:
        'Taking Market Equity = Shares × P_0 and then adding Retained Earnings ($30M) from the balance sheet.',
      whyItFails:
        'Market price P_0 ALREADY reflects all common stock AND retained earnings belonging to shareholders. Adding book retained earnings double-counts equity!',
      fixSummary:
        'Market Value of Common Equity = Shares Outstanding × Current Stock Price P_0.',
    },
  ],
  examples: [
    {
      id: 'coc-ex-1',
      title: 'LCI Component Costs & Full Target WACC',
      sourceRef: 'Brigham & Ehrhardt 16e · Ch 9 ST-1',
      description:
        'Longstreet Communications (LCI) has target weights: 25% debt, 15% preferred, 60% common equity; T = 25%; pre-tax r_d = 9% (Note: Appendix A solution uses r_d = 8% → check!). Wait—let’s inspect the exact ST-1 parameters: Preferred $100 price, $9 dividend, $5 flotation; Common D_0 = $3.70, P_0 = $60, g = 6%; r_RF = 6%, RP_M = 5%, b = 1.3.',
      givenData: [
        'Weights: w_d = 25%, w_ps = 15%, w_s = 60%; T = 25%; r_d = 8%',
        'Preferred: D_ps = $9, P_ps = $100, F = $5 (5%)',
        'Common: r_RF = 6%, RP_M = 5%, b = 1.3; D_0 = $3.70, g = 6%, P_0 = $60',
      ],
      steps: [
        {
          label: 'Step 1: After-Tax Cost of Debt',
          detail: 'Apply tax shield (1 - 0.25) = 0.75 to r_d = 8%.',
          formulaLatex: 'r_d(1 - T) = 8\\%(1 - 0.25) = 6.00\\%',
        },
        {
          label: 'Step 2: Cost of Preferred Stock (Net of Flotation)',
          detail: 'Net proceeds per share = $100 - $5 = $95.',
          formulaLatex: 'r_{ps} = \\frac{\\$9}{\\$100(1 - 0.05)} = \\frac{\\$9}{\\$95} = 9.474\\% \\approx 9.5\\%',
        },
        {
          label: 'Step 3: Cost of Common Equity (CAPM & DCF Agree at ~12.5%)',
          detail: 'CAPM: 6% + 1.3(5%) = 12.5%. DCF: D_1 = 3.70(1.06) = $3.922 → 3.922/60 + 6% = 12.54%.',
          formulaLatex: 'r_s = 6\\% + 1.3(5\\%) = 12.50\\%',
        },
        {
          label: 'Step 4: Combine via WACC',
          detail: 'Weight each after-tax component cost.',
          formulaLatex: '\\text{WACC} = 0.25(6.0\\%) + 0.15(9.474\\%) + 0.60(12.5\\%) = 1.50\\% + 1.421\\% + 7.50\\% = 10.42\\%',
        },
      ],
      finalAnswer: 'r_d(1-T) = 6.0% · r_ps = 9.47% · r_s = 12.5% · WACC = 10.42%',
    },
    {
      id: 'coc-ex-2',
      title: 'MicroDrive Target Market-Value WACC (Excluding AP & Accruals)',
      sourceRef: 'Brigham & Ehrhardt 16e · Sec 9-2 & 9-8',
      description:
        'MicroDrive has Accounts Payable ($200M) and Accruals ($400M) on its balance sheet, alongside Notes Payable ($150M, w_std = 4%, r_std = 8%), Long-Term Debt ($520M, w_d = 20%, r_d = 10%), Preferred ($100M, w_ps = 2%, r_ps = 7.15%), and Common Equity (market value $1,860M, w_s = 74%, r_s = 13%). Marginal tax T = 25%.',
      givenData: [
        'Excluded operating items: AP = $200M, Accruals = $400M',
        'Target weights: w_std = 4%, w_d = 20%, w_ps = 2%, w_s = 74%',
      ],
      steps: [
        {
          label: 'Step 1: Strip Operating Liabilities',
          detail: 'AP ($200M) and Accruals ($400M) are excluded from the $2,630M market investor-supplied capital base.',
          formulaLatex: 'V_{\\text{investor}} = 150 + 520 + 100 + 1,860 = \\$2,630\\text{M}',
        },
        {
          label: 'Step 2: Calculate Target WACC',
          detail: 'Compute weighted sum using target weights (note: under 21% federal-only TCJA tax, debt tax shield uses 0.79 instead of 0.75).',
          formulaLatex: '\\text{WACC} = 0.20(10\\%)(0.75) + 0.04(8\\%)(0.75) + 0.02(7.15\\%) + 0.74(13.0\\%) = 1.50 + 0.24 + 0.143 + 9.62 = 11.50\\%',
        },
      ],
      finalAnswer: 'MicroDrive WACC = 11.50% (at 21% federal-only TCJA T, WACC = 11.60%)',
    },
  ],
  practiceProblems: [
    {
      id: 'coc_p1',
      title: 'Problem 9-9 & 9-13 · Bond YTM After-Tax Debt & External Equity Flotation',
      sourceRef: '16e Problems 9-9 & 9-13',
      difficulty: 'Exam Level',
      marks: 10,
      prompt:
        'Part A (9-9): A company’s 6% coupon, semiannual payment, $1,000 par, 30-year bond sells at $515.16. Its federal-plus-state tax rate is 25%. Find its nominal YTM (r_d) and after-tax cost of debt r_d(1 - T).\nPart B (9-13): Messman Manufacturing will issue NEW common stock at P_0 = $30, D_1 = $3.00, g = 5%, with 10% flotation costs. Find the cost of external equity r_e.',
      parts: [
        { id: 'rd', label: 'A1. Pre-tax nominal bond YTM r_d (%)', unit: '%', expected: 12.0, tolerance: 0.05, decimals: 2 },
        { id: 'rd_at', label: 'A2. After-tax cost of debt r_d(1-T) (%)', unit: '%', expected: 9.0, tolerance: 0.05, decimals: 2 },
        { id: 're', label: 'B. Cost of new external equity r_e (%)', unit: '%', expected: 16.1, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        'For the 30-yr semiannual bond (N = 60, C = $30, Par = $1,000, P₀ = $515.16): test r_semi = 6% in 30×[1−1.06^(-60)]/0.06 + 1000/1.06^60 = $515.16 exact, then multiply 6% × 2 = 12.00%!',
        'External equity cost: r_e = D_1 / [P_0(1 - F)] + g = 3.00 / [30(0.90)] + 0.05.',
      ],
      manualFormula: 'Bond check at r_semi = 6%: 30×[1−1.06^(-60)]/0.06 + 1000/1.06^60 = $515.16 → r_d = 6.00% × 2 = 12.00%',
      solutionSteps: [
        {
          label: 'Part A: Semiannual Bond YTM & Tax Shield',
          detail: 'Bond pricing equation with N = 60 half-years, C/2 = $30, M = $1,000, V_B = $515.16: Approx r_semi = [30 + (1000 − 515.16)/60]/[(1000 + 2×515.16)/3] = 5.63%; testing r_semi = 6.00% yields 30×[1−1.06^(-60)]/0.06 + 1000/1.06^60 = $515.16 exact → nominal r_d = 12.00%.',
          formulaLatex: 'r_d = 2 \\times 6.00\\% = 12.00\\%, \\quad r_d(1-T) = 12.00\\%(1 - 0.25) = 9.00\\%',
        },
        {
          label: 'Part B: External Equity with 10% Flotation',
          detail: 'Net price per share = $30(1 - 0.10) = $27.00.',
          formulaLatex: 'r_e = \\frac{\\$3.00}{\\$30(1 - 0.10)} + 0.05 = 0.1111 + 0.05 = 16.11\\% \\approx 16.1\\%',
        },
      ],
    },
    {
      id: 'coc_p2',
      title: 'Problem 9-17 · Travellers Inn Full Market-Value WACC',
      sourceRef: '16e Problem 9-17',
      difficulty: 'Challenge',
      marks: 15,
      prompt:
        'Travellers Inn (TII) has AP = $10M and Accruals = $15M (Short-term debt = $0). It has 29,412 bonds (20-yr, 7.6% semiannual coupon, $1,000 par, YTM = 11.8%, price = $680.00/bond → $20M market value); 50,000 preferred shares ($2 quarterly div = $8/yr, 10% yield → $80/share = $4M market value, 3.85% flotation); and 3.8M common shares at P_0 = $20 ($76M market value). TII has D_0 = $1, EPS_0 = $5, ROE = 10%, b = 1.6, r_RF = 6%, RP_M = 5%, T = 25%.\nCompute (a) market weights w_d, w_ps, w_s, (b) after-tax r_d, (c) r_ps, (d) CAPM r_s, (e) retention-growth DCF r_s, and (g) WACC using CAPM r_s.',
      parts: [
        { id: 'wd', label: 'a1. Market weight of debt w_d (%)', unit: '%', expected: 20.0, tolerance: 0.1, decimals: 1 },
        { id: 'ws', label: 'a2. Market weight of common equity w_s (%)', unit: '%', expected: 76.0, tolerance: 0.1, decimals: 1 },
        { id: 'rdat', label: 'b. After-tax cost of debt (%)', unit: '%', expected: 8.85, tolerance: 0.05, decimals: 2 },
        { id: 'rps', label: 'c. Cost of preferred stock with flotation (%)', unit: '%', expected: 10.4, tolerance: 0.05, decimals: 2 },
        { id: 'rscapm', label: 'd. CAPM cost of equity (%)', unit: '%', expected: 14.0, tolerance: 0.05, decimals: 2 },
        { id: 'rsdcf', label: 'e. Retention-growth DCF cost of equity (%)', unit: '%', expected: 13.4, tolerance: 0.05, decimals: 2 },
        { id: 'wacc', label: 'g. WACC using CAPM equity cost (%)', unit: '%', expected: 12.83, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        'Total market investor capital = $20M (debt) + $4M (pref) + $76M (common) = $100M. Ignore AP ($10M) & Accruals ($15M)!',
        'Retention growth g = (1 - D_0/EPS_0) × ROE = (1 - 1/5) × 10% = 8%. Then r_s(DCF) = 1(1.08)/20 + 8%.',
      ],
      solutionSteps: [
        {
          label: 'a. Market Value Weights (Total = $100M)',
          detail: 'Debt = 29,412 × $680 = $20M (20%); Pref = 50,000 × $80 = $4M (4%); Common = 3.8M × $20 = $76M (76%).',
          formulaLatex: 'w_d = 20\\%, \\quad w_{ps} = 4\\%, \\quad w_s = 76\\%',
        },
        {
          label: 'b & c. Debt and Preferred Costs',
          detail: 'After-tax debt = 11.8%(1 - 0.25) = 8.85%. Preferred = $8 / [$80(1 - 0.0385)] = 10.40%.',
          formulaLatex: 'r_d(1-T) = 8.85\\%, \\quad r_{ps} = \\frac{8}{76.92} = 10.40\\%',
        },
        {
          label: 'd, e & g. Common Equity & WACC',
          detail: 'CAPM = 6% + 1.6(5%) = 14.0%. Retention g = (1 - 0.20)(10%) = 8% → DCF = 1.08/20 + 8% = 13.4%.',
          formulaLatex: '\\text{WACC} = 0.20(8.85\\%) + 0.04(10.40\\%) + 0.76(14.0\\%) = 1.77 + 0.416 + 10.64 = 12.826\\%',
        },
      ],
    },
    {
      id: 'coc_p3',
      title: '2017 TCJA 21% Corporate Tax WACC & Market Weights Drill',
      sourceRef: '16e Problem 9-16 + TCJA 21%',
      difficulty: 'Exam Level',
      marks: 10,
      prompt:
        'Schoof Company’s balance sheet shows AP & Accruals (Current liabilities) = $20M, permanent bank Notes Payable = $10M (10% rate), 30,000 Long-Term Bonds ($1,000 par, 6% annual coupon, 20-year maturity, current YTM r_d = 10%), and 1,000,000 common shares trading at P_0 = $60 (CAPM r_s = 13.5%). Assume the 2017 TCJA flat 21% federal corporate tax rate.\nFind (a) Market value of each L-T bond ($), (b) Market weight of L-T debt (%), (c) Market weight of Common Equity (%), and (d) Company WACC at 21% tax (%).',
      parts: [
        { id: 'pbond', label: 'a. Market price per L-T bond ($)', unit: '$', expected: 659.46, tolerance: 0.5, decimals: 2 },
        { id: 'wltd', label: 'b. Market weight of L-T debt (%)', unit: '%', expected: 22.03, tolerance: 0.15, decimals: 2 },
        { id: 'weq', label: 'c. Market weight of common equity (%)', unit: '%', expected: 66.83, tolerance: 0.15, decimals: 2 },
        { id: 'wacc21', label: 'd. WACC at 21% TCJA tax rate (%)', unit: '%', expected: 11.64, tolerance: 0.08, decimals: 2 },
      ],
      hints: [
        'Bond price formula: V_B = 60×[1 − 1.10^(-20)]/0.10 + 1000/1.10^20 = $659.46 → total L-T debt market value = $19.7837M.',
        'Investor-supplied capital = $10M (Notes Payable) + $19.7837M (L-T Debt) + $60M (Equity) = $89.7837M (AP/Accruals excluded!).',
      ],
      manualFormula: 'V_B = 60 × [1 − 1.10^(-20)] / 0.10 + 1000 / 1.10^20 = 510.81 + 148.64 = $659.46',
      solutionSteps: [
        {
          label: 'a. Market Value of Long-Term Bonds',
          detail: 'Discount 20 annual $60 coupons + $1,000 par at 10% YTM = $659.46/bond × 30,000 = $19,783,742.',
          formulaLatex: 'V_B = 60\\left[\\frac{1-1.10^{-20}}{0.10}\\right] + \\frac{1000}{1.10^{20}} = \\$659.46',
        },
        {
          label: 'b & c. Market Capital Structure Weights',
          detail: 'Total market capital = $10M + $19.7837M + $60M = $89.7837M.',
          formulaLatex: 'w_{std} = 11.14\\%, \\quad w_d = 22.03\\%, \\quad w_s = 66.83\\%',
        },
        {
          label: 'd. WACC Under Flat 21% TCJA Rate',
          detail: 'Both Notes Payable (10%) and L-T Debt (10%) get the 21% tax shield: 10%(1 - 0.21) = 7.90%.',
          formulaLatex: '\\text{WACC} = (0.1114 + 0.2203)(7.90\\%) + 0.6683(13.50\\%) = 2.62\\% + 9.02\\% = 11.64\\%',
        },
      ],
    },
  ],
};
