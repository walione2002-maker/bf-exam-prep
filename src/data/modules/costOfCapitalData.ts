import type { ModuleSectionContent } from '../../types';

export const costOfCapitalData: ModuleSectionContent = {
  id: 'cost-of-capital',
  overview:
    'The Cost of Capital (Brigham & Houston 15e · Chapter 10) develops the firm’s Weighted Average Cost of Capital (WACC) step by step—measuring after-tax debt cost, preferred stock cost, retained earnings (CAPM, DCF, and Bond-Yield-Plus-Risk-Premium), external common equity flotation costs, the Retained Earnings Breakpoint, Market-Value weights, and Divisional Risk adjustments.',
  learningGoals: [
    'Compute the marginal after-tax cost of debt r_d(1 - T) using current yield to maturity (excluding spontaneous Accounts Payable & Accruals).',
    'Compute the cost of preferred stock r_p = D_p / P_p (recognizing zero corporate tax deductibility) and adjust net price P_p(1 - F) when flotation costs apply.',
    'Estimate the cost of retained earnings r_s using CAPM, DCF (D_1 / P_0 + g), and Bond-Yield-Plus-Risk-Premium.',
    'Adjust for new common stock flotation costs (r_e), locate the Retained Earnings Breakpoint BP_RE, calculate target/MV WACC, and adjust hurdle rates for divisional risk.',
  ],
  analogy: {
    title: 'The Funding Pool Recipe: Mixing Debt, Preferred & Equity at Today’s Prices',
    headline: 'A company doesn’t borrow dollars for one project at last decade’s rate—it draws from a blended pool priced TODAY.',
    paragraphs: [
      'Imagine Allied Food Products raises $100 of fresh investor capital to build a warehouse: $45 from bondholders, $2 from preferred stockholders, and $53 from common stockholders. Bondholders demand 10% interest, but Uncle Sam refunds 40% (Combined Fed + State Tax T = 40%), so debt actually costs only 6.0%. Preferred holders get $10.3% (no tax shield!), and common equity costs 13.5%.',
      'Your Blended Funding Cost (WACC) is the weighted average of those marginal costs (10.1%). If the warehouse runs out of cheap internal Retained Earnings and must sell NEW stock paying 10% investment banker flotation fees, the WACC rises slightly to 10.4% past the Retained Earnings Breakpoint!',
    ],
    takeaway:
      'Include ONLY investor-supplied capital (Debt + Preferred + Common Equity). Exclude Accounts Payable & Accruals, use AFTER-TAX debt cost, NEVER apply (1 - T) to preferred or common, and ALWAYS use marginal market yields rather than historical coupon rates.',
  },
  keyFormulas: [
    {
      label: 'Weighted Average Cost of Capital (Eq. 10.1)',
      latex: '\\text{WACC} = w_d r_d(1 - T) + w_p r_p + w_c r_s',
      note: 'Same linear weighted-sum rule as Portfolio r̂_p & b_p (exclude AP & Accruals!)',
    },
    {
      label: 'After-Tax Debt & Preferred Stock (Universal P → P(1 − F) Rule)',
      latex: 'r_{d,\\text{AT}} = r_d(1 - T) \\qquad r_p = \\frac{D_p}{P_p(1 - F_p)} \\;\\longleftarrow\\; \\text{Same } P \\to P(1-F)\\text{ pattern as } r_e',
      note: 'Interest deducts T; Preferred & Common NEVER subtract T, only net price P(1 − F)',
    },
    {
      label: 'Cost of Retained Earnings r_s (CAPM, Rearranged Gordon DCF, BY+RP)',
      latex: 'r_s = r_{RF} + (RP_M)b_i \\quad | \\quad r_s = \\frac{D_1}{P_0} + g \\quad | \\quad r_s = r_d + RP',
      note: 'DCF r_s is literally Ch 9 Eq. 9.2 solved for r_s; g = (1 − Payout) × ROE',
    },
    {
      label: 'New Equity r_e & Universal Component Breakpoint Formula',
      latex: 'r_e = \\frac{D_1}{P_0(1 - F)} + g \\qquad BP_X = \\frac{\\text{Available Component } X}{\\text{Target Weight } w_X}',
      note: 'Swap P_0 → P_0(1 − F) for r_e; same Breakpoint formula works for both RE/w_c and Debt/w_d!',
    },
  ],
  mentalModelTitle: '15e WACC Rules & Breakpoint Framework',
  mentalModelPoints: [
    {
      title: '1. Four Golden WACC Filtering Rules (15e Sec. 10-1 to 10-3)',
      detail:
        '(1) Exclude Accounts Payable & Accruals—spontaneous trade credit is already netted in NOWC. (2) Use MARGINAL yields on NEW debt/equity (current YTM, not old coupon rate). (3) Multiply ONLY debt cost by (1 - T). (4) Multiply target or Market-Value weights (Shares × P_0; never book equity!).',
    },
    {
      title: '2. Why Retained Earnings Are NOT Free (And Why r_e > r_s)',
      detail:
        'Reinvesting net income rather than paying dividends carries an opportunity cost equal to r_s, because shareholders could earn r_s on equivalent-risk stocks. Issuing NEW external stock adds investment banker flotation fees F, dropping net proceeds to P_0(1 - F) and raising equity cost to r_e > r_s.',
      formulaLatex: 'r_e = \\frac{D_1}{P_0(1 - F)} + g \\;\\; > \\;\\; r_s = \\frac{D_1}{P_0} + g',
    },
    {
      title: '3. Retained Earnings Breakpoint (BP_RE) & Divisional Risk Adjustment (Sec. 10-6C & 10-9)',
      detail:
        'If Allied expects $66M in retained earnings and finances 53% with equity, it can fund $66M / 0.53 = $124.53M of total projects before issuing new common stock. Moreover, 15e Sec. 10-9 stresses adjusting the corporate WACC upward (e.g., +2% to +3%) for high-risk divisions and downward for safe divisions so the firm neither rejects good safe projects nor accepts bad risky ones.',
    },
  ],
  conceptSections: [
    {
      id: 'coc-c1',
      number: '01',
      title: 'Investor Capital Components & After-Tax Cost of Debt (Sec. 10-2 & 10-3, Eq. 10.2)',
      subtitle: 'Excluding AP/Accruals and computing marginal r_d(1 - T) from current bond YTM.',
      intuition: [
        'In 15e Chapter 10, investor-supplied capital includes ONLY short-term notes payable, long-term debt, preferred stock, and common equity. Accounts payable and accruals arise spontaneously from daily operations and are already subtracted inside NOWC—so including them in WACC would double-count working capital and bias capital weights.',
        'For debt, interest is tax-deductible under the federal-plus-state tax rate T (commonly 35%–40% in 15e problems). Always start with the pre-tax market YTM required on NEW debt today—NEVER the old historical coupon rate on existing bonds—and multiply by (1 - T).',
      ],
      formulaLatex: 'r_{d,\\text{AT}} = r_d(1 - T)',
      formulaNote: 'Brigham & Houston 15e Equation 10.2 (Marginal YTM with Interest Tax Shield)',
      symbolLegend: [
        {
          symbol: 'r_d',
          fullForm: 'Pre-Tax Marginal Cost of Debt (Bond YTM)',
          meaning: 'Current market Yield to Maturity (YTM) on new long-term corporate debt — NEVER use the old historical coupon rate!',
        },
        {
          symbol: 'T',
          fullForm: 'Marginal Corporate Tax Rate',
          meaning: 'Federal + state corporate tax rate on incremental income (typically 40% in 15e) creating the interest tax shield (1 − T).',
        },
        {
          symbol: 'r_{d,AT}',
          fullForm: 'After-Tax Cost of Debt',
          meaning: 'True net cost of debt used inside WACC after subtracting the tax savings from tax-deductible bond interest.',
          formula: 'r_{d,AT} = r_d(1 − T)',
        },
        {
          symbol: 'YTM',
          fullForm: 'Yield to Maturity',
          meaning: 'Market discount rate equating a bond’s current price to its remaining coupon and principal payments.',
        },
      ],
      deepExplanation: [
        'Accounts payable and accrued wages fluctuate automatically with sales without explicit coupon payments and are netted out when computing NOWC. Only interest-bearing debt (notes payable + long-term bonds), preferred stock, and common equity belong in the WACC pool.',
        'Even if a firm issued 7% or 8% coupon bonds a decade ago, market interest rates move every day: investors evaluate new projects against the current marginal YTM required to float new debt today.',
      ],
      walkthroughs: [
        {
          title: 'Allied Food Products: After-Tax Cost of Debt (Eq. 10.2)',
          patternTag: 'After-Tax Cost of Debt',
          sourceRef: 'Brigham & Houston 15e · Sec. 10-3 (p. 361)',
          scenario:
            'In effect, the government pays part of the cost of debt because interest is tax deductible. Therefore, if Allied can borrow at an interest rate of 10%, and its marginal federal-plus-state tax rate is 40%, its after-tax cost of debt will be 6%:\n\n(Footnote 6 context: If Allied borrowed $100,000 at 10%, it would have to write a check for $10,000 to pay annual interest charges. However, that $10,000 would be a tax deduction, which at a 40% tax rate would save $4,000 annually in taxes.)',
          steps: [
            {
              label: 'Step 1: Identify Pre-Tax Marginal Debt Cost r_d & Tax Rate T',
              detail:
                'Use the interest rate Allied must pay on NEW debt today: r_d = 10.0%. Marginal federal-plus-state corporate tax rate T = 40% (0.40).',
              formulaLatex: 'r_d = 10.0\\%, \\qquad T = 40\\% = 0.40',
              result: 'r_d = 10%, T = 40%',
            },
            {
              label: 'Step 2: Apply the Interest Tax Shield Factor (1 − T)',
              detail:
                'Because interest is tax deductible, subtract the tax savings r_d T from r_d: 10%(1.0 − 0.4) = 10%(0.6) = 6.0%. (On $100,000 borrowed, $10,000 interest − $4,000 tax savings = $6,000 net cost.)',
              formulaLatex: 'r_d(1 - T) = 10\\%(1.0 - 0.4) = 10\\%(0.6) = 6.0\\%',
              result: '6.0%',
            },
          ],
          finalAnswer: 'After-tax cost of debt r_d(1 − T) = 6.0%',
          manualFormula: 'r_d(1 - T) = r_d - r_d * T',
        },
        {
          title: 'Estimating r_d From Outstanding Noncallable Bond YTM (Sec. 10-3 SelfTest)',
          patternTag: 'Bond YTM to r_d(1 − T)',
          sourceRef: 'Brigham & Houston 15e · Sec. 10-3 SelfTest (p. 362)',
          scenario:
            'A company has outstanding 20-year noncallable bonds with a face value of $1,000, an 11% annual coupon, and a market price of $1,294.54. If the company was to issue new debt, what would be a reasonable estimate of the interest rate on that debt? If the company’s tax rate is 40%, what is its after-tax cost of debt?',
          steps: [
            {
              label: 'Step 1: Set Up the Bond Valuation Equation & Solve Pre-Tax YTM r_d',
              detail:
                'With annual coupons, N = 20, PMT = 11% × $1,000 = $110, FV = $1,000, and market price PV = −$1,294.54 > $1,000 (so YTM < 11%). Testing r_d = 8.0%: PVIFA(8%, 20) = (1 − 1.08⁻²⁰)/0.08 = 9.818147, so PV = $110(9.818147) + $1,000 / 1.08²⁰ = $1,079.996 + $214.548 = $1,294.54 exact!',
              formulaLatex: '\\$1,294.54 = \\$110\\left(\\frac{1 - 1.08^{-20}}{0.08}\\right) + \\frac{\\$1,000}{1.08^{20}} \\implies r_d = 8.0\\%',
              result: '8.0%',
            },
            {
              label: 'Step 2: Multiply Pre-Tax Marginal YTM by (1 − T)',
              detail:
                'Apply the 40% marginal tax rate to the current market YTM (NOT the historical 11% coupon rate): 8.0% × (1 − 0.40) = 4.8%.',
              formulaLatex: 'r_d(1 - T) = 8.0\\%(1 - 0.40) = 8.0\\%(0.60) = 4.8\\%',
              result: '4.8%',
            },
          ],
          finalAnswer: 'Pre-tax marginal r_d = 8.0% · After-tax cost of debt = 4.8%',
          manualFormula: 'PV = PMT * [1 - (1 + r_d)^(-N)] / r_d + FV / (1 + r_d)^N; r_d,AT = r_d(1 - T)',
        },
        {
          title: 'Allied Food Products: Investor-Supplied Capital Weights (Table 10.1)',
          patternTag: 'Book vs. Market Capital Weights',
          sourceRef: 'Brigham & Houston 15e · Sec. 10-1, Table 10.1 (pp. 358–359)',
          scenario:
            'Table 10.1 shows Allied Food Products’s balance sheet (dollars in millions) on 12/31/18 alongside (1) book values of investor-supplied capital, (2) market values of investor-supplied capital, and (3) the target capital structure.\nAssets at Book Value: Cash $10, Receivables $375, Inventories $615 (Total C.A. $1,000); Net fixed assets $1,000; Total Assets $2,000.\nNotes:\n1. The market value calculations assume that the company’s debt is trading at par, so the market value of debt equals the book value of debt.\n2. The market value of equity is the share price of common stock multiplied by the number of shares outstanding. At 12/31/18, the firm has 50 million shares outstanding, and its stock sold for $23.06 per share.',
          givenTable: {
            headers: ['Claims ($M)', 'Book $', 'Book %', 'Inv. Book $ (1)', 'Inv. Book %', 'Inv. Mkt $ (2)', 'Inv. Mkt %', 'Target (3)'],
            rows: [
              ['Accounts payable', '$60', '3.0%', '—', '—', '—', '—', '—'],
              ['Accruals', '140', '7.0%', '—', '—', '—', '—', '—'],
              ['Notes payable', '110', '5.5%', '$110', '—', '$110', '—', '—'],
              ['Total C.L.', '$310', '15.5%', '—', '—', '—', '—', '—'],
              ['Long-term debt', '750', '37.5%', '750', '—', '750', '—', '—'],
              ['Total liabilities', '$1,060', '53.0%', '$860', '47.8%', '$860', '42.7%', '45.0%'],
              ['Preferred stock', '–', '0.0%', '–', '0.0%', '–', '0.0%', '2.0%'],
              ['Common stock', '130', '6.5%', '130', '—', '—', '—', '—'],
              ['Retained earnings', '810', '40.5%', '810', '—', '—', '—', '—'],
              ['Total common equity', '$940', '47.0%', '$940', '52.2%', '$1,153', '57.3%', '53.0%'],
              ['Total', '$2,000', '100.0%', '$1,800', '100.0%', '$2,013', '100.0%', '100.0%'],
            ],
          },
          steps: [
            {
              label: 'Step 1: Exclude Spontaneous Payables & Accruals',
              detail:
                'Accounts payable ($60M) and accruals ($140M) arise spontaneously from operations, not from investors, so exclude both. Investor-supplied debt = Notes payable ($110M) + Long-term debt ($750M) = $860M.',
              formulaLatex: 'D = \\$110\\text{M} + \\$750\\text{M} = \\$860\\text{M} \\quad (\\text{AP \\& Accruals excluded})',
              result: '$860M debt',
            },
            {
              label: 'Step 2: Compute Book-Value Investor Capital Weights',
              detail:
                'Book common equity = $130M + $810M = $940M. Total book investor capital = $860M + $940M = $1,800M, giving w_d = $860/$1,800 = 47.78% (47.8%) and w_c = $940/$1,800 = 52.22% (52.2%).',
              formulaLatex: 'w_{d,\\text{book}} = \\frac{860}{1,800} = 47.8\\%, \\qquad w_{c,\\text{book}} = \\frac{940}{1,800} = 52.2\\%',
              result: '47.8% / 52.2%',
            },
            {
              label: 'Step 3: Compute Market-Value Equity & Weights vs. Target Weights',
              detail:
                'Market value of equity = 50 million shares × $23.06 = $1,153M ($1.153B). Total market investor capital = $860M + $1,153M = $2,013M, so market weights are w_d = $860/$2,013 = 42.72% (42.7%) and w_c = $1,153/$2,013 = 57.28% (57.3%). Target weights for future WACC are 45.0% debt, 2.0% preferred, and 53.0% common equity.',
              formulaLatex: 'w_{d,\\text{mkt}} = \\frac{860}{2,013} = 42.7\\%, \\qquad w_{c,\\text{mkt}} = \\frac{50 \\times \\$23.06}{2,013} = \\frac{1,153}{2,013} = 57.3\\%',
              result: '42.7% / 57.3%',
            },
          ],
          finalAnswer: 'Book: 47.8% debt / 52.2% equity · Market: 42.7% debt / 57.3% equity · Target: 45% / 2% / 53%',
          manualFormula: 'Equity MV = Shares * P_0; w_d = D / (D + P + E); exclude AP & Accruals',
        },
      ],
      commonMistake: {
        trap: 'Using the old coupon rate (e.g., 8% or 12%) instead of current YTM, or including Accounts Payable in WACC weights',
        whyWrong: 'Historical coupon rates reflect past interest environments; if interest rates fell to 10%, new debt only costs 10% pre-tax, not 12%.',
        howToAvoid: 'Underline YTM on NEW bonds and cross out Accounts Payable & Accruals before computing capital weights!',
      },
      practice: {
        mcq: {
          id: 'coc_c1_mcq',
          question:
            'Holmes Company’s outstanding bonds carry an 8% annual coupon but trade at a 10% YTM, and new par bonds would also require 10%. On Holmes’ balance sheet, Accounts Payable is $900k alongside $1,200k of interest-bearing debt. When finding WACC, which two choices are correct?',
          options: [
            'Use 10% (YTM) before tax and exclude Accounts Payable from debt',
            'Use 8% (coupon) before tax and include Accounts Payable in debt',
            'Use 10% (YTM) before tax and include Accounts Payable at 0% cost',
            'Use 8% (coupon) after tax without multiplying by (1 - T)',
          ],
          correctIndex: 0,
          explanation:
            'WACC measures the MARGINAL cost of INVESTOR-SUPPLIED capital today: 10% current YTM × (1 - T), excluding spontaneous Accounts Payable & Accruals.',
        },
        numericals: [
          {
            id: 'coc_c1_num',
            title: 'Problem 10-1 · Holmes Company After-Tax Cost of Debt',
            sourceRef: 'Brigham & Houston 15e · Problem 10-1 (p. 378)',
            difficulty: 'Core',
            marks: 4,
            patternTag: 'After-Tax Cost of Debt',
            matchedExampleIndex: 0,
            prompt:
              '10-1 AFTER-TAX COST OF DEBT The Holmes Company’s currently outstanding bonds have an 8% coupon and a 10% yield to maturity. Holmes believes it could issue new bonds at par that would provide a similar yield to maturity. If its marginal tax rate is 40%, what is Holmes’ after-tax cost of debt?',
            parts: [
              { id: 'holmes_rd', label: 'Holmes after-tax cost of debt r_d(1 − T)', unit: '%', expected: 6.0, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'Ignore the historical 8% coupon rate! New debt requires the current marginal YTM of 10%.',
              'Multiply r_d = 10% by (1 − T) = (1 − 0.40).',
            ],
            manualFormula: 'r_d(1 - T) = YTM * (1 - T)',
            solutionSteps: [
              {
                label: 'Select Marginal YTM & Apply Tax Shield (1 − T)',
                detail:
                  'Ignore the historical 8% coupon rate; new bonds issued at par require the current marginal YTM r_d = 10.00%. Multiply by (1 − T) = (1 − 0.40) = 0.60: 10.00% × 0.60 = 6.00%.',
                formulaLatex: 'r_d(1 - T) = 10.00\\%(1 - 0.40) = 10.00\\%(0.60) = 6.00\\%',
                result: '6.00%',
              },
            ],
          },
          {
            id: 'coc_c1_num_2',
            title: 'Problem ST-2(a) · Lancaster Engineering After-Tax Debt Cost',
            sourceRef: 'Brigham & Houston 15e · Ch. 10 ST-2 (p. 377, App. A Verified)',
            difficulty: 'Core',
            marks: 4,
            patternTag: 'After-Tax Cost of Debt',
            matchedExampleIndex: 0,
            prompt:
              'ST-2 WACC Lancaster Engineering Inc. (LEI) has the following capital structure, which it considers to be optimal:\n\nLEI’s expected net income this year is $34,285.72, its established dividend payout ratio is 30%, its federal-plus-state tax rate is 40%, and investors expect future earnings and dividends to grow at a constant rate of 9%. LEI paid a dividend of $3.60 per share last year, and its stock currently sells for $54.00 per share. LEI can obtain new capital in the following ways: (1) New preferred stock with a dividend of $11.00 can be sold to the public at a price of $95.00 per share. (2) Debt can be sold at an interest rate of 12%.\na. Determine the cost of each capital component. [Enter the after-tax cost of debt component only for this topic.]',
            givenTable: {
              headers: ['Capital Component', 'Optimal Weight'],
              rows: [
                ['Debt', '25%'],
                ['Preferred stock', '15%'],
                ['Common equity', '60%'],
                ['Total', '100%'],
              ],
            },
            parts: [
              { id: 'lei_rd_at', label: 'LEI after-tax cost of debt r_d(1 − T)', unit: '%', expected: 7.2, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'LEI can sell new debt at r_d = 12%, and its federal-plus-state tax rate is T = 40%.',
              'Compute 12% × (1 − 0.40) = 12% × 0.60.',
            ],
            manualFormula: 'r_d(1 - T) = r_d * (1 - T)',
            solutionSteps: [
              {
                label: 'LEI After-Tax Cost of Debt (ST-2a)',
                detail:
                  'New debt carries a pre-tax interest rate r_d = 12.00% and T = 40%. Multiply by (1 − T) = 0.60: r_d(1 − T) = 12.00%(0.60) = 7.20%. (Appendix A verified.)',
                formulaLatex: 'r_d(1 - T) = 12\\%(0.6) = 7.20\\%',
                result: '7.20%',
              },
            ],
          },
          {
            id: 'coc_c1_num_3',
            title: 'Problem 10-9 · Paulson Company Market-Value Weights & WACC',
            sourceRef: 'Brigham & Houston 15e · Problem 10-9 (p. 379)',
            difficulty: 'Exam Level',
            marks: 8,
            patternTag: 'Book vs. Market Capital Weights',
            matchedExampleIndex: 2,
            prompt:
              '10-9 WACC The Paulson Company’s year-end balance sheet is shown below. Its cost of common equity is 14%, its before-tax cost of debt is 10%, and its marginal tax rate is 40%. Assume that the firm’s long-term debt sells at par value. The firm’s total debt, which is the sum of the company’s short-term debt and long-term debt, equals $1,167. The firm has 576 shares of common stock outstanding that sell for $4.00 per share. Calculate Paulson’s WACC using market-value weights.',
            givenTable: {
              headers: ['Assets', 'Amount', 'Liabilities and Equity', 'Amount'],
              rows: [
                ['Cash', '$120', 'Accounts payable and accruals', '$10'],
                ['Accounts receivable', '240', 'Short-term debt', '47'],
                ['Inventories', '360', 'Long-term debt', '1,120'],
                ['Plant and equipment, net', '2,160', 'Common equity', '1,703'],
                ['Total assets', '$2,880', 'Total liabilities and equity', '$2,880'],
              ],
            },
            parts: [
              { id: 'paul_wd', label: 'Market-value debt weight w_d', unit: '%', expected: 33.62, tolerance: 0.08, decimals: 2 },
              { id: 'paul_wc', label: 'Market-value common equity weight w_c', unit: '%', expected: 66.38, tolerance: 0.08, decimals: 2 },
              { id: 'paul_rdat', label: 'After-tax cost of debt r_d(1 − T)', unit: '%', expected: 6.0, tolerance: 0.05, decimals: 2 },
              { id: 'paul_wacc', label: 'Paulson market-value WACC', unit: '%', expected: 11.31, tolerance: 0.06, decimals: 2 },
            ],
            hints: [
              'Exclude spontaneous Accounts payable and accruals ($10)! Total debt = $47 + $1,120 = $1,167.',
              'Market value of equity = 576 × $4.00 = $2,304 (ignore $1,703 book equity). Total MV = $1,167 + $2,304 = $3,471.',
            ],
            manualFormula: 'Equity MV = 576 * $4.00; Total MV = D + Equity MV; WACC = w_d*r_d(1-T) + w_c*r_s',
            solutionSteps: [
              {
                label: 'Step 1: Exclude AP ($10) & Compute Market-Value Weights',
                detail:
                  'Exclude Accounts payable and accruals ($10). Total investor debt MV = $47 + $1,120 = $1,167. Common equity MV = 576 shares × $4.00 = $2,304 (never use book equity $1,703). Total MV = $1,167 + $2,304 = $3,471, so w_d = 1,167 / 3,471 = 33.6214% ≈ 33.62% and w_c = 2,304 / 3,471 = 66.3786% ≈ 66.38%.',
                formulaLatex: 'w_d = \\frac{\\$1,167}{\\$3,471} = 33.62\\%, \\qquad w_c = \\frac{576 \\times \\$4.00}{\\$3,471} = \\frac{\\$2,304}{\\$3,471} = 66.38\\%',
                result: 'w_d = 33.62%, w_c = 66.38%',
              },
              {
                label: 'Step 2: After-Tax Debt Cost r_d(1 − T)',
                detail: 'Multiply before-tax debt cost 10.00% by (1 − 0.40) = 0.60 to get 6.00%.',
                formulaLatex: 'r_d(1 - T) = 10.00\\%(1 - 0.40) = 6.00\\%',
                result: '6.00%',
              },
              {
                label: 'Step 3: Market-Value WACC',
                detail:
                  'Blend using unrounded weights and r_s = 14.00%: 0.336214(6.00%) + 0.663786(14.00%) = 2.0173% + 9.2930% = 11.3103% ≈ 11.31%.',
                formulaLatex: '\\text{WACC} = 0.336214(6.00\\%) + 0.663786(14.00\\%) = 2.02\\% + 9.29\\% = 11.31\\%',
                result: '11.31%',
              },
            ],
          },
          {
            id: 'coc_c1_num_4',
            title: 'Problem 10-22(a & b) · Coleman Technologies Capital Sources & Bond YTM',
            sourceRef: 'Brigham & Houston 15e · Integrated Case 10-22(a & b) (pp. 382–383)',
            difficulty: 'Exam Level',
            marks: 8,
            patternTag: 'Bond YTM to r_d(1 − T)',
            matchedExampleIndex: 1,
            prompt:
              '10-22 COST OF CAPITAL Coleman Technologies is considering a major expansion program that has been proposed by the company’s information technology group. Before proceeding with the expansion, the company must estimate its cost of capital. Suppose you are an assistant to Jerry Lehman, the financial vice president. Your first task is to estimate Coleman’s cost of capital. Lehman has provided you with the following data, which he believes may be relevant to your task.\n• The firm’s tax rate is 40%.\n• The current price of Coleman’s 12% coupon, semiannual payment, noncallable bonds with 15 years remaining to maturity, is $1,153.72. Coleman does not use short-term, interest-bearing debt on a permanent basis. New bonds would be privately placed with no flotation cost.\n• The current price of the firm’s 10%, $100.00 par value, quarterly dividend, perpetual preferred stock is $111.10.\n• Coleman’s common stock is currently selling for $50.00 per share. Its last dividend (D_0) was $4.19, and dividends are expected to grow at a constant annual rate of 5% in the foreseeable future. Coleman’s beta is 1.2, the yield on T-bonds is 7%, and the market risk premium is estimated to be 6%. For the bond-yield-plus-risk-premium approach, the firm uses a risk premium of 4%.\n• Coleman’s target capital structure is 30% debt, 10% preferred stock, and 60% common equity.\n\na. 1. What sources of capital should be included when you estimate Coleman’s WACC?\n2. Should the component costs be figured on a before-tax or an after-tax basis?\n3. Should the costs be historical (embedded) costs or new (marginal) costs?\nb. What is the market interest rate on Coleman’s debt and its component cost of debt?',
            parts: [
              { id: 'col_b_rd', label: 'b1. Pre-tax market interest rate r_d (annual nominal)', unit: '%', expected: 10.0, tolerance: 0.05, decimals: 2 },
              { id: 'col_b_rdat', label: 'b2. After-tax component cost of debt r_d(1 − T)', unit: '%', expected: 6.0, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'Semiannual bond: N = 15 × 2 = 30, PMT = (12% / 2) × $1,000 = $60, FV = $1,000, PV = −$1,153.72.',
              'Test r_semi = 5.0%: PV = $60 × PVIFA(5%, 30) + $1,000 / 1.05³⁰ = $1,153.72 → annual r_d = 2 × 5.0% = 10.0%.',
            ],
            manualFormula: '1153.72 = 60 * [1 - (1 + r_semi)^(-30)] / r_semi + 1000 / (1 + r_semi)^30; r_d = 2*r_semi',
            solutionSteps: [
              {
                label: 'a. Qualitative Conceptual Answers (1, 2 & 3)',
                detail:
                  '(1) Include ONLY investor-supplied long-term capital: long-term debt, preferred stock, and common equity (exclude spontaneous accounts payable and accruals; Coleman has no permanent short-term debt). (2) Figure component costs on an after-tax basis because stock value depends on after-tax cash flows (only debt interest receives the 1 − T tax shield). (3) Use new (marginal) costs reflecting today’s market yields, NOT historical (embedded) coupon rates.',
                result: 'Investor capital · After-tax · Marginal',
              },
              {
                label: 'b1. Pre-Tax Annual Market Interest Rate (YTM) r_d',
                detail:
                  'With 15 years remaining and semiannual coupons, N = 30, PMT = $60, FV = $1,000, and PV = −$1,153.72. Testing r_semi = 5.0%: PVIFA(5%, 30) = (1 − 1.05⁻³⁰)/0.05 = 15.37245, so PV = $60(15.37245) + $1,000/1.05³⁰ = $922.35 + $231.38 = $1,153.72 exact. Multiply by 2 for the annual nominal YTM: r_d = 2 × 5.00% = 10.00%.',
                formulaLatex: 'r_d = 2 \\times r_{\\text{semi}} = 2 \\times 5.00\\% = 10.00\\%',
                result: '10.00%',
              },
              {
                label: 'b2. After-Tax Component Cost of Debt r_d(1 − T)',
                detail:
                  'Multiply the 10.00% marginal pre-tax YTM by (1 − 0.40) = 0.60: 10.00%(0.60) = 6.00%. (Ignore the old 12% coupon rate.)',
                formulaLatex: 'r_d(1 - T) = 10.00\\%(1 - 0.40) = 6.00\\%',
                result: '6.00%',
              },
            ],
          },
          {
            id: 'coc_c1_num_5',
            title: 'Problem 10-21(a, Debt & MV Weights) · Skye Computer Balance Sheet',
            sourceRef: 'Brigham & Houston 15e · Problem 10-21 (p. 382)',
            difficulty: 'Challenge',
            marks: 9,
            patternTag: 'Book vs. Market Capital Weights',
            matchedExampleIndex: 2,
            prompt:
              '10-21 CALCULATING THE WACC Here is the condensed 2018 balance sheet for Skye Computer Company (in thousands of dollars):\n\nSkye’s earnings per share last year were $3.20. The common stock sells for $55.00, last year’s dividend (D_0) was $2.10, and a flotation cost of 10% would be required to sell new common stock. Security analysts are projecting that the common dividend will grow at an annual rate of 9%. Skye’s preferred stock pays a dividend of $3.30 per share, and its preferred stock sells for $30.00 per share. The firm’s before-tax cost of debt is 10%, and its marginal tax rate is 35%. The firm’s currently outstanding 10% annual coupon rate, long-term debt sells at par value. The market risk premium is 5%, the risk-free rate is 6%, and Skye’s beta is 1.516. The firm’s total debt, which is the sum of the company’s short-term debt and long-term debt, equals $1.2 million.\n[For Topic 01, compute the after-tax cost of debt and Skye’s market-value capital structure weights w_d, w_p, and w_c, excluding Accounts payable and accruals.]',
            givenTable: {
              headers: ['Assets ($000s)', '2018', 'Liabilities and Equity ($000s)', '2018'],
              rows: [
                ['Current assets', '$2,000', 'Accounts payable and accruals', '$900'],
                ['Net fixed assets', '3,000', 'Short-term debt', '100'],
                ['', '', 'Long-term debt', '1,100'],
                ['', '', 'Preferred stock (10,000 shares)', '250'],
                ['', '', 'Common stock (50,000 shares)', '1,300'],
                ['', '', 'Retained earnings', '1,350'],
                ['', '', 'Total common equity', '$2,650'],
                ['Total assets', '$5,000', 'Total liabilities and equity', '$5,000'],
              ],
            },
            parts: [
              { id: 'sk_rdat', label: 'After-tax cost of debt r_d(1 − T)', unit: '%', expected: 6.5, tolerance: 0.05, decimals: 2 },
              { id: 'sk_wd', label: 'Market-value debt weight w_d', unit: '%', expected: 28.24, tolerance: 0.08, decimals: 2 },
              { id: 'sk_wp', label: 'Market-value preferred weight w_p', unit: '%', expected: 7.06, tolerance: 0.08, decimals: 2 },
              { id: 'sk_wc', label: 'Market-value common equity weight w_c', unit: '%', expected: 64.71, tolerance: 0.08, decimals: 2 },
            ],
            hints: [
              'Watch the tax rate: T = 35% (NOT 40%!). r_d(1 − T) = 10% × (1 − 0.35).',
              'Exclude $900k AP & accruals. Debt MV = $1,200k; Preferred MV = 10,000 × $30 = $300k; Common MV = 50,000 × $55 = $2,750k → Total MV = $4,250k.',
            ],
            manualFormula: 'Total MV = ($100k+$1,100k) + (10k*$30) + (50k*$55) = $4,250k',
            solutionSteps: [
              {
                label: 'Step 1: After-Tax Cost of Debt at T = 35%',
                detail:
                  'Before-tax debt cost r_d = 10.00% (long-term 10% bonds trade at par), and marginal tax rate T = 35%. Compute r_d(1 − T) = 10.00%(1 − 0.35) = 6.50%.',
                formulaLatex: 'r_d(1 - T) = 10.00\\%(1 - 0.35) = 6.50\\%',
                result: '6.50%',
              },
              {
                label: 'Step 2: Exclude AP ($900k) & Value Each Investor Capital Slice at Market',
                detail:
                  'Exclude spontaneous Accounts payable and accruals ($900k). Total debt MV = $100k + $1,100k = $1,200k ($1.2 million). Preferred MV = 10,000 shares × $30.00 = $300k (ignore $250k book). Common equity MV = 50,000 shares × $55.00 = $2,750k (ignore $2,650k book). Total MV = $1,200k + $300k + $2,750k = $4,250k.',
                formulaLatex: 'V_{\\text{total}} = \\$1,200\\text{k} + \\$300\\text{k} + \\$2,750\\text{k} = \\$4,250\\text{k}',
                result: '$4,250k total MV',
              },
              {
                label: 'Step 3: Compute Market-Value Weights w_d, w_p, w_c',
                detail:
                  'w_d = $1,200k / $4,250k = 28.2353% ≈ 28.24%; w_p = $300k / $4,250k = 7.0588% ≈ 7.06%; w_c = $2,750k / $4,250k = 64.7059% ≈ 64.71%. (Sum = 100.01% due to rounding.)',
                formulaLatex: 'w_d = 28.24\\%, \\qquad w_p = 7.06\\%, \\qquad w_c = 64.71\\%',
                result: '28.24% / 7.06% / 64.71%',
              },
            ],
          },
        ],
      },
    },
    {
      id: 'coc-c2',
      number: '02',
      title: 'Cost of Preferred Stock r_p (Sec. 10-4, Eq. 10.3)',
      subtitle: 'Perpetual preferred dividend divided by net issuing price—with zero tax adjustment.',
      intuition: [
        'Preferred stock’s component cost r_p equals its annual preferred dividend D_p divided by current issuing price P_p—or divided by net proceeds P_p(1 - F_p) if flotation costs are incurred (Eq. 10.3).',
        'Crucial contrast with debt: preferred dividends are paid out of AFTER-TAX net income, so the issuing firm receives NO tax deduction! Never multiply r_p by (1 - T).',
        'Note on corporate buyers: in the real market, preferred yields often appear lower than pre-tax bond YTMs (e.g., Coleman’s 9.0% preferred vs. 10.0% debt in Problem 10-22) because corporate investors exclude most dividends received from taxable income—yet the ISSUER receives zero tax deduction on preferred dividends paid!',
      ],
      formulaLatex: 'r_p = \\frac{D_p}{P_p(1 - F_p)} = \\frac{D_p}{P_{p,\\text{net}}}',
      formulaNote: 'Brigham & Houston 15e Equation 10.3 (No corporate tax shield on dividends paid)',
      symbolLegend: [
        {
          symbol: 'r_p',
          fullForm: 'Cost of Preferred Stock',
          meaning: 'Component cost of preferred equity for WACC. Preferred dividends receive NO corporate tax shield — never multiply by (1 − T)!',
          formula: 'r_p = D_p / [P_p(1 − F_p)]',
        },
        {
          symbol: 'D_p',
          fullForm: 'Fixed Annual Preferred Dividend',
          meaning: 'Dollar dividend paid per preferred share each year (or 4 × quarterly dividend D_q).',
        },
        {
          symbol: 'P_p',
          fullForm: 'Gross Preferred Issuing Price',
          meaning: 'Market price per share paid by investors for newly issued preferred stock.',
        },
        {
          symbol: 'F_p',
          fullForm: 'Preferred Flotation Cost (%)',
          meaning: 'Investment banker underwriting percentage fee deducted from P_p when issuing new preferred shares.',
        },
        {
          symbol: 'P_{p,net}',
          fullForm: 'Net Preferred Issuing Proceeds',
          meaning: 'Actual cash per share received by the issuing company after flotation costs: P_p(1 − F_p).',
        },
      ],
      deepExplanation: [
        'Because preferred dividends are equity distributions made out of after-tax income, the issuer pays 100% of r_p without any (1 - T) tax reduction—making after-tax debt (e.g., 10% × 0.60 = 6.0%) cheaper than preferred (9.0%) even when market preferred yields sit below bond YTMs.',
        'If underwriting flotation fees apply (such as 5% in Problem 10-14 Travis), divide D_p by NET proceeds P_p(1 - F_p), NOT the gross market price. (In Allied’s Table 10.1 example, the $10 preferred stock is sold directly to hedge funds at $97.50 with no flotation costs.)',
      ],
      walkthroughs: [
        {
          title: 'Allied Food Products: Cost of Preferred Stock (Eq. 10.3)',
          patternTag: 'Preferred Stock (No Flotation)',
          sourceRef: 'Brigham & Houston 15e · Sec. 10-4 (p. 362)',
          scenario:
            'Allied does not have any preferred stock outstanding, but the company plans to issue some in the future and therefore has included it in its target capital structure. Allied would sell this stock to a few large hedge funds, the stock would have a $10.00 dividend per share, and it would be priced at $97.50 a share. Therefore, Allied’s cost of preferred stock would be 10.3%:\n\n(Footnote 10: This preferred stock would be sold directly to a group of hedge funds, so no flotation costs would be incurred.)',
          steps: [
            {
              label: 'Step 1: Divide Annual Dividend D_p by Issuing Price P_p (No Tax Shield)',
              detail:
                'With zero flotation cost, divide the fixed annual dividend $10.00 by $97.50: $10.00 / $97.50 = 10.2564% ≈ 10.3% (10.26% exact). Do NOT multiply by (1 − T) because preferred dividends are not tax deductible.',
              formulaLatex: 'r_p = \\frac{D_p}{P_p} = \\frac{\\$10.00}{\\$97.50} = 10.26\\% \\;(\\approx 10.3\\%)',
              result: '10.3%',
            },
          ],
          finalAnswer: 'Allied cost of preferred stock r_p = 10.3% (10.26% exact)',
          manualFormula: 'r_p = D_p / P_p  (NO tax adjustment!)',
        },
        {
          title: 'Preferred Stock Flotation Adjustment Formula (Eq. 10.9, g = 0)',
          patternTag: 'Preferred Stock With Flotation',
          sourceRef: 'Brigham & Houston 15e · Sec. 10-4 fn. 10 & Sec. 10-6B fn. 19 (pp. 362, 369)',
          scenario:
            'Footnote 19 (Sec. 10-6B): Flotation costs for preferred stock and bonds are handled similarly to common stock. In both cases, the dollars of flotation costs are deducted from the price of the security, P_p for preferred stock and $1,000 for bonds issued at par. Then for preferred, the cost is found using Equation 10.9 with g = 0.',
          steps: [
            {
              label: 'Step 1: Deduct Underwriting Flotation Fees From Gross Price P_p',
              detail:
                'When percentage flotation cost F_p applies, the issuing firm nets only P_net = P_p(1 − F_p) per share (or P_p minus dollar flotation costs).',
              formulaLatex: 'P_{p,\\text{net}} = P_p(1 - F_p)',
              result: 'P_p(1 − F_p)',
            },
            {
              label: 'Step 2: Apply Equation 10.9 With g = 0 (Still No Tax Shield)',
              detail:
                'Set g = 0 in Equation 10.9 (since traditional preferred pays a fixed perpetual dividend D_p) and divide by net proceeds P_p(1 − F_p). Dividing by a smaller denominator raises r_p above the zero-flotation yield.',
              formulaLatex: 'r_p = \\frac{D_p}{P_p(1 - F_p)} + 0 = \\frac{D_p}{P_{p,\\text{net}}}',
              result: 'D_p / [P_p(1 − F_p)]',
            },
          ],
          finalAnswer: 'With flotation F_p: r_p = D_p / [P_p(1 − F_p)] (NO tax adjustment)',
          manualFormula: 'r_p = D_p / (P_p * (1 - F_p))',
        },
        {
          title: 'Problem ST-2(a): Lancaster Engineering Preferred Stock Component',
          patternTag: 'Preferred Stock (No Flotation)',
          sourceRef: 'Brigham & Houston 15e · Ch. 10 ST-2(a) (p. 377, App. A Verified)',
          scenario:
            'Lancaster Engineering Inc. (LEI) has an optimal capital structure of 25% debt, 15% preferred stock, and 60% common equity. New preferred stock with a dividend of $11.00 can be sold to the public at a price of $95.00 per share. Find the cost of preferred stock r_p.',
          steps: [
            {
              label: 'Step 1: Divide D_p = $11.00 by Price P_p = $95.00',
              detail:
                'Appendix A solution: r_p = Preferred dividend / P_p = $11 / $95 = 0.115789 ≈ 11.58%. Even though LEI’s tax rate is 40%, make NO tax adjustment to preferred stock.',
              formulaLatex: 'r_p = \\frac{\\text{Preferred dividend}}{P_p} = \\frac{\\$11.00}{\\$95.00} = 11.58\\%',
              result: '11.58%',
            },
          ],
          finalAnswer: 'LEI cost of preferred stock r_p = 11.58%',
          manualFormula: 'r_p = D_p / P_p',
        },
      ],
      commonMistake: {
        trap: 'Multiplying r_p by (1 - T) as if preferred dividends were tax-deductible like debt interest',
        whyWrong: 'IRS rules treat preferred dividends as equity distributions, not interest expense. Multiplying by (1 - 0.40) artificially cuts r_p by 40%!',
        howToAvoid: 'Write "(NO tax adjustment!)" immediately beside r_p = D_p / P_{p,net}.',
      },
      practice: {
        mcq: {
          id: 'coc_c2_mcq',
          question:
            'Coleman Technologies’ preferred stock carries higher risk to investors than its bonds, yet the preferred yields 9.0% while pre-tax bond YTM is 10.0% (15e 10-22c). When computing Coleman’s WACC at T = 40%, how do you treat the 9.0% preferred yield vs. the 10.0% bond yield?',
          options: [
            'Adjust bond YTM to 10%(1 - 0.40) = 6.0%, and leave preferred stock at 9.0% with NO (1 - T) adjustment',
            'Multiply BOTH debt (10%) and preferred (9.0%) by (1 - 0.40) to get 6.0% and 5.4%',
            'Multiply only preferred by (1 - 0.40) because corporate buyers get a dividend exclusion',
            'Ignore preferred stock because 9% is below 10%',
          ],
          correctIndex: 0,
          explanation:
            'Corporate buyers’ dividend-received exclusion explains why preferred yields can be lower than bond yields in the market, but the ISSUER gets zero tax deduction for paying preferred dividends—so after-tax cost to Coleman is 9.0% vs. 6.0% for debt!',
        },
        numericals: [
          {
            id: 'coc_c2_num',
            title: 'Problem 10-2 · Torch Industries Cost of Preferred Stock',
            sourceRef: 'Brigham & Houston 15e · Problem 10-2 (p. 378, App. B Verified)',
            difficulty: 'Core',
            marks: 4,
            patternTag: 'Preferred Stock (No Flotation)',
            matchedExampleIndex: 0,
            prompt:
              '10-2 COST OF PREFERRED STOCK Torch Industries can issue perpetual preferred stock at a price of $57.00 a share. The stock would pay a constant annual dividend of $6.00 a share. What is the company’s cost of preferred stock, r_p?',
            parts: [
              { id: 'torch_rp', label: 'Torch Industries cost of preferred r_p', unit: '%', expected: 10.53, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'Use Equation 10.3: r_p = D_p / P_p with D_p = $6.00 and P_p = $57.00.',
            ],
            manualFormula: 'r_p = D_p / P_p',
            solutionSteps: [
              {
                label: 'Zero-Flotation Cost of Preferred Stock (10-2)',
                detail:
                  'Divide annual preferred dividend $6.00 by issuing price $57.00: $6.00 / $57.00 = 10.5263% ≈ 10.53% (no tax adjustment; Appendix B verified).',
                formulaLatex: 'r_p = \\frac{D_p}{P_p} = \\frac{\\$6.00}{\\$57.00} = 10.53\\%',
                result: '10.53%',
              },
            ],
          },
          {
            id: 'coc_c2_num_2',
            title: 'Sec. 10-4 SelfTest · Cost of Preferred Stock',
            sourceRef: 'Brigham & Houston 15e · Sec. 10-4 SelfTest (p. 363)',
            difficulty: 'Core',
            marks: 4,
            patternTag: 'Preferred Stock (No Flotation)',
            matchedExampleIndex: 0,
            prompt:
              'A company’s preferred stock currently trades at $80 per share and pays a $6 annual dividend per share. Ignoring flotation costs, what is the firm’s cost of preferred stock?',
            parts: [
              { id: 'st_rp', label: 'Cost of preferred stock r_p', unit: '%', expected: 7.5, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'Divide the $6 annual dividend by the $80 current price per share.',
            ],
            manualFormula: 'r_p = D_p / P_p',
            solutionSteps: [
              {
                label: 'Divide Annual Dividend by Preferred Price',
                detail:
                  'Ignoring flotation costs, r_p = $6 / $80 = 0.0750 = 7.50% (no tax adjustment; matches inline SelfTest answer).',
                formulaLatex: 'r_p = \\frac{\\$6.00}{\\$80.00} = 7.50\\%',
                result: '7.50%',
              },
            ],
          },
          {
            id: 'coc_c2_num_3',
            title: 'Problem 10-14 · Travis Industries Preferred Cost Including Flotation',
            sourceRef: 'Brigham & Houston 15e · Problem 10-14 (p. 380, App. B Verified)',
            difficulty: 'Exam Level',
            marks: 5,
            patternTag: 'Preferred Stock With Flotation',
            matchedExampleIndex: 1,
            prompt:
              '10-14 COST OF PREFERRED STOCK INCLUDING FLOTATION Travis Industries plans to issue perpetual preferred stock with an $11.00 dividend. The stock is currently selling for $108.50, but flotation costs will be 5% of the market price, so the net price will be $103.08 per share. What is the cost of the preferred stock, including flotation?',
            parts: [
              { id: 'travis_rp', label: 'Travis net cost of preferred stock r_p', unit: '%', expected: 10.67, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'Divide $11.00 by NET issuing proceeds ($108.50 × 0.95 = $103.075, rounded $103.08), NOT the gross market price $108.50!',
            ],
            manualFormula: 'r_p = D_p / [P_p * (1 - F_p)]',
            solutionSteps: [
              {
                label: 'Divide D_p by Net Issuing Proceeds P_p(1 − F_p)',
                detail:
                  'Net proceeds = $108.50 × (1 − 0.05) = $103.075 ($103.08 rounded). Divide $11.00 by $103.075: 10.6718% ≈ 10.67% (using $103.08 gives 10.6713% ≈ 10.67%; Appendix B verified).',
                formulaLatex: 'r_p = \\frac{D_p}{P_p(1 - F_p)} = \\frac{\\$11.00}{\\$108.50(1 - 0.05)} = \\frac{\\$11.00}{\\$103.075} = 10.67\\%',
                result: '10.67%',
              },
            ],
          },
          {
            id: 'coc_c2_num_4',
            title: 'Problem 10-22(c) · Coleman Technologies Preferred Cost & Tax Trap',
            sourceRef: 'Brigham & Houston 15e · Integrated Case 10-22(c) (pp. 382–383)',
            difficulty: 'Challenge',
            marks: 6,
            patternTag: 'Preferred Stock (No Flotation)',
            matchedExampleIndex: 0,
            prompt:
              '10-22 COST OF CAPITAL Coleman Technologies is considering a major expansion program that has been proposed by the company’s information technology group. Before proceeding with the expansion, the company must estimate its cost of capital. Suppose you are an assistant to Jerry Lehman, the financial vice president. Your first task is to estimate Coleman’s cost of capital. Lehman has provided you with the following data, which he believes may be relevant to your task.\n• The firm’s tax rate is 40%.\n• The current price of Coleman’s 12% coupon, semiannual payment, noncallable bonds with 15 years remaining to maturity, is $1,153.72. Coleman does not use short-term, interest-bearing debt on a permanent basis. New bonds would be privately placed with no flotation cost.\n• The current price of the firm’s 10%, $100.00 par value, quarterly dividend, perpetual preferred stock is $111.10.\n• Coleman’s common stock is currently selling for $50.00 per share. Its last dividend (D_0) was $4.19, and dividends are expected to grow at a constant annual rate of 5% in the foreseeable future. Coleman’s beta is 1.2, the yield on T-bonds is 7%, and the market risk premium is estimated to be 6%. For the bond-yield-plus-risk-premium approach, the firm uses a risk premium of 4%.\n• Coleman’s target capital structure is 30% debt, 10% preferred stock, and 60% common equity.\n\nc. 1. What is the firm’s cost of preferred stock?\n2. Coleman’s preferred stock is riskier to investors than its debt, yet the preferred’s yield to investors is lower than the yield to maturity on the debt. Does this suggest that you have made a mistake? (Hint: Think about taxes.)',
            parts: [
              { id: 'col_c_rp', label: 'c1. Nominal cost of preferred stock r_p', unit: '%', expected: 9.0, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'Annual dividend D_p = 10% × $100.00 par = $10.00 ($2.50 per quarter). Divide by P_p = $111.10 with NO (1 − T) tax shield!',
            ],
            manualFormula: 'r_p = D_p / P_p = (0.10 * $100) / $111.10  (no tax adjustment)',
            solutionSteps: [
              {
                label: 'c1. Nominal Cost of Preferred Stock r_p',
                detail:
                  'Annual dividend D_p = 10% × $100.00 = $10.00 ($2.50 quarterly). Divide by price P_p = $111.10 with zero corporate tax deduction: $10.00 / $111.10 = 9.0009% ≈ 9.00%. (Note: on a quarterly compounding basis, EAR = (1 + $2.50/$111.10)⁴ − 1 = 9.31%.)',
                formulaLatex: 'r_p = \\frac{D_p}{P_p} = \\frac{\\$10.00}{\\$111.10} = 9.00\\%',
                result: '9.00%',
              },
              {
                label: 'c2. Why Preferred Yield (9.0%) Can Sit Below Bond YTM (10.0%)',
                detail:
                  'No mistake! Corporations own most preferred stock and can exclude a large share of preferred dividends received from taxable income, whereas bond interest is fully taxable—so corporate investors accept a lower pre-tax yield on preferred than on bonds. However, to the ISSUER (Coleman), preferred dividends are NOT tax deductible, so preferred’s after-tax cost (9.00%) still exceeds debt’s after-tax cost (10.00% × 0.60 = 6.00%).',
                result: 'No mistake — tax effect on investors',
              },
            ],
          },
        ],
      },
    },
    {
      id: 'coc-c3',
      number: '03',
      title: 'Cost of Retained Earnings (r_s): CAPM, DCF & Bond-Yield + Risk Premium (Sec. 10-5, Eq. 10.4–10.8)',
      subtitle: 'Triangulating equity cost using three independent textbook methods.',
      intuition: [
        '15e presents three ways to estimate the cost of internal common equity (retained earnings), r_s: (1) CAPM: r_s = r_RF + (RP_M)b_i; (2) Discounted Cash Flow (DCF): r_s = D_1 / P_0 + g; and (3) Bond-Yield-Plus-Risk-Premium: r_s = r_d + Risk Premium (typically 3%–5%, midpoint 4%).',
        'Because each method relies on different assumptions (beta estimates in CAPM vs. constant growth g in DCF vs. judgmental spread in BY+RP), financial managers compute all available methods and average them—like Allied’s 13.0%, 14.0%, 13.7% → 13.5%, or Coleman’s 14.2%, 13.8%, 14.0% → 14.0%.',
        'Watch how DCF growth g is given: sometimes directly (e.g., 6%), sometimes via Retention Ratio × ROE [g = (1 - Payout) × ROE], and sometimes as a 5-year historical EPS CAGR as in Problem 10-16 (Bouchard Company)!',
      ],
      formulaLatex: '\\begin{gathered} r_s = r_{RF} + (RP_M)b_i \\quad | \\quad r_s = \\frac{D_1}{P_0} + g \\quad | \\quad r_s = r_d + RP_{\\text{equity}} \\\\[4pt] g = \\left(\\frac{EPS_{\\text{end}}}{EPS_{\\text{start}}}\\right)^{1/N} - 1 \\quad | \\quad g = r_s - \\frac{D_1}{P_0} \\quad | \\quad r_s = \\frac{\\text{WACC} - w_d r_d(1 - T)}{w_c} \\end{gathered}',
      formulaNote: 'Brigham & Houston 15e Equations 10.4–10.7 (Three Independent Equity Cost Estimators)',
      symbolLegend: [
        {
          symbol: 'r_s',
          fullForm: 'Cost of Internal Common Equity (Retained Earnings)',
          meaning: 'Opportunity return stockholders could earn elsewhere on reinvested earnings — NOT free! Estimated via 3 methods below.',
        },
        {
          symbol: 'r_RF, RP_M, b_i',
          fullForm: 'CAPM Inputs (Risk-Free Rate, Market Risk Premium, Beta)',
          meaning: 'Method 1 (CAPM from Ch 8): r_s = r_RF + (RP_M)b_i, where RP_M = r_M − r_RF.',
          formula: 'r_s = r_RF + (RP_M) · b_i',
        },
        {
          symbol: 'D_1, P_0, g',
          fullForm: 'DCF Inputs (Next Dividend, Current Price, Growth Rate)',
          meaning: 'Method 2 (Discounted Cash Flow from Ch 9): r_s = D_1 / P_0 + g (where g can come from historical EPS CAGR or ROE × retention).',
          formula: 'r_s = D_1 / P_0 + g',
        },
        {
          symbol: 'r_d + RP_equity',
          fullForm: 'Bond-Yield-Plus-Risk-Premium Method',
          meaning: 'Method 3: adds a judgmental equity risk premium (3%–5%) directly onto the firm’s own pre-tax bond yield r_d.',
        },
      ],
      deepExplanation: [
        'Common stockholders own both retained earnings and paid-in capital. Retaining net income instead of paying dividends deprives investors of reinvesting at rate r_s on equivalent-risk stocks—making r_s the strict opportunity cost of internal equity.',
        'Exam problems frequently combine DCF, CAPM, and Bond-Yield+RP (typically adding 3%–5% to the firm’s own pre-tax bond yield r_d). When all three appear without weights, take the simple arithmetic mean.',
      ],
      walkthroughs: [
        {
          title: 'Allied Food Products: CAPM Approach (Eq. 10.5)',
          patternTag: 'CAPM Approach',
          sourceRef: 'Brigham & Houston 15e · Sec. 10-5A (p. 365)',
          scenario:
            'Assume that in today’s market, r_RF = 5.6%, the market risk premium is RP_M = 5.0%, and Allied’s beta is 1.48. Using the CAPM approach, Allied’s cost of equity is estimated to be 13.0%:',
          steps: [
            {
              label: 'Step 1: Substitute r_RF, RP_M, and Beta Into Equation 10.5',
              detail:
                'Notice RP_M = 5.0% is ALREADY the market risk premium (r_M − r_RF), so do NOT subtract r_RF again. Compute 5.6% + (5.0%)(1.48) = 5.6% + 7.4% = 13.0%.',
              formulaLatex: 'r_s = r_{RF} + (RP_M)b_i = 5.6\\% + (5.0\\%)(1.48) = 13.0\\%',
              result: '13.0%',
            },
          ],
          finalAnswer: 'Allied CAPM cost of equity r_s = 13.0%',
          manualFormula: 'r_s = r_RF + (RP_M) * b_i = r_RF + (r_M - r_RF) * b_i',
        },
        {
          title: 'Allied Food Products: Bond-Yield-Plus-Risk-Premium Approach',
          patternTag: 'BY+RP Approach',
          sourceRef: 'Brigham & Houston 15e · Sec. 10-5B (pp. 365–366)',
          scenario:
            'Empirical studies suggest that the risk premium on a firm’s stock over its own bonds generally ranges from 3 to 5 percentage points. For example, given that Allied’s bonds yield 10%, its cost of equity might be estimated as follows:\nThe bonds of a riskier company might have a higher yield, 12%, in which case the estimated cost of equity would be 16%:',
          steps: [
            {
              label: 'Step 1: Add Midpoint Risk Premium (4.0%) to Pre-Tax Bond Yield',
              detail:
                'Use the midpoint of the 3%–5% judgmental range (4.0%) added to the firm’s own pre-tax bond yield: Allied = 10.0% + 4.0% = 14.0% (range 13% to 15%).',
              formulaLatex: 'r_s = \\text{Bond yield} + \\text{Risk premium} = 10.0\\% + 4.0\\% = 14.0\\%',
              result: '14.0%',
            },
            {
              label: 'Step 2: Compare Against a Riskier Firm (12% Bond Yield)',
              detail:
                'For a riskier firm whose bonds yield 12.0%, adding the same 4.0% midpoint risk premium produces 12.0% + 4.0% = 16.0%.',
              formulaLatex: 'r_s = 12.0\\% + 4.0\\% = 16.0\\%',
              result: '16.0%',
            },
          ],
          finalAnswer: 'Allied BY+RP r_s = 14.0% (range 13%–15%) · Riskier firm = 16.0%',
          manualFormula: 'r_s = r_d + Risk Premium (3% to 5%, midpoint 4%)',
        },
        {
          title: 'Allied Food Products: DCF Approach (Eq. 10.8) & Averaging',
          patternTag: 'DCF Approach (Eq. 10.8)',
          sourceRef: 'Brigham & Houston 15e · Sec. 10-5C & 10-5D (p. 367)',
          scenario:
            'To illustrate the DCF approach, Allied’s stock sells for $23.06, its next expected dividend is $1.25, and analysts expect its growth rate to be 8.3%. Thus, Allied’s expected and required rates of return (hence, its cost of retained earnings) are estimated to be 13.7%:\n\n(Sec. 10-5D: In our examples, Allied’s estimated cost of equity was 13.0% by the CAPM, 14.0% by the bond-yield-plus-risk premium method, and 13.7% by the DCF method. For Allied, we used a range of 13% to 14%; Allied then used 13.5% as the final estimate of its cost of retained earnings, r_s, when it calculated its WACC.)',
          steps: [
            {
              label: 'Step 1: Compute Dividend Yield D_1 / P_0 & Add Expected Growth g',
              detail:
                'D_1 = $1.25 is already next year’s expected dividend. Divide by P_0 = $23.06 to get $1.25 / $23.06 = 5.42% (textbook rounds to 5.4%), then add g = 8.3%: 5.4% + 8.3% = 13.7% (exact 13.72%).',
              formulaLatex: '\\hat{r}_s = r_s = \\frac{\\$1.25}{\\$23.06} + 8.3\\% = 5.4\\% + 8.3\\% = 13.7\\%',
              result: '13.7%',
            },
            {
              label: 'Step 2: Reconcile All Three Estimates (Sec. 10-5D)',
              detail:
                'Compare CAPM (13.0%), BY+RP (14.0%), and DCF (13.7%): arithmetic mean = (13.0% + 14.0% + 13.7%) / 3 = 13.57%; using judgment within the 13%–14% range, Allied selects r_s = 13.5%.',
              formulaLatex: '\\text{Range: } 13.0\\%\\text{–}14.0\\% \\implies \\text{Allied final } r_s = 13.5\\%',
              result: '13.5%',
            },
          ],
          finalAnswer: 'Allied DCF r_s = 13.7% · Final blended estimate r_s = 13.5%',
          manualFormula: 'r_s = D_1 / P_0 + g',
        },
        {
          title: 'Sec. 10-5 SelfTest: Triangulating CAPM, DCF & BY+RP',
          patternTag: 'All-3 Methods Combined',
          sourceRef: 'Brigham & Houston 15e · Sec. 10-5 SelfTest (p. 368)',
          scenario:
            'Suppose you are an analyst with the following data: r_RF = 5.5%, r_M − r_RF = 6%, b = 0.8, D_1 = $1.00, P_0 = $25.00, g = 6%, and r_d = firm’s bond yield = 6.5%. What is this firm’s cost of equity using the CAPM, DCF, and bond-yield-plus-risk-premium approaches? Use the midrange of the judgmental risk premium for the bond-yield-plus-risk-premium approach.',
          steps: [
            {
              label: 'Step 1: CAPM Approach',
              detail: 'r_M − r_RF = 6.0% is already the market risk premium. Compute 5.5% + 0.8(6.0%) = 5.5% + 4.8% = 10.3%.',
              formulaLatex: 'r_s = 5.5\\% + (6.0\\%)(0.8) = 10.3\\%',
              result: '10.3%',
            },
            {
              label: 'Step 2: DCF Approach',
              detail: 'D_1 = $1.00, P_0 = $25.00, g = 6.0%: $1.00 / $25.00 + 6.0% = 4.0% + 6.0% = 10.0%.',
              formulaLatex: 'r_s = \\frac{\\$1.00}{\\$25.00} + 6.0\\% = 10.0\\%',
              result: '10.0%',
            },
            {
              label: 'Step 3: Bond-Yield-Plus-Risk-Premium Approach',
              detail: 'Add the midrange 4.0% risk premium to pre-tax bond yield r_d = 6.5%: 6.5% + 4.0% = 10.5%.',
              formulaLatex: 'r_s = 6.5\\% + 4.0\\% = 10.5\\%',
              result: '10.5%',
            },
          ],
          finalAnswer: 'CAPM = 10.3% · DCF = 10.0% · Bond yield + RP = 10.5%',
          manualFormula: 'CAPM: r_RF + (r_M-r_RF)b | DCF: D_1/P_0 + g | BY+RP: r_d + 4%',
        },
      ],
      commonMistake: {
        trap: 'Confusing Market Return r_M with Market Risk Premium RP_M in CAPM, or treating Retained Earnings as free (0% cost)',
        whyWrong: 'In Problem 10-6, "average return on the market is 13%" is r_M, so RP_M = 13% - 6% = 7%. Plugging 13% directly into RP_M double-counts r_RF!',
        howToAvoid: 'Underline "return on the market (r_M)" vs. "market risk premium (RP_M = r_M - r_RF)" before writing CAPM.',
      },
      practice: {
        mcq: {
          id: 'coc_c3_mcq',
          question:
            'Why is there a positive cost r_s associated with using Retained Earnings instead of issuing new common stock (15e Sec. 10-5 & 10-22 d.1)?',
          options: [
            'Because retained earnings belong to stockholders who could reinvest dividends in equally risky securities earning r_s (opportunity cost)',
            'Because the IRS charges a 15% retained earnings penalty tax if dividends are withheld',
            'Because retained earnings must always be repaid to banks in 10 years',
            'Actually there is no cost: retained earnings cost 0%',
          ],
          correctIndex: 0,
          explanation:
            'If management cannot earn at least r_s on retained funds, it should distribute them as dividends so investors can earn r_s on the open market.',
        },
        numericals: [
          {
            id: 'coc_c3_num',
            title: 'Problem 10-3 · Pearson Motors Implied Cost of Common Equity',
            sourceRef: 'Brigham & Houston 15e · Problem 10-3 (p. 378)',
            difficulty: 'Core',
            marks: 5,
            patternTag: 'Implied r_s From WACC',
            matchedExampleIndex: 2,
            prompt:
              '10-3 COST OF COMMON EQUITY Pearson Motors has a target capital structure of 30% debt and 70% common equity, with no preferred stock. The yield to maturity on the company’s outstanding bonds is 9%, and its tax rate is 40%. Pearson’s CFO estimates that the company’s WACC is 10.50%. What is Pearson’s cost of common equity?',
            parts: [
              { id: 'pearson_rs', label: 'Pearson cost of common equity r_s', unit: '%', expected: 12.69, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              '10.50% = 0.30 × 9%(1 − 0.40) + 0.70 × r_s → 10.50% = 1.62% + 0.70 r_s.',
            ],
            manualFormula: 'r_s = [WACC - w_d * r_d * (1 - T)] / w_c',
            solutionSteps: [
              {
                label: 'Back-Solve Cost of Common Equity r_s From WACC',
                detail:
                  'After-tax debt cost = 9.00%(1 − 0.40) = 5.40%. Debt contribution = 0.30 × 5.40% = 1.62%. Solve 10.50% = 1.62% + 0.70 r_s → r_s = (10.50% − 1.62%) / 0.70 = 8.88% / 0.70 = 12.6857% ≈ 12.69%.',
                formulaLatex: 'r_s = \\frac{10.50\\% - 0.30(9.00\\%)(1 - 0.40)}{0.70} = \\frac{8.88\\%}{0.70} = 12.69\\%',
                result: '12.69%',
              },
            ],
          },
          {
            id: 'coc_c3_num_2',
            title: 'Problem 10-6 · Callahan Technologies Cost of Common Equity (3 Methods)',
            sourceRef: 'Brigham & Houston 15e · Problem 10-6 (p. 379, App. B Verified)',
            difficulty: 'Core',
            marks: 8,
            patternTag: 'All-3 Methods Combined',
            matchedExampleIndex: 3,
            prompt:
              '10-6 COST OF COMMON EQUITY The future earnings, dividends, and common stock price of Callahan Technologies Inc. are expected to grow 6% per year. Callahan’s common stock currently sells for $22.00 per share, its last dividend was $2.00, and it will pay a $2.12 dividend at the end of the current year.\na. Using the DCF approach, what is its cost of common equity?\nb. If the firm’s beta is 1.2, the risk-free rate is 6%, and the average return on the market is 13%, what will be the firm’s cost of common equity using the CAPM approach?\nc. If the firm’s bonds earn a return of 11%, based on the bond-yield-plus-risk-premium approach, what will be r_s? Use the midpoint of the risk premium range discussed in Section 10-5 in your calculations.\nd. If you have equal confidence in the inputs used for the three approaches, what is your estimate of Callahan’s cost of common equity?',
            parts: [
              { id: 'cal_dcf', label: 'a. DCF cost of common equity r_s', unit: '%', expected: 15.64, tolerance: 0.06, decimals: 2 },
              { id: 'cal_capm', label: 'b. CAPM cost of common equity r_s', unit: '%', expected: 14.4, tolerance: 0.05, decimals: 2 },
              { id: 'cal_byrp', label: 'c. BY+RP cost of common equity r_s', unit: '%', expected: 15.0, tolerance: 0.05, decimals: 2 },
              { id: 'cal_avg', label: 'd. Equal-confidence average r_s', unit: '%', expected: 15.0, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'In part a, D_1 = $2.12 is already next year’s dividend ($2.00 × 1.06). Do NOT multiply it by 1.06 again!',
              'In part b, "average return on the market is 13%" is r_M — subtract r_RF = 6% first to get RP_M = 7%!',
            ],
            manualFormula: 'DCF: D_1/P_0 + g | CAPM: r_RF + (r_M-r_RF)b | BY+RP: r_d + 4%',
            solutionSteps: [
              {
                label: 'a. Discounted Cash Flow (DCF) Approach',
                detail:
                  'Next dividend D_1 = $2.12, P_0 = $22.00, g = 6.00%: $2.12 / $22.00 + 6.00% = 9.6364% + 6.00% = 15.6364% ≈ 15.64% (App. B rounds to 15.6%).',
                formulaLatex: 'r_s = \\frac{\\$2.12}{\\$22.00} + 6.00\\% = 15.64\\%',
                result: '15.64%',
              },
              {
                label: 'b. Capital Asset Pricing Model (CAPM) Approach',
                detail:
                  'Market risk premium RP_M = r_M − r_RF = 13.00% − 6.00% = 7.00%. Multiply by beta = 1.2 and add r_RF = 6.00%: 6.00% + (7.00%)(1.2) = 14.40%.',
                formulaLatex: 'r_s = 6.00\\% + (13.00\\% - 6.00\\%)(1.2) = 14.40\\%',
                result: '14.40%',
              },
              {
                label: 'c. Bond-Yield-Plus-Risk-Premium Approach',
                detail:
                  'Add the midpoint of the 3%–5% range (4.00%) to the firm’s bond yield 11.00%: 11.00% + 4.00% = 15.00%.',
                formulaLatex: 'r_s = 11.00\\% + 4.00\\% = 15.00\\%',
                result: '15.00%',
              },
              {
                label: 'd. Equal-Confidence Average Cost of Equity',
                detail:
                  'Average all three methods: (15.6% + 14.4% + 15.0%) / 3 = 15.00% (App. B verified; unrounded 15.6364% gives 15.01%).',
                formulaLatex: 'r_s = \\frac{15.6\\% + 14.4\\% + 15.0\\%}{3} = 15.00\\%',
                result: '15.00%',
              },
            ],
          },
          {
            id: 'coc_c3_num_3',
            title: 'Problem 10-16 · Bouchard Company Historical EPS Growth & DCF',
            sourceRef: 'Brigham & Houston 15e · Problem 10-16 (p. 380, App. B Verified)',
            difficulty: 'Exam Level',
            marks: 7,
            patternTag: 'DCF Approach (Eq. 10.8)',
            matchedExampleIndex: 2,
            prompt:
              '10-16 COST OF COMMON EQUITY The Bouchard Company’s EPS was $6.50 in 2018, up from $4.42 in 2013. The company pays out 40% of its earnings as dividends, and its common stock sells for $36.00.\na. Calculate the past growth rate in earnings. (Hint: This is a 5-year growth period.)\nb. The last dividend was D_0 = 0.4($6.50) = $2.60. Calculate the next expected dividend, D_1, assuming that the past growth rate continues.\nc. What is Bouchard’s cost of retained earnings, r_s?',
            parts: [
              { id: 'bouch_g', label: 'a. Past 5-year EPS growth rate g', unit: '%', expected: 8.02, tolerance: 0.08, decimals: 2 },
              { id: 'bouch_d1', label: 'b. Next expected dividend D_1', unit: '$', expected: 2.81, tolerance: 0.03, decimals: 2 },
              { id: 'bouch_rs', label: 'c. Cost of retained earnings r_s', unit: '%', expected: 15.81, tolerance: 0.08, decimals: 2 },
            ],
            hints: [
              'Compound growth over 5 years: g = ($6.50 / $4.42)^(1/5) − 1.',
              'App. B rounds g = 8%, giving D_1 = $2.60(1.08) = $2.81 and r_s = $2.81/$36.00 + 8% = 15.81%.',
            ],
            manualFormula: 'g = (EPS_2018 / EPS_2013)^(1/5) - 1; D_1 = D_0(1+g); r_s = D_1/P_0 + g',
            solutionSteps: [
              {
                label: 'a. 5-Year Historical EPS Growth Rate g',
                detail:
                  'From 2013 ($4.42) to 2018 ($6.50) is 5 compounding periods: g = ($6.50 / $4.42)^(1/5) − 1 = 1.080185 − 1 = 8.0185% ≈ 8.02% (App. B rounds to 8%).',
                formulaLatex: 'g = \\left(\\frac{\\$6.50}{\\$4.42}\\right)^{1/5} - 1 = 8.02\\% \\;(\\text{App. B: } 8\\%)',
                result: '8.02%',
              },
              {
                label: 'b. Next Expected Dividend D_1',
                detail:
                  'D_0 = 0.40($6.50) = $2.60. Grow by g: $2.60(1.080185) = $2.8085 ≈ $2.81 (using App. B rounded g = 8%: $2.60 × 1.08 = $2.808 ≈ $2.81).',
                formulaLatex: 'D_1 = D_0(1 + g) = \\$2.60(1.0802) = \\$2.81',
                result: '$2.81',
              },
              {
                label: 'c. Cost of Retained Earnings r_s',
                detail:
                  'Using App. B inputs (D_1 = $2.81, g = 8.00%): r_s = $2.81 / $36.00 + 8.00% = 7.8056% + 8.00% = 15.8056% ≈ 15.81% (unrounded g = 8.0185% gives 15.82%).',
                formulaLatex: 'r_s = \\frac{\\$2.81}{\\$36.00} + 8.00\\% = 15.81\\%',
                result: '15.81%',
              },
            ],
          },
          {
            id: 'coc_c3_num_4',
            title: 'Problem 10-17 · Sidman Products Implied Growth Rate g & Next EPS',
            sourceRef: 'Brigham & Houston 15e · Problem 10-17 (p. 380)',
            difficulty: 'Exam Level',
            marks: 6,
            patternTag: 'DCF Approach (Eq. 10.8)',
            matchedExampleIndex: 2,
            prompt:
              '10-17 CALCULATION OF g AND EPS Sidman Products’s common stock currently sells for $60.00 a share. The firm is expected to earn $5.40 per share this year and to pay a year-end dividend of $3.60, and it finances only with common equity.\na. If investors require a 9% return, what is the expected growth rate?\nb. If Sidman reinvests retained earnings in projects whose average return is equal to the stock’s expected rate of return, what will be next year’s EPS? (Hint: Refer to Equation 9.4 in Chapter 9.)',
            parts: [
              { id: 'sid_g', label: 'a. Expected constant growth rate g', unit: '%', expected: 3.0, tolerance: 0.05, decimals: 2 },
              { id: 'sid_eps1', label: 'b. Expected next-year EPS_1', unit: '$', expected: 5.56, tolerance: 0.02, decimals: 2 },
            ],
            hints: [
              'Rearrange DCF Eq. 10.8 for g: g = r_s − D_1 / P_0.',
              'Check Eq. 9.4: Retention ratio = ($5.40 − $3.60) / $5.40 = 1/3, and ROE = r_s = 9% → g = (1/3)(9%) = 3.00%!',
            ],
            manualFormula: 'g = r_s - D_1 / P_0; EPS_1 = EPS_0 * (1 + g)',
            solutionSteps: [
              {
                label: 'a. Solve Expected Growth Rate g From DCF Equation 10.8',
                detail:
                  'Rearrange r_s = D_1 / P_0 + g: g = 9.00% − ($3.60 / $60.00) = 9.00% − 6.00% = 3.00%. (Cross-check via Eq. 9.4: Retention ratio = ($5.40 − $3.60) / $5.40 = 1/3, ROE = 9.00%, so g = ROE × Retention = 9.00% × 1/3 = 3.00%.)',
                formulaLatex: 'g = r_s - \\frac{D_1}{P_0} = 9.00\\% - \\frac{\\$3.60}{\\$60.00} = 3.00\\%',
                result: '3.00%',
              },
              {
                label: 'b. Compute Next Year’s Expected EPS_1',
                detail:
                  'Because reinvested earnings earn ROE = r_s = 9.00%, earnings also grow at g = 3.00%: EPS_1 = $5.40 × (1 + 0.03) = $5.562 ≈ $5.56.',
                formulaLatex: '\\text{EPS}_1 = \\text{EPS}_0(1 + g) = \\$5.40(1.03) = \\$5.56',
                result: '$5.56',
              },
            ],
          },
          {
            id: 'coc_c3_num_5',
            title: 'Problem 10-20 · Foust Company 10-Year EPS CAGR, r_s & WACC',
            sourceRef: 'Brigham & Houston 15e · Problem 10-20 (p. 381, App. B Verified)',
            difficulty: 'Challenge',
            marks: 10,
            patternTag: 'DCF Approach (Eq. 10.8)',
            matchedExampleIndex: 2,
            prompt:
              '10-20 WACC The following table gives Foust Company’s earnings per share for the last 10 years. The common stock, 7.8 million shares outstanding, is now (1/1/19) selling for $65.00 per share. The expected dividend at the end of the current year (12/31/19) is 55% of the 2018 EPS. Because investors expect past trends to continue, g may be based on the historical earnings growth rate. (Note that 9 years of growth are reflected in the 10 years of data.)\n\nThe current interest rate on new debt is 9%; Foust’s marginal tax rate is 40%, and its target capital structure is 40% debt and 60% equity.\na. Calculate Foust’s after-tax cost of debt and common equity. Calculate the cost of equity as r_s = D_1/P_0 + g.\nb. Find Foust’s WACC.',
            givenTable: {
              headers: ['Year', 'EPS', 'Year', 'EPS'],
              rows: [
                ['2009', '$3.90', '2014', '$5.73'],
                ['2010', '4.21', '2015', '6.19'],
                ['2011', '4.55', '2016', '6.68'],
                ['2012', '4.91', '2017', '7.22'],
                ['2013', '5.31', '2018', '7.80'],
              ],
            },
            parts: [
              { id: 'foust_rdat', label: 'a1. After-tax cost of debt r_d(1 − T)', unit: '%', expected: 5.4, tolerance: 0.05, decimals: 2 },
              { id: 'foust_g', label: 'a2. 9-year historical EPS growth rate g', unit: '%', expected: 8.01, tolerance: 0.05, decimals: 2 },
              { id: 'foust_d1', label: 'a3. Expected dividend D_1 (12/31/19)', unit: '$', expected: 4.29, tolerance: 0.03, decimals: 2 },
              { id: 'foust_rs', label: 'a4. Cost of common equity r_s', unit: '%', expected: 14.61, tolerance: 0.08, decimals: 2 },
              { id: 'foust_wacc', label: 'b. Foust Company WACC', unit: '%', expected: 10.92, tolerance: 0.08, decimals: 2 },
            ],
            hints: [
              '10 years of data (2009–2018) contain N = 9 compounding intervals: g = ($7.80 / $3.90)^(1/9) − 1 = 2^(1/9) − 1.',
              'D_1 is ALREADY defined as 55% of 2018 EPS: 0.55 × $7.80 = $4.29 (do NOT grow it again!).',
            ],
            manualFormula: 'g = (7.80 / 3.90)^(1/9) - 1; D_1 = 0.55 * 7.80; r_s = D_1/P_0 + g',
            solutionSteps: [
              {
                label: 'a1. After-Tax Cost of Debt r_d(1 − T)',
                detail: 'r_d(1 − T) = 9.00%(1 − 0.40) = 5.40% (App. B verified).',
                formulaLatex: 'r_d(1 - T) = 9.00\\%(1 - 0.40) = 5.40\\%',
                result: '5.40%',
              },
              {
                label: 'a2. 9-Year Historical EPS Growth Rate g',
                detail:
                  'EPS doubled over 9 years from 2009 ($3.90) to 2018 ($7.80): g = ($7.80 / $3.90)^(1/9) − 1 = 2^(1/9) − 1 = 8.0060% ≈ 8.01%.',
                formulaLatex: 'g = \\left(\\frac{\\$7.80}{\\$3.90}\\right)^{1/9} - 1 = 2^{1/9} - 1 = 8.01\\%',
                result: '8.01%',
              },
              {
                label: 'a3 & a4. Expected Dividend D_1 & Cost of Common Equity r_s',
                detail:
                  'D_1 = 0.55 × $7.80 = $4.29. Dividend yield = $4.29 / $65.00 = 6.6000%. Add g = 8.0060%: r_s = 6.6000% + 8.0060% = 14.6060% ≈ 14.61% (App. B rounds to 14.6%).',
                formulaLatex: 'r_s = \\frac{\\$4.29}{\\$65.00} + 8.006\\% = 6.60\\% + 8.006\\% = 14.61\\%',
                result: '14.61%',
              },
              {
                label: 'b. Foust Company WACC',
                detail:
                  'Blend 40% debt (5.40% after-tax) and 60% common equity (14.6060%): 0.40(5.40%) + 0.60(14.6060%) = 2.1600% + 8.7636% = 10.9236% ≈ 10.92% (App. B verified).',
                formulaLatex: '\\text{WACC} = 0.40(5.40\\%) + 0.60(14.606\\%) = 2.16\\% + 8.76\\% = 10.92\\%',
                result: '10.92%',
              },
            ],
          },
        ],
      },
    },
    {
      id: 'coc-c4',
      number: '04',
      title: 'Flotation Costs (r_e) & Retained Earnings Breakpoint (BP_RE) (Sec. 10-6, Eq. 10.9–10.10)',
      subtitle: 'Accounting for new equity issuing fees and marginal WACC jump points.',
      intuition: [
        'When a firm’s capital budget exhausts retained earnings and forces it to issue NEW common stock, underwriters charge a percentage flotation cost F. As shown in Eq. 10.9, flotation reduces net proceeds per share from P_0 to P_0(1 - F), raising equity cost from r_s to r_e = D_1 / [P_0(1 - F)] + g.',
        'How big can the capital budget grow before hitting r_e? Compute the Retained Earnings Breakpoint (Eq. 10.10): BP_RE = Addition to Retained Earnings / Equity Weight w_c. Up to BP_RE, WACC uses r_s; for every capital dollar above BP_RE, WACC uses r_e!',
        'When BOTH cheap debt and retained earnings have breakpoints (Problem 10-10 Olsen Outfitters), find BOTH breakpoints (BP_RE and BP_debt), locate where the total expansion dollar sits, and blend the marginal costs active on that last dollar!',
      ],
      formulaLatex: '\\begin{gathered} r_e = \\frac{D_1}{P_0(1 - F)} + g \\qquad F = \\frac{P_0 - P_{\\text{net}}}{P_0} \\qquad BP_{RE} = \\frac{\\text{Addition to RE}}{w_c} \\\\[4pt] \\text{ROE} = \\frac{NI}{\\text{Equity}} \\qquad \\text{Retention } b = \\frac{g}{\\text{ROE}} \\qquad \\text{Payout} = 1 - \\frac{g}{\\text{ROE}} \\end{gathered}',
      formulaNote: 'Brigham & Houston 15e Equations 10.9 & 10.10 (External Equity & Breakpoint)',
      symbolLegend: [
        {
          symbol: 'r_e',
          fullForm: 'Cost of Newly Issued External Common Stock',
          meaning: 'Higher equity cost incurred once internal Retained Earnings run out and the firm sells new common shares with underwriting fees.',
          formula: 'r_e = D_1 / [P_0(1 − F)] + g',
        },
        {
          symbol: 'F',
          fullForm: 'Common Stock Flotation Cost (%)',
          meaning: 'Percentage underwriting fee deducted from market price P_0, shrinking net proceeds to P_net = P_0(1 − F).',
        },
        {
          symbol: 'D_1, P_0, g',
          fullForm: 'Next Dividend, Current Price & Growth Rate',
          meaning: 'Standard DCF equity terms; note flotation cost F only adjusts the dividend yield D_1 / [P_0(1 − F)], NOT g.',
        },
        {
          symbol: 'BP_RE',
          fullForm: 'Retained Earnings Breakpoint',
          meaning: 'Maximum total capital budget a firm can fund before exhausting internal Retained Earnings and jumping from r_s to r_e.',
          formula: 'BP_RE = Addition to RE / w_c',
        },
        {
          symbol: 'w_c',
          fullForm: 'Target Common Equity Weight',
          meaning: 'Fraction of the target capital structure funded by common equity (e.g., 0.50 or 0.60).',
        },
      ],
      deepExplanation: [
        'Notice that flotation F shrinks ONLY the cash the company pockets per share [P_0(1 - F)], leaving investors’ long-run dividend growth rate g completely untouched outside the fraction bar.',
        'Once total capital raised crosses BP_RE (or any low-cost debt breakpoint BP_debt), the marginal cost of capital jumps stepwise upward for every incremental dollar beyond the breakpoint.',
      ],
      walkthroughs: [
        {
          title: 'Flotation Costs: Approach 1 (Project Cost) vs. Approach 2 (Allied Eq. 10.9)',
          patternTag: 'Equity Cost With Flotation',
          sourceRef: 'Brigham & Houston 15e · Sec. 10-6A & 10-6B (pp. 368–369)',
          scenario:
            'Approach 1 (Sec. 10-6A): Consider a 1-year project with an initial cost (not including flotation costs) of $100 million. After 1 year, the project is expected to produce an inflow of $115 million. Therefore, its expected rate of return is $115/$100 − 1 = 0.15 = 15.0%. However, if the project requires the company to raise $100 million of new capital and incur $2 million of flotation costs, the total upfront cost will rise to $102 million, which will lower the expected rate of return to $115/$102 − 1 = 0.1275 = 12.75%.\n\nApproach 2 (Sec. 10-6B): Assuming that Allied has a flotation cost of 10%, its cost of new common equity, r_e, would be calculated using D_1 = $1.25, P_0 = $23.06, g = 8.3%, and previously estimated r_s = 13.5% (pure DCF = 13.7%).',
          steps: [
            {
              label: 'Step 1 (Approach 1): Add Flotation Costs to Initial Project Outlay',
              detail:
                'Total upfront outlay rises from $100M to $102M, lowering the 1-year project return from 15.0% to $115M / $102M − 1 = 12.7451% ≈ 12.75%.',
              formulaLatex: 'r_{\\text{proj}} = \\frac{\\$115\\text{M}}{\\$100\\text{M} + \\$2\\text{M}} - 1 = 12.75\\%',
              result: '12.75%',
            },
            {
              label: 'Step 2 (Approach 2): Adjust Net Proceeds P_0(1 − F) in Eq. 10.9',
              detail:
                'Compute net proceeds P_0(1 − F) = $23.06(1 − 0.10) = $20.754 ($20.75 in text). Divide D_1 = $1.25 by $20.75 and add g = 8.3% outside the fraction: 6.02% + 8.3% = 14.32% (text 14.3%).',
              formulaLatex: 'r_e = \\frac{\\$1.25}{\\$23.06(1 - 0.10)} + 8.3\\% = \\frac{\\$1.25}{\\$20.75} + 8.3\\% = 6.0\\% + 8.3\\% = 14.3\\%',
              result: '14.3%',
            },
            {
              label: 'Step 3: Compute Flotation Cost Adjustment & External Equity Cost r_e',
              detail:
                'Flotation cost adjustment = Adjusted DCF cost − Pure DCF cost = 14.3% − 13.7% = 0.6%. Add to Allied’s blended r_s = 13.5% to obtain r_e = 13.5% + 0.6% = 14.1%.',
              formulaLatex: 'r_e = r_s + (14.3\\% - 13.7\\%) = 13.5\\% + 0.6\\% = 14.1\\%',
              result: '14.1%',
            },
          ],
          finalAnswer: 'Approach 1: 12.75% · Approach 2: DCF r_e = 14.3%, Adj = 0.6%, External r_e = 14.1%',
          manualFormula: 'r_e = D_1 / [P_0(1 - F)] + g',
        },
        {
          title: 'Allied Food Products: Retained Earnings Breakpoint BP_RE (Eq. 10.10)',
          patternTag: 'Retained Earnings Breakpoint',
          sourceRef: 'Brigham & Houston 15e · Sec. 10-6C (p. 370)',
          scenario:
            'Allied’s addition to retained earnings in 2019 is expected to be $66 million (as we will see later in Chapter 17), and its target capital structure consists of 45% debt, 2% preferred, and 53% equity. Calculate its retained earnings breakpoint for 2019 and verify the financing mix at the breakpoint.',
          steps: [
            {
              label: 'Step 1: Divide Addition to Retained Earnings by Target Equity Fraction',
              detail:
                'Using Equation 10.10: Retained earnings breakpoint = $66M / 0.53 = $124.528M ≈ $124.5 million.',
              formulaLatex: 'BP_{RE} = \\frac{\\text{Addition to retained earnings}}{w_c} = \\frac{\\$66\\text{M}}{0.53} = \\$124.5\\text{M}',
              result: '$124.5M',
            },
            {
              label: 'Step 2: Verify the Exact Capital Structure Proof',
              detail:
                'A capital budget of $124.5M is financed with 0.45($124.5M) = $56M debt, 0.02($124.5M) = $2.5M preferred stock, and 0.53($124.5M) = $66M retained earnings. Beyond $124.5M, equity must come from new common stock at r_e = 14.1%.',
              formulaLatex: '0.45(\\$124.5) + 0.02(\\$124.5) + 0.53(\\$124.5) = \\$56 + \\$2.5 + \\$66 = \\$124.5\\text{M}',
              result: 'Verified ($66M RE)',
            },
          ],
          finalAnswer: 'BP_RE = $124.5 million ($124.53M exact)',
          manualFormula: 'BP_RE = Addition to RE / w_c  (same pattern: BP_debt = Debt tier / w_d)',
        },
        {
          title: 'Sec. 10-6C SelfTest: New External Equity r_e & Firm A Breakpoint',
          patternTag: 'Flotation r_e & BP_RE Quick Check',
          sourceRef: 'Brigham & Houston 15e · Sec. 10-6C SelfTest (p. 370)',
          scenario:
            '1. A firm’s common stock has D_1 = $1.50, P_0 = $30.00, g = 5%, and F = 4%. If the firm must issue new stock, what is its cost of new external equity?\n2. Suppose Firm A plans to retain $100 million of earnings for the year. It wants to finance its capital budget using a target capital structure of 46% debt, 3% preferred, and 51% common equity. How large could its capital budget be before it must issue new common stock?',
          steps: [
            {
              label: 'Step 1: External Equity Cost r_e (4% Flotation)',
              detail:
                'Net proceeds P_0(1 − F) = $30.00(0.96) = $28.80. Divide D_1 = $1.50 by $28.80 and add g = 5%: 5.2083% + 5.00% = 10.2083% ≈ 10.21%.',
              formulaLatex: 'r_e = \\frac{\\$1.50}{\\$30.00(1 - 0.04)} + 5\\% = \\frac{\\$1.50}{\\$28.80} + 5\\% = 10.21\\%',
              result: '10.21%',
            },
            {
              label: 'Step 2: Firm A Retained Earnings Breakpoint BP_RE',
              detail:
                'Divide $100 million retained earnings by the 51% target common equity weight: $100M / 0.51 = $196.0784M ≈ $196.08 million.',
              formulaLatex: 'BP_{RE} = \\frac{\\$100\\text{M}}{0.51} = \\$196.08\\text{M}',
              result: '$196.08 million',
            },
          ],
          finalAnswer: 'r_e = 10.21% · BP_RE = $196.08 million',
          manualFormula: 'r_e = D_1 / [P_0(1-F)] + g; BP_RE = RE / w_c',
        },
      ],
      commonMistake: {
        trap: 'Dividing the ENTIRE (D_1 / P_0 + g) by (1 - F) instead of ONLY dividing D_1 by P_0(1 - F)',
        whyWrong: 'Investors still demand total growth g = 6%; underwriters take fees ONLY out of the issuing price P_0, not out of future growth g!',
        howToAvoid: 'Write the fraction bar ONLY under D_1: r_e = D_1 / [P_0(1 - F)] + g.',
      },
      practice: {
        mcq: {
          id: 'coc_c4_mcq',
          question:
            'A company expects $40M in retained earnings this year and maintains a 50% equity / 50% debt target capital structure. If its capital budget is $90M, what happens to its Marginal WACC after passing $80M (BP_RE)?',
          options: [
            'Marginal WACC steps UP on every dollar beyond $80M because the equity slice shifts from r_s to higher-cost external equity r_e',
            'Marginal WACC drops because the firm spreads fixed flotation fees over more projects',
            'Retained earnings breakpoint equals $40M, not $80M',
            'Nothing happens to WACC because equity flotation affects only debt',
          ],
          correctIndex: 0,
          explanation:
            'BP_RE = $40M / 0.50 = $80M. Because the $90M budget exceeds $80M, external equity (r_e > r_s) is required beyond $80M, raising marginal WACC.',
        },
        numericals: [
          {
            id: 'coc_c4_num',
            title: 'Problem 10-4 · Jarett & Sons Equity With & Without Flotation',
            sourceRef: 'Brigham & Houston 15e · Problem 10-4 (p. 378, App. B Verified)',
            difficulty: 'Core',
            marks: 5,
            patternTag: 'Equity Cost With Flotation',
            matchedExampleIndex: 0,
            prompt:
              '10-4 COST OF EQUITY WITH AND WITHOUT FLOTATION Jarett & Sons’s common stock currently trades at $30.00 a share. It is expected to pay an annual dividend of $1.00 a share at the end of the year (D_1 = $1.00), and the constant growth rate is 4% a year.\na. What is the company’s cost of common equity if all of its equity comes from retained earnings?\nb. If the company issued new stock, it would incur a 10% flotation cost. What would be the cost of equity from new stock?',
            parts: [
              { id: 'jar_rs', label: 'a. Cost of retained earnings r_s', unit: '%', expected: 7.33, tolerance: 0.05, decimals: 2 },
              { id: 'jar_re', label: 'b. Cost of new common stock r_e', unit: '%', expected: 7.7, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'For part b, adjust ONLY the denominator under D_1: P_net = $30.00(1 − 0.10) = $27.00, leaving + 4% outside.',
            ],
            manualFormula: 'r_s = D_1/P_0 + g; r_e = D_1/[P_0(1-F)] + g',
            solutionSteps: [
              {
                label: 'a. Cost of Retained Earnings r_s',
                detail:
                  'r_s = $1.00 / $30.00 + 4.00% = 3.3333% + 4.00% = 7.3333% ≈ 7.33% (App. B verified).',
                formulaLatex: 'r_s = \\frac{\\$1.00}{\\$30.00} + 4.00\\% = 7.33\\%',
                result: '7.33%',
              },
              {
                label: 'b. Cost of New Common Stock r_e (10% Flotation)',
                detail:
                  'Net proceeds = $30.00(1 − 0.10) = $27.00. Compute $1.00 / $27.00 + 4.00% = 3.7037% + 4.00% = 7.7037% ≈ 7.70% (App. B verified).',
                formulaLatex: 'r_e = \\frac{\\$1.00}{\\$30.00(0.90)} + 4.00\\% = \\frac{\\$1.00}{\\$27.00} + 4.00\\% = 7.70\\%',
                result: '7.70%',
              },
            ],
          },
          {
            id: 'coc_c4_num_2',
            title: 'Problem 10-7 · Evanec Company Flotation Cost F & External Equity r_e',
            sourceRef: 'Brigham & Houston 15e · Problem 10-7 (p. 379)',
            difficulty: 'Core',
            marks: 6,
            patternTag: 'Equity Cost With Flotation',
            matchedExampleIndex: 0,
            prompt:
              '10-7 COST OF COMMON EQUITY WITH AND WITHOUT FLOTATION The Evanec Company’s next expected dividend, D_1, is $3.18; its growth rate is 6%; and its common stock now sells for $36.00. New stock (external equity) can be sold to net $32.40 per share.\na. What is Evanec’s cost of retained earnings, r_s?\nb. What is Evanec’s percentage flotation cost, F?\nc. What is Evanec’s cost of new common stock, r_e?',
            parts: [
              { id: 'ev_rs', label: 'a. Cost of retained earnings r_s', unit: '%', expected: 14.83, tolerance: 0.05, decimals: 2 },
              { id: 'ev_f', label: 'b. Percentage flotation cost F', unit: '%', expected: 10.0, tolerance: 0.05, decimals: 2 },
              { id: 'ev_re', label: 'c. Cost of new common stock r_e', unit: '%', expected: 15.81, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'Flotation fee per share = $36.00 − $32.40 = $3.60. Express as a percentage of gross price $36.00.',
            ],
            manualFormula: 'F = (P_0 - P_net) / P_0; r_e = D_1 / P_net + g',
            solutionSteps: [
              {
                label: 'a. Cost of Retained Earnings r_s',
                detail:
                  '$3.18 / $36.00 + 6.00% = 8.8333% + 6.00% = 14.8333% ≈ 14.83%.',
                formulaLatex: 'r_s = \\frac{\\$3.18}{\\$36.00} + 6.00\\% = 14.83\\%',
                result: '14.83%',
              },
              {
                label: 'b. Percentage Flotation Cost F',
                detail:
                  'Dollar flotation fee = $36.00 − $32.40 = $3.60. Divide by gross price $36.00: $3.60 / $36.00 = 10.00%.',
                formulaLatex: 'F = \\frac{\\$36.00 - \\$32.40}{\\$36.00} = 10.00\\%',
                result: '10.00%',
              },
              {
                label: 'c. Cost of New Common Stock r_e',
                detail:
                  'Divide D_1 = $3.18 by net proceeds $32.40 and add g = 6.00%: 9.8148% + 6.00% = 15.8148% ≈ 15.81%.',
                formulaLatex: 'r_e = \\frac{\\$3.18}{\\$32.40} + 6.00\\% = 15.81\\%',
                result: '15.81%',
              },
            ],
          },
          {
            id: 'coc_c4_num_3',
            title: 'Problem 10-13 · Banyan Co. Dividend-Yield Flotation Shortcut',
            sourceRef: 'Brigham & Houston 15e · Problem 10-13 (p. 380)',
            difficulty: 'Exam Level',
            marks: 5,
            patternTag: 'Equity Cost With Flotation',
            matchedExampleIndex: 0,
            prompt:
              '10-13 COST OF COMMON EQUITY WITH FLOTATION Banyan Co.’s common stock currently sells for $46.75 per share. The growth rate is a constant 6%, and the company has an expected dividend yield of 5%. The expected long-run dividend payout ratio is 20%, and the expected return on equity (ROE) is 7.5%. New stock can be sold to the public at the current price, but a flotation cost of 5% would be incurred. What would be the cost of new equity?',
            parts: [
              { id: 'ban_re', label: 'Banyan cost of new equity r_e', unit: '%', expected: 11.26, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'Expected dividend yield D_1 / P_0 = 5% is already given! Divide 5% by (1 − 0.05), then add g = 6%.',
              'The payout ratio (20%) and ROE (7.5%) are distractors here because constant growth g = 6% is explicitly given.',
            ],
            manualFormula: 'r_e = (D_1 / P_0) / (1 - F) + g',
            solutionSteps: [
              {
                label: 'Divide Expected Dividend Yield by (1 − F) and Add g',
                detail:
                  'Because D_1 / P_0 = 5.00%, F = 5.00%, and g = 6.00% are already given (payout and ROE are extra distractor data), substitute into r_e = (D_1 / P_0) / (1 − F) + g: 5.00% / 0.95 + 6.00% = 5.2632% + 6.00% = 11.2632% ≈ 11.26%.',
                formulaLatex: 'r_e = \\frac{5.00\\%}{1 - 0.05} + 6.00\\% = 5.263\\% + 6.00\\% = 11.26\\%',
                result: '11.26%',
              },
            ],
          },
          {
            id: 'coc_c4_num_4',
            title: 'Problem 10-10 · Olsen Outfitters Double Breakpoints & Last-Dollar WACC',
            sourceRef: 'Brigham & Houston 15e · Problem 10-10 (pp. 379–380, App. B Verified)',
            difficulty: 'Exam Level',
            marks: 8,
            patternTag: 'Retained Earnings Breakpoint',
            matchedExampleIndex: 1,
            prompt:
              '10-10 WACC Olsen Outfitters Inc. believes that its optimal capital structure consists of 55% common equity and 45% debt, and its tax rate is 40%. Olsen must raise additional capital to fund its upcoming expansion. The firm will have $4 million of retained earnings with a cost of r_s = 11%. New common stock in an amount up to $8 million would have a cost of r_e = 12.5%. Furthermore, Olsen can raise up to $4 million of debt at an interest rate of r_d = 9% and an additional $5 million of debt at r_d = 13%. The CFO estimates that a proposed expansion would require an investment of $8.2 million. What is the WACC for the last dollar raised to complete the expansion?',
            parts: [
              { id: 'ols_bpre', label: 'Retained earnings breakpoint BP_RE', unit: '$M', expected: 7.27, tolerance: 0.05, decimals: 2 },
              { id: 'ols_bpd', label: 'Low-cost debt breakpoint BP_debt', unit: '$M', expected: 8.89, tolerance: 0.05, decimals: 2 },
              { id: 'ols_wacc', label: 'WACC on the $8.2M-th dollar', unit: '%', expected: 9.31, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'BP_RE = $4M / 0.55; BP_debt = $4M / 0.45. Check where $8.2M sits between those two breakpoints!',
            ],
            manualFormula: 'BP_X = Available X / w_X; WACC = w_d * r_d(1-T) + w_c * r_e',
            solutionSteps: [
              {
                label: 'Step 1: Locate Both Breakpoints (BP_RE & BP_debt)',
                detail:
                  'BP_RE = $4.0M / 0.55 = $7.2727M ≈ $7.27M. BP_debt = $4.0M / 0.45 = $8.8889M ≈ $8.89M.',
                formulaLatex: 'BP_{RE} = \\frac{\\$4.0\\text{M}}{0.55} = \\$7.27\\text{M}, \\qquad BP_{\\text{debt}} = \\frac{\\$4.0\\text{M}}{0.45} = \\$8.89\\text{M}',
                result: '$7.27M and $8.89M',
              },
              {
                label: 'Step 2: Select Active Marginal Costs at $8.2M & Blend WACC',
                detail:
                  'Since $7.27M < $8.20M < $8.89M, the last dollar has crossed BP_RE (must use new equity r_e = 12.50%) while remaining BELOW BP_debt (still uses initial debt r_d = 9.00%, after-tax 9.00% × 0.60 = 5.40%). Blend: 0.45(5.40%) + 0.55(12.50%) = 2.430% + 6.875% = 9.305% ≈ 9.31% (App. B verified).',
                formulaLatex: '\\text{WACC}_{\\$8.2\\text{M}} = 0.45(9.0\\%)(0.60) + 0.55(12.5\\%) = 2.43\\% + 6.875\\% = 9.31\\%',
                result: '9.31%',
              },
            ],
          },
          {
            id: 'coc_c4_num_5',
            title: 'Problem 10-15 · Kahn Inc. Implied r_s, Growth Rate g & Payout Ratio',
            sourceRef: 'Brigham & Houston 15e · Problem 10-15 (p. 380)',
            difficulty: 'Challenge',
            marks: 9,
            patternTag: 'Flotation r_e & BP_RE Quick Check',
            matchedExampleIndex: 2,
            prompt:
              '10-15 WACC AND COST OF COMMON EQUITY Kahn Inc. has a target capital structure of 60% common equity and 40% debt to fund its $10 billion in operating assets. Furthermore, Kahn Inc. has a WACC of 13%, a before-tax cost of debt of 10%, and a tax rate of 40%. The company’s retained earnings are adequate to provide the common equity portion of its capital budget. Its expected dividend next year (D_1) is $3, and the current stock price is $35.\na. What is the company’s expected growth rate?\nb. If the firm’s net income is expected to be $1.1 billion, what portion of its net income is the firm expected to pay out as dividends? (Hint: Refer to Equation 9.4 in Chapter 9.)',
            parts: [
              { id: 'kahn_rs', label: 'Cost of retained earnings r_s (from WACC)', unit: '%', expected: 17.67, tolerance: 0.05, decimals: 2 },
              { id: 'kahn_g', label: 'a. Expected growth rate g', unit: '%', expected: 9.1, tolerance: 0.05, decimals: 2 },
              { id: 'kahn_pay', label: 'b. Expected dividend payout ratio', unit: '%', expected: 50.39, tolerance: 0.25, decimals: 2 },
            ],
            hints: [
              'Retained earnings are adequate, so WACC uses r_s: 13% = 0.40 × 10%(0.60) + 0.60 × r_s.',
              'Equity = 60% × $10B = $6.0B → ROE = $1.1B / $6.0B = 18.333%. Use Eq. 9.4: g = ROE × (1 − Payout).',
            ],
            manualFormula: 'g = r_s - D_1/P_0; ROE = NI / Equity; Payout = 1 - g / ROE',
            solutionSteps: [
              {
                label: 'Step 1: Back-Solve r_s From WACC (Retained Earnings Sufficient)',
                detail:
                  'After-tax debt = 10.00%(1 − 0.40) = 6.00%. Substitute into 13.00% = 0.40(6.00%) + 0.60 r_s → r_s = (13.00% − 2.40%) / 0.60 = 10.60% / 0.60 = 17.6667% ≈ 17.67%.',
                formulaLatex: 'r_s = \\frac{13.00\\% - 0.40(6.00\\%)}{0.60} = \\frac{10.60\\%}{0.60} = 17.67\\%',
                result: '17.67%',
              },
              {
                label: 'a. Solve Expected Growth Rate g',
                detail:
                  'Subtract expected dividend yield D_1 / P_0 = $3 / $35 = 8.5714% from r_s = 17.6667%: g = 17.6667% − 8.5714% = 9.0952% ≈ 9.10%.',
                formulaLatex: 'g = 17.6667\\% - \\frac{\\$3.00}{\\$35.00} = 9.10\\%',
                result: '9.10%',
              },
              {
                label: 'b. Implied Dividend Payout Ratio (Eq. 9.4)',
                detail:
                  'Common equity = 60% × $10B = $6.0B, so ROE = $1.1B / $6.0B = 18.3333%. From g = ROE × (1 − Payout): Payout = 1 − g / ROE = 1 − (9.0952% / 18.3333%) = 1 − 0.4961 = 50.39%.',
                formulaLatex: '\\text{Payout} = 1 - \\frac{9.0952\\%}{18.3333\\%} = 50.39\\%',
                result: '50.39%',
              },
            ],
          },
        ],
      },
    },
    {
      id: 'coc-c5',
      number: '05',
      title: 'Composite Weighted Average Cost of Capital (WACC), Market-Value Weights & Divisional Risk (Sec. 10-7 to 10-9)',
      subtitle: 'Allied Table 10.1 synthesis and avoiding single-hurdle-rate capital misallocation.',
      intuition: [
        'When target capital structure is not given directly, compute weights using MARKET VALUES—Shares × Current Share Price for equity and current market value for debt—NEVER balance-sheet book equity! And always exclude spontaneous Accounts Payable & Accruals from the total.',
        'In 15e Section 10-9, a firm with divisions of different risk (say, a safe division at 7%, average at 10%, and high-risk at 13%) MUST adjust each project’s hurdle rate for risk. Applying the flat 10% corporate WACC to all divisions automatically rejects safe value-creating projects (like 9% > 7%) and accepts risky value-destroying projects (like 11% < 13%)!',
      ],
      formulaLatex: '\\begin{gathered} \\text{WACC} = w_d r_d(1 - T) + w_p r_p + w_c r_s \\qquad w_d = \\frac{r_s - \\text{WACC}}{r_s - r_d(1 - T)} \\\\[4pt] \\text{Divisional Hurdle} = \\text{WACC} \\pm \\text{Risk Adjustment} \\end{gathered}',
      formulaNote: 'Brigham & Houston 15e Equation 10.1 & Sec. 10-9 Divisional Risk-Adjusted Hurdle Rates',
      symbolLegend: [
        {
          symbol: 'WACC',
          fullForm: 'Weighted Average Cost of Capital',
          meaning: 'Blended after-tax marginal cost of all investor-supplied capital — the discount hurdle rate for average-risk projects.',
          formula: 'WACC = w_d r_d(1 − T) + w_p r_p + w_c r_s',
        },
        {
          symbol: 'w_d, w_p, w_c',
          fullForm: 'Target Capital Structure Weights (Debt, Preferred, Common)',
          meaning: 'Market-value or target fractions of Debt, Preferred, and Common Equity summing to 1.00 (never include Accounts Payable or Accruals!).',
        },
        {
          symbol: 'r_d(1 − T)',
          fullForm: 'After-Tax Cost of Debt',
          meaning: 'Pre-tax bond YTM r_d reduced by the corporate interest tax shield (1 − T).',
        },
        {
          symbol: 'r_p & r_s / r_e',
          fullForm: 'Costs of Preferred & Common Equity',
          meaning: 'Use r_s while total capital budget ≤ BP_RE, and switch to r_e once budget exceeds BP_RE.',
        },
        {
          symbol: 'BP_RE',
          fullForm: 'Retained Earnings Breakpoint',
          meaning: 'Capital budget threshold where WACC steps up because internal retained earnings are exhausted.',
        },
      ],
      deepExplanation: [
        'Market values outperform historical accounting book figures because shareholders evaluate returns against what their shares are worth TODAY (Shares × P_0), not original paid-in par value.',
        'Under Sec. 10-9, composite WACC applies strictly to average-risk investments. Adding +2% to +3% for risky R&D divisions and subtracting 2% for stable utility divisions prevents misallocating capital.',
      ],
      walkthroughs: [
        {
          title: 'Allied Food Products: Composite WACC With RE vs. New Stock (Sec. 10-7)',
          patternTag: 'Composite WACC (Eq. 10.1)',
          sourceRef: 'Brigham & Houston 15e · Sec. 10-7 & Table 10.1 (pp. 358, 371)',
          scenario:
            'Allied’s target capital structure calls for 45% debt, 2% preferred stock, and 53% common equity. Earlier we saw that its before-tax cost of debt is 10.0%; its after-tax cost of debt is r_d(1 − T) = 10%(0.6) = 6.0%; its cost of preferred stock is 10.3%; its cost of common equity from retained earnings is 13.5% (and r_e = 14.1% if issuing new common stock); and its marginal tax rate is 40%. Compute Allied’s WACC (1) with retained earnings and (2) with new common stock.',
          steps: [
            {
              label: 'Step 1: WACC With Retained Earnings (r_s = 13.5%)',
              detail:
                'Substitute target weights [45%, 2%, 53%] into Equation 10.1: 0.45(10%)(0.6) + 0.02(10.3%) + 0.53(13.5%) = 2.700% + 0.206% + 7.155% = 10.061% ≈ 10.1% (using unrounded r_p = 10.2564% gives 10.060%).',
              formulaLatex: '\\text{WACC} = 0.45(10\\%)(0.6) + 0.02(10.3\\%) + 0.53(13.5\\%) = 10.1\\%',
              result: '10.1% (10.06%)',
            },
            {
              label: 'Step 2: WACC With New Common Stock (r_e = 14.1%)',
              detail:
                'Replace r_s = 13.5% with r_e = 14.1%: 0.45(10%)(0.6) + 0.02(10.3%) + 0.53(14.1%) = 2.700% + 0.206% + 7.473% = 10.379% ≈ 10.4% (unrounded r_p gives 10.378%).',
              formulaLatex: '\\text{WACC} = 0.45(10\\%)(0.6) + 0.02(10.3\\%) + 0.53(14.1\\%) = 10.4\\%',
              result: '10.4% (10.38%)',
            },
          ],
          finalAnswer: 'WACC_RE = 10.1% (10.06%) · WACC_new = 10.4% (10.38%)',
          manualFormula: 'WACC = w_d * r_d(1-T) + w_p * r_p + w_c * r_s (or r_e)',
        },
        {
          title: 'Sec. 10-7 SelfTest: Firm A WACC & Capital Budget Cutoff',
          patternTag: 'WACC Hurdle & Step-Up',
          sourceRef: 'Brigham & Houston 15e · Sec. 10-7 SelfTest (p. 371)',
          scenario:
            'Firm A has the following data: Target capital structure of 46% debt, 3% preferred, and 51% common equity; Tax rate = 40%; r_d = 7%; r_p = 7.5%; r_s = 11.5%; and r_e = 12.5%.\n1. What is the firm’s WACC if it does not issue any new stock?\n2. What is Firm A’s WACC if it issues new common stock?\n3. Firm A has 11 equally risky capital budgeting projects, each costing $19.608 million and each having an expected rate of return of 8.25%. Firm A’s retained earnings breakpoint is $196.08 million. The firm’s WACC using retained earnings is 8.0% but increases to 8.5% if new equity must be issued. The company invests in projects where the expected return exceeds the cost of capital. How much capital should Firm A raise and invest? Why?',
          steps: [
            {
              label: 'Step 1: WACC Without New Stock (r_s = 11.5%)',
              detail:
                '0.46(7.0%)(1 − 0.40) + 0.03(7.5%) + 0.51(11.5%) = 1.932% + 0.225% + 5.865% = 8.022% ≈ 8.02%.',
              formulaLatex: '\\text{WACC}_{RE} = 0.46(4.2\\%) + 0.03(7.5\\%) + 0.51(11.5\\%) = 8.02\\%',
              result: '8.02%',
            },
            {
              label: 'Step 2: WACC With New Common Stock (r_e = 12.5%)',
              detail:
                '0.46(4.2%) + 0.03(7.5%) + 0.51(12.5%) = 1.932% + 0.225% + 6.375% = 8.532% ≈ 8.53%.',
              formulaLatex: '\\text{WACC}_{\\text{new}} = 1.932\\% + 0.225\\% + 6.375\\% = 8.53\\%',
              result: '8.53%',
            },
            {
              label: 'Step 3: Optimal Capital Budget Cutoff',
              detail:
                'The first 10 projects require 10 × $19.608M = $196.08M (= BP_RE) and earn 8.25% > 8.0% WACC (ACCEPT). The 11th project forces new equity, pushing WACC to 8.5% > 8.25% return (REJECT).',
              formulaLatex: '10 \\times \\$19.608\\text{M} = \\$196.08\\text{M} \\quad (\\text{11th: } 8.25\\% < 8.5\\%)',
              result: '$196.08 million',
            },
          ],
          finalAnswer: 'WACC_RE = 8.02% · WACC_new = 8.53% · Invest $196.08 million (10 projects)',
          manualFormula: 'Accept projects while Expected Return > Marginal WACC',
        },
        {
          title: 'Firm A: Divisional Costs of Capital & Hurdle Rate Errors (Sec. 10-9)',
          patternTag: 'Divisional Risk-Adjusted WACC',
          sourceRef: 'Brigham & Houston 15e · Sec. 10-9, Figs. 10.1 & 10.2 (pp. 374–375)',
          scenario:
            'For example, assume that Firm A (the average-risk firm with a composite WACC of 10%) has two divisions, L and H. Division L has relatively little risk, and if it were operated as a separate firm, its WACC would be 7%. Division H has higher risk, and its divisional cost of capital is 13%. Because the two divisions are of equal size, Firm A’s composite WACC is calculated as 0.50(7%) + 0.50(13%) = 10%. However, it would be a mistake to use this 10% WACC for either division. To see this point, assume that Division L is considering a relatively low-risk project with an expected return of 9%, and Division H is considering a higher-risk project with an expected return of 11%.',
          steps: [
            {
              label: 'Step 1: Compare Each Project Against Its Own Risk-Adjusted Hurdle',
              detail:
                'Division L (low risk): 9% expected return > 7% divisional WACC → ACCEPT. Division H (high risk): 11% expected return < 13% divisional WACC → REJECT.',
              formulaLatex: '\\text{Div L: } 9\\% > 7\\%\\;(\\text{Accept}), \\qquad \\text{Div H: } 11\\% < 13\\%\\;(\\text{Reject})',
              result: 'Accept L, Reject H',
            },
            {
              label: 'Step 2: Contrast With the Flat 10% Corporate WACC Error',
              detail:
                'Applying Firm A’s composite 10% WACC to both divisions reverses BOTH decisions: Division H would wrongly accept 11% (> 10%), while Division L would wrongly reject 9% (< 10%)—making the firm riskier and eroding shareholder value.',
              formulaLatex: '\\text{Flat 10\\% mistake: Reject L } (9\\%<10\\%), \\; \\text{Accept H } (11\\%>10\\%)',
              result: 'Both decisions reversed!',
            },
          ],
          finalAnswer: 'Use divisional hurdles: Accept Division L (9% > 7%), Reject Division H (11% < 13%)',
          manualFormula: 'Accept iff Return > Risk-Adjusted Divisional WACC',
        },
      ],
      commonMistake: {
        trap: 'Using book value of common equity instead of Market Value (Shares × P_0), or accepting high-risk projects at the lower composite WACC',
        whyWrong: 'Book equity ignores growth and market prices, understating true equity weight; and misapplying composite WACC shifts the firm toward excessive risky ventures.',
        howToAvoid: 'Compute Equity MV = Shares × P_0 first, and apply Risk-Adjusted Hurdle Rates (WACC ± Divisional Risk Premium) in Sec. 10-9 problems.',
      },
      practice: {
        mcq: {
          id: 'coc_c5_mcq',
          question:
            'Ziege Systems (15e 10-19) has a 10% composite WACC and evaluates Low-Risk projects at 8% (-2%) and High-Risk projects at 12% (+2%). Project B (High-Risk) returns 11.5% and Project D (Low-Risk vs Average) — consider Low-Risk Project C returning 9.5%. Using composite 10% flatly instead of risk-adjusting would cause which pair of errors?',
          options: [
            'Wrongly ACCEPT High-Risk Project B (11.5% < 12% hurdle) and wrongly REJECT Low-Risk Project C (9.5% > 8% hurdle)',
            'Correctly accept Project B and reject Project C',
            'Reject both projects regardless of hurdle rate',
            'Lower the risk-free rate by 2%',
          ],
          correctIndex: 0,
          explanation:
            'A flat 10% hurdle mistakes risky 11.5% for a winner (false accept, destroying value since required 12%) and safe 9.5% for a loser (false reject, passing up NPV > 0 since required 8%).',
        },
        numericals: [
          {
            id: 'coc_c5_num',
            title: 'Problem 10-5 · Midwest Water Works Project Selection',
            sourceRef: 'Brigham & Houston 15e · Problem 10-5 (p. 379)',
            difficulty: 'Core',
            marks: 5,
            patternTag: 'WACC Hurdle & Step-Up',
            matchedExampleIndex: 1,
            prompt:
              '10-5 PROJECT SELECTION Midwest Water Works estimates that its WACC is 10.5%. The company is considering the following capital budgeting projects:\n\nAssume that each of these projects is just as risky as the firm’s existing assets and that the firm may accept all the projects or only some of them. Which set of projects should be accepted? Explain.',
            givenTable: {
              headers: ['Project', 'Size', 'Rate of Return'],
              rows: [
                ['A', '$1 million', '12.0%'],
                ['B', '2 million', '11.5'],
                ['C', '2 million', '11.2'],
                ['D', '2 million', '11.0'],
                ['E', '1 million', '10.7'],
                ['F', '1 million', '10.3'],
                ['G', '1 million', '10.2'],
              ],
            },
            parts: [
              { id: 'mid_bud', label: 'Total accepted capital budget ($M)', unit: '$M', expected: 8.0, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'All projects have average risk, so compare each project’s rate of return directly against WACC = 10.5%.',
            ],
            manualFormula: 'Accept all projects with Rate of Return > 10.5%',
            solutionSteps: [
              {
                label: 'Select Projects Exceeding 10.5% WACC & Sum Budget',
                detail:
                  'Because all projects have the same risk as existing assets, accept every project earning more than 10.5%: A ($1M, 12.0%), B ($2M, 11.5%), C ($2M, 11.2%), D ($2M, 11.0%), and E ($1M, 10.7%). Reject F ($1M, 10.3% < 10.5%) and G ($1M, 10.2% < 10.5%). Total optimal budget = $1M + $2M + $2M + $2M + $1M = $8.00M.',
                formulaLatex: '\\text{Accept A, B, C, D, E} \\implies \\$1 + \\$2 + \\$2 + \\$2 + \\$1 = \\$8.00\\text{M}',
                result: '$8.00M (A–E)',
              },
            ],
          },
          {
            id: 'coc_c5_num_2',
            title: 'Problem 10-8 · Palencia Paints Cost of Equity & WACC',
            sourceRef: 'Brigham & Houston 15e · Problem 10-8 (p. 379, App. B Verified)',
            difficulty: 'Core',
            marks: 6,
            patternTag: 'Composite WACC (Eq. 10.1)',
            matchedExampleIndex: 0,
            prompt:
              '10-8 COST OF COMMON EQUITY AND WACC Palencia Paints Corporation has a target capital structure of 35% debt and 65% common equity, with no preferred stock. Its before-tax cost of debt is 8%, and its marginal tax rate is 40%. The current stock price is P_0 = $22.00. The last dividend was D_0 = $2.25, and it is expected to grow at a 5% constant rate. What is its cost of common equity and its WACC?',
            parts: [
              { id: 'pal_rs', label: 'Cost of common equity r_s', unit: '%', expected: 15.74, tolerance: 0.05, decimals: 2 },
              { id: 'pal_wacc', label: 'Palencia Paints WACC', unit: '%', expected: 11.91, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'Remember to grow D_0 = $2.25 by 1.05 to obtain D_1 = $2.3625 before dividing by $22.00!',
            ],
            manualFormula: 'r_s = D_0(1+g)/P_0 + g; WACC = 0.35*r_d(1-T) + 0.65*r_s',
            solutionSteps: [
              {
                label: 'Step 1: Cost of Common Equity r_s',
                detail:
                  'D_1 = $2.25(1.05) = $2.3625. Compute r_s = $2.3625 / $22.00 + 5.00% = 10.7386% + 5.00% = 15.7386% ≈ 15.74% (App. B verified).',
                formulaLatex: 'r_s = \\frac{\\$2.25(1.05)}{\\$22.00} + 5.00\\% = 15.74\\%',
                result: '15.74%',
              },
              {
                label: 'Step 2: Composite WACC',
                detail:
                  'After-tax debt = 8.00%(1 − 0.40) = 4.80%. Blend: 0.35(4.80%) + 0.65(15.7386%) = 1.6800% + 10.2301% = 11.9101% ≈ 11.91% (App. B verified).',
                formulaLatex: '\\text{WACC} = 0.35(4.80\\%) + 0.65(15.7386\\%) = 11.91\\%',
                result: '11.91%',
              },
            ],
          },
          {
            id: 'coc_c5_num_3',
            title: 'Problem 10-11 · Hook Industries Debt Weight Back-Solve',
            sourceRef: 'Brigham & Houston 15e · Problem 10-11 (p. 380)',
            difficulty: 'Exam Level',
            marks: 7,
            patternTag: 'Composite WACC (Eq. 10.1)',
            matchedExampleIndex: 0,
            prompt:
              '10-11 WACC AND PERCENTAGE OF DEBT FINANCING Hook Industries’s capital structure consists solely of debt and common equity. It can issue debt at r_d = 11%, and its common stock currently pays a $2.00 dividend per share (D_0 = $2.00). The stock’s price is currently $24.75, its dividend is expected to grow at a constant rate of 7% per year, its tax rate is 35%, and its WACC is 13.95%. What percentage of the company’s capital structure consists of debt?',
            parts: [
              { id: 'hk_rs', label: 'Cost of common equity r_s', unit: '%', expected: 15.65, tolerance: 0.05, decimals: 2 },
              { id: 'hk_wd', label: 'Percentage of debt financing w_d', unit: '%', expected: 19.97, tolerance: 0.15, decimals: 2 },
            ],
            hints: [
              'Watch T = 35%! r_d(1 − T) = 11%(0.65) = 7.15%; D_1 = $2.00(1.07) = $2.14.',
              'Set 13.95% = w_d(7.15%) + (1 − w_d)(15.6465%) and solve for w_d.',
            ],
            manualFormula: 'w_d = (r_s - WACC) / (r_s - r_d(1-T))',
            solutionSteps: [
              {
                label: 'Step 1: Compute Component Costs r_d(1 − T) and r_s',
                detail:
                  'r_d(1 − T) = 11.00%(1 − 0.35) = 7.15%. D_1 = $2.00(1.07) = $2.14 → r_s = $2.14 / $24.75 + 7.00% = 8.6465% + 7.00% = 15.6465% ≈ 15.65%.',
                formulaLatex: 'r_s = \\frac{\\$2.00(1.07)}{\\$24.75} + 7.00\\% = 15.6465\\%',
                result: '15.65%',
              },
              {
                label: 'Step 2: Solve for Debt Weight w_d',
                detail:
                  'Set 13.95% = w_d(7.15%) + (1 − w_d)(15.6465%): w_d = (15.6465% − 13.95%) / (15.6465% − 7.15%) = 1.6965% / 8.4965% = 19.9667% ≈ 19.97%.',
                formulaLatex: 'w_d = \\frac{15.6465\\% - 13.95\\%}{15.6465\\% - 7.15\\%} = 19.97\\%',
                result: '19.97%',
              },
            ],
          },
          {
            id: 'coc_c5_num_4',
            title: 'Problem 10-18 · Adamson Corporation WACC & Optimal Capital Budget',
            sourceRef: 'Brigham & Houston 15e · Problem 10-18 (pp. 380–381, App. B Verified)',
            difficulty: 'Exam Level',
            marks: 9,
            patternTag: 'Composite WACC (Eq. 10.1)',
            matchedExampleIndex: 0,
            prompt:
              '10-18 WACC AND OPTIMAL CAPITAL BUDGET Adamson Corporation is considering four average-risk projects with the following costs and rates of return:\n\nThe company estimates that it can issue debt at a rate of r_d = 10%, and its tax rate is 30%. It can issue preferred stock that pays a constant dividend of $5.00 per year at $50.00 per share. Also, its common stock currently sells for $38.00 per share; the next expected dividend, D_1, is $4.25, and the dividend is expected to grow at a constant rate of 5% per year. The target capital structure consists of 75% common stock, 15% debt, and 10% preferred stock.\na. What is the cost of each of the capital components?\nb. What is Adamson’s WACC?\nc. Only projects with expected returns that exceed WACC will be accepted. Which projects should Adamson accept?',
            givenTable: {
              headers: ['Project', 'Cost', 'Expected Rate of Return'],
              rows: [
                ['1', '$2,000', '16.00%'],
                ['2', '3,000', '15.00'],
                ['3', '5,000', '13.75'],
                ['4', '2,000', '12.50'],
              ],
            },
            parts: [
              { id: 'ad_rdat', label: 'a1. After-tax cost of debt r_d(1 − T)', unit: '%', expected: 7.0, tolerance: 0.05, decimals: 2 },
              { id: 'ad_rp', label: 'a2. Cost of preferred stock r_p', unit: '%', expected: 10.0, tolerance: 0.05, decimals: 2 },
              { id: 'ad_rs', label: 'a3. Cost of common equity r_s', unit: '%', expected: 16.18, tolerance: 0.05, decimals: 2 },
              { id: 'ad_wacc', label: 'b. Adamson WACC', unit: '%', expected: 14.19, tolerance: 0.05, decimals: 2 },
              { id: 'ad_bud', label: 'c. Total cost of accepted projects ($)', unit: '$', expected: 5000, tolerance: 1, decimals: 0 },
            ],
            hints: [
              'Watch the tax rate: T = 30%! And D_1 = $4.25 is already next year’s expected dividend.',
              'Match weights carefully to the text order: 75% common stock, 15% debt, 10% preferred stock!',
            ],
            manualFormula: 'WACC = 0.15*r_d(1-T) + 0.10*r_p + 0.75*r_s',
            solutionSteps: [
              {
                label: 'a. Component Costs',
                detail:
                  'Debt: r_d(1 − T) = 10.00%(1 − 0.30) = 7.00%. Preferred: r_p = $5.00 / $50.00 = 10.00%. Common: r_s = $4.25 / $38.00 + 5.00% = 11.1842% + 5.00% = 16.1842% ≈ 16.18% (App. B verified).',
                formulaLatex: 'r_d(1-T) = 7.00\\%, \\quad r_p = 10.00\\%, \\quad r_s = \\frac{\\$4.25}{\\$38.00} + 5.00\\% = 16.18\\%',
                result: '7.00%, 10.00%, 16.18%',
              },
              {
                label: 'b. Adamson Composite WACC',
                detail:
                  '0.15(7.00%) + 0.10(10.00%) + 0.75(16.1842%) = 1.0500% + 1.0000% + 12.1382% = 14.1882% ≈ 14.19% (App. B verified).',
                formulaLatex: '\\text{WACC} = 0.15(7.00\\%) + 0.10(10.00\\%) + 0.75(16.1842\\%) = 14.19\\%',
                result: '14.19%',
              },
              {
                label: 'c. Optimal Project Selection',
                detail:
                  'Accept Projects 1 ($2,000, 16.00% > 14.19%) and 2 ($3,000, 15.00% > 14.19%). Reject Projects 3 (13.75% < 14.19%) and 4 (12.50% < 14.19%). Total cost = $2,000 + $3,000 = $5,000 (App. B verified).',
                formulaLatex: '\\text{Accept Projects 1 and 2} \\implies \\$2,000 + \\$3,000 = \\$5,000',
                result: '$5,000 (1 & 2)',
              },
            ],
          },
          {
            id: 'coc_c5_num_5',
            title: 'Problem 10-19 · Ziege Systems Risk-Adjusted Cost of Capital (a, b & c)',
            sourceRef: 'Brigham & Houston 15e · Problem 10-19 (p. 381)',
            difficulty: 'Challenge',
            marks: 12,
            patternTag: 'Divisional Risk-Adjusted WACC',
            matchedExampleIndex: 2,
            prompt:
              '10-19 ADJUSTING COST OF CAPITAL FOR RISK Ziege Systems is considering the following independent projects for the coming year:\n\nZiege’s WACC is 10%, but it adjusts for risk by adding 2% to the WACC for high-risk projects and subtracting 2% for low-risk projects.\na. Which projects should Ziege accept if it faces no capital constraints?\nb. If Ziege can only invest a total of $13 million, which projects should it accept, and what would be the dollar size of its capital budget?\nc. Suppose Ziege can raise additional funds beyond the $13 million, but each new increment (or partial increment) of $5 million of new capital will cause the WACC to increase by 1%. Assuming that Ziege uses the same method of risk adjustment, which projects should it now accept, and what would be the dollar size of its capital budget?',
            givenTable: {
              headers: ['Project', 'Required Investment', 'Rate of Return', 'Risk'],
              rows: [
                ['A', '$4 million', '14.0%', 'High'],
                ['B', '5 million', '11.5', 'High'],
                ['C', '3 million', '9.5', 'Low'],
                ['D', '2 million', '9.0', 'Average'],
                ['E', '6 million', '12.5', 'High'],
                ['F', '5 million', '12.5', 'Average'],
                ['G', '6 million', '7.0', 'Low'],
                ['H', '3 million', '11.5', 'Low'],
              ],
            },
            parts: [
              { id: 'zg_a', label: 'a. Unconstrained capital budget ($M)', unit: '$M', expected: 21.0, tolerance: 0.1, decimals: 2 },
              { id: 'zg_b', label: 'b. Budget under $13M cap ($M)', unit: '$M', expected: 12.0, tolerance: 0.1, decimals: 2 },
              { id: 'zg_c', label: 'c. Optimal budget with rising WACC ($M)', unit: '$M', expected: 15.0, tolerance: 0.1, decimals: 2 },
            ],
            hints: [
              'Initial hurdles: High = 12%, Average = 10%, Low = 8%. Rank by excess return over hurdle: H (+3.5%), F (+2.5%), A (+2.0%), C (+1.5%), E (+0.5%).',
              'In part c, Project C pushes capital from $12M to $15M (into the $13M–$18M tier where Low hurdle = 11% − 2% = 9.0%). Does 9.5% clear 9.0%? What about E (12.5%) vs. High hurdle 13.0%–14.0%?',
            ],
            manualFormula: 'Accept iff Return > Risk-Adjusted Marginal WACC (High +2%, Low -2%)',
            solutionSteps: [
              {
                label: 'a. Unconstrained Risk-Adjusted Capital Budget',
                detail:
                  'Hurdles: High = 12.0%, Average = 10.0%, Low = 8.0%. Accept A ($4M, 14.0% > 12%), C ($3M, 9.5% > 8%), E ($6M, 12.5% > 12%), F ($5M, 12.5% > 10%), and H ($3M, 11.5% > 8%). Reject B (11.5% < 12%), D (9.0% < 10%), and G (7.0% < 8%). Total = $4M + $3M + $6M + $5M + $3M = $21.00M.',
                formulaLatex: '\\text{Accept A, C, E, F, H} \\implies \\$4 + \\$3 + \\$6 + \\$5 + \\$3 = \\$21.00\\text{M}',
                result: '$21.00M',
              },
              {
                label: 'b. Capital Budget Under $13M Limit',
                detail:
                  'Rank positive-spread projects: H (+3.5%, $3M → $3M), F (+2.5%, $5M → $8M), A (+2.0%, $4M → $12M). Remaining $1M cannot fund C ($3M). Optimal budget = $12.00M (Projects H, F, A).',
                formulaLatex: '\\text{Accept H, F, A} \\implies \\$3 + \\$5 + \\$4 = \\$12.00\\text{M}',
                result: '$12.00M',
              },
              {
                label: 'c. Optimal Capital Budget With +1% WACC per $5M Beyond $13M',
                detail:
                  'Up to $13M (base WACC = 10%): H ($3M), F ($5M), A ($4M) total $12M. Next, C ($3M, Low-risk, 9.5%) moves cumulative spending to $15M into the $13M–$18M tier (base WACC = 11% → Low hurdle = 9.0%). Because 9.5% > 9.0%, ACCEPT C! Next, E ($6M, High-risk, 12.5%) spans $15M–$21M facing High hurdles of 13.0%–14.0% (> 12.5%), so REJECT E. Total optimal budget = $15.00M (Projects H, F, A, C).',
                formulaLatex: '\\text{Accept H, F, A, C} \\implies \\$3 + \\$5 + \\$4 + \\$3 = \\$15.00\\text{M}',
                result: '$15.00M',
              },
            ],
          },
        ],
      },
    },
  ],
  comparisonTable: {
    title: '15e Chapter 10 Component Cost Rules',
    headers: ['Capital Component', '15e Formula', 'Tax Shield (1 - T)?', 'Watch-Out Rule'],
    rows: [
      {
        feature: 'Debt (Notes + Bonds)',
        columns: ['r_d(1 - T)', 'YES (interest deductible)', 'Use NEW YTM, NOT old coupon rate'],
      },
      {
        feature: 'Preferred Stock',
        columns: ['D_p / [P_p(1 - F)]', 'NO (after-tax distribution)', 'Remember quarterly nom vs EFF if asked'],
      },
      {
        feature: 'Retained Earnings (r_s)',
        columns: ['CAPM / (D_1/P_0 + g) / BY+RP', 'NO (not deductible)', 'Average all 3 methods when given'],
      },
      {
        feature: 'New Common Stock (r_e)',
        columns: ['D_1 / [P_0(1 - F)] + g', 'NO', 'Triggered ONLY past BP_RE'],
      },
      {
        feature: 'AP & Accruals',
        columns: ['Excluded from WACC', 'N/A', 'Spontaneous capital—never include!'],
      },
    ],
  },
  traps: [
    {
      id: 'coc-trap-ap',
      title: 'Trap #1: Including Accounts Payable & Accruals in Debt Weight',
      summary:
        'Dividing total liabilities (including AP/Accruals) by Total Assets when computing w_d from a balance sheet.',
      whyItFails:
        'Only INTEREST-BEARING notes payable and bonds represent investor-supplied debt. Spontaneous AP is already netted out in NOWC.',
      fixSummary:
        'Strike out Accounts Payable and Accruals immediately; sum ONLY Short-Term Debt (Notes) + Long-Term Debt + Preferred + Market Equity.',
    },
    {
      id: 'coc-trap-tax-pref',
      title: 'Trap #2: Multiplying Preferred Cost r_p by (1 - T)',
      summary:
        'Treating preferred dividends like bond interest by writing r_p(1 - T) inside WACC.',
      whyItFails:
        'Preferred dividends are NOT tax-deductible to the issuing corporation. Only debt interest receives the (1 - T) tax shield.',
      fixSummary:
        'Write WACC explicitly: w_d r_d(1 - T) + w_p r_p + w_c r_s. Only the FIRST term contains (1 - T).',
    },
    {
      id: 'coc-trap-book-shares',
      title: 'Trap #3: Using Book Equity Instead of Market Value of Equity (or Old Coupon Instead of YTM)',
      summary:
        'Using balance-sheet retained earnings + par stock ($1,703) instead of Shares × P_0 (576 × $4 = $2,304) as in Problem 10-9.',
      whyItFails:
        'Investors demand returns on current MARKET dollars invested in the company, not historical accounting book entries.',
      fixSummary:
        'Always multiply Common Shares × Market Price P_0 for equity MV, and use current YTM on debt rather than embedded coupon.',
    },
  ],
  examples: [
    {
      id: 'coc-ex-1',
      title: 'WACC, Breakpoint & Optimal Capital Budget (Ch 10 ST-2 · Lancaster Engineering Inc.)',
      sourceRef: 'Brigham & Houston 15e · Ch 10 ST-2 (App. A Verified)',
      description:
        'LEI targets 25% debt (r_d = 12%, T = 40%), 15% preferred ($11 dividend sold at $95 net), and 60% common equity (D_0 = $3.60, g = 9%, P_0 = $54.00). Expected net income = $34,285.72 with a 30% payout ratio (70% retained). Average-risk projects: A=$10k (17.4%), B=$20k (16.0%), C=$10k (14.2%), D=$20k (13.2%), E=$10k (12.0%). Which projects should LEI accept without issuing new stock?',
      givenData: ['25% Debt, 15% Pref, 60% Eq', 'T = 40%, r_d = 12%', 'D_0 = $3.60, g = 9%, P_0 = $54', 'NI = $34,285.72, 70% retained'],
      steps: [
        {
          label: 'Step 1: Compute After-Tax Debt, Preferred & Retained Earnings Costs',
          detail:
            'After-tax debt: r_d(1 − T) = 12%(1 − 0.40) = 7.20%. Preferred: r_p = $11.00 / $95.00 = 11.5789% ≈ 11.58%. Equity: D_1 = $3.60(1.09) = $3.924 → r_s = $3.924 / $54.00 + 9.00% = 7.2667% + 9.00% = 16.2667% ≈ 16.27%.',
          formulaLatex: 'r_d(1-T) = 7.20\\%, \\quad r_p = \\frac{\\$11}{\\$95} = 11.58\\%, \\quad r_s = \\frac{\\$3.60(1.09)}{\\$54} + 9\\% = 16.27\\%',
          result: '7.20%, 11.58%, 16.27%',
        },
        {
          label: 'Step 2: Compute Composite WACC Using Target Weights',
          detail:
            'Weight by [25%, 15%, 60%]: 0.25(7.20%) + 0.15(11.5789%) + 0.60(16.2667%) = 1.8000% + 1.7368% + 9.7600% = 13.2968% ≈ 13.30%.',
          formulaLatex: '\\text{WACC} = 0.25(7.20\\%) + 0.15(11.58\\%) + 0.60(16.27\\%) = 1.80\\% + 1.74\\% + 9.76\\% = 13.30\\%',
          result: '13.30%',
        },
        {
          label: 'Step 3: Compute Retained Earnings Breakpoint BP_RE',
          detail:
            'With 30% payout, retention ratio = 70%, so addition to RE = $34,285.72 × 0.70 = $24,000.00. Divide by common equity weight w_c = 0.60: $24,000 / 0.60 = $40,000.',
          formulaLatex: 'BP_{RE} = \\frac{\\$34,285.72 \\times 0.70}{0.60} = \\frac{\\$24,000}{0.60} = \\$40,000',
          result: '$40,000',
        },
        {
          label: 'Step 4: Select Optimal Capital Budget',
          detail:
            'Accept A ($10k, 17.4%), B ($20k, 16.0%), and C ($10k, 14.2%)—all exceed the 13.30% WACC and total $10k + $20k + $10k = $40,000 (= BP_RE, so no new stock is needed). Reject D (13.2% < 13.30%) and E (12.0% < 13.30%).',
          formulaLatex: '\\text{Accept A, B, C} \\implies \\text{Optimal Budget} = \\$10\\text{k} + \\$20\\text{k} + \\$10\\text{k} = \\$40,000',
          result: '$40,000 (A, B, C)',
        },
      ],
      finalAnswer: 'WACC = 13.30% · BP_RE = $40,000 · Accept A, B & C ($40,000)',
    },
    {
      id: 'coc-ex-2',
      title: 'Why Market-Value Weights Beat Book Weights (Problem 10-9 · Paulson Company)',
      sourceRef: 'Brigham & Houston 15e · Problem 10-9',
      description:
        'Paulson’s balance sheet shows AP & Accruals = $10, ST Debt = $47, LT Debt = $1,120 (at par), Book Common Equity = $1,703, and 576 common shares selling at $4.00/share. Given r_s = 14%, r_d = 10%, and T = 40%, compute market-value WACC.',
      givenData: ['Debt = $47 + $1,120 = $1,167', '576 shares @ $4.00', 'r_d = 10%, T = 40%, r_s = 14%'],
      steps: [
        {
          label: 'Step 1: Exclude AP ($10) & Value Investor Debt and Equity at Market Prices',
          detail:
            'Exclude spontaneous Accounts Payable & Accruals ($10). Total Debt MV = $47 + $1,120 = $1,167. Common Equity MV = 576 shares × $4.00 = $2,304 (ignoring $1,703 book equity). Total Market Value = $1,167 + $2,304 = $3,471, giving w_d = 1,167 / 3,471 = 33.6214% and w_c = 2,304 / 3,471 = 66.3786%.',
          formulaLatex: 'w_d = \\frac{\\$1,167}{\\$3,471} = 33.62\\%, \\qquad w_c = \\frac{\\$2,304}{\\$3,471} = 66.38\\%',
          result: 'w_d = 33.62%, w_c = 66.38%',
        },
        {
          label: 'Step 2: Apply After-Tax Debt Cost & Compute Market-Value WACC',
          detail:
            'After-tax debt cost = 10.0%(1 − 0.40) = 6.00%; common equity cost r_s = 14.00%. Multiply by market-value weights: 0.336214(6.00%) + 0.663786(14.00%) = 2.0173% + 9.2930% = 11.3103% ≈ 11.31%.',
          formulaLatex: '\\text{WACC} = 0.3362(6.00\\%) + 0.6638(14.00\\%) = 2.02\\% + 9.29\\% = 11.31\\%',
          result: '11.31%',
        },
      ],
      finalAnswer: 'Market-Value WACC = 11.31% (AP Excluded, MV Equity = $2,304)',
    },
  ],
  practiceProblems: [
    {
      id: 'coc_p1',
      title: 'Problem 10-22 · Coleman Technologies Full Integrated WACC',
      sourceRef: '15e Problem 10-22 Integrated Case',
      difficulty: 'Challenge',
      marks: 14,
      prompt:
        '10-22 COST OF CAPITAL (Integrated Case: Coleman Technologies Inc.): Coleman Technologies is considering a major expansion program that has been proposed by the company’s information technology group. Before proceeding with the expansion, the company must estimate its cost of capital. Suppose you are an assistant to Jerry Lehman, the financial vice president. Your first task is to estimate Coleman’s cost of capital. Lehman has provided you with the following data, which he believes may be relevant to your task:\n• The firm’s tax rate is 40%.\n• The current price of Coleman’s 12% coupon, semiannual payment, noncallable bonds with 15 years remaining to maturity, is $1,153.72. Coleman does not use short-term, interest-bearing debt on a permanent basis. New bonds would be privately placed with no flotation cost.\n• The current price of the firm’s 10%, $100.00 par value, quarterly dividend, perpetual preferred stock is $111.10.\n• Coleman’s common stock is currently selling for $50.00 per share. Its last dividend (D_0) was $4.19, and dividends are expected to grow at a constant annual rate of 5% in the foreseeable future.\n• Coleman’s beta is 1.2, the yield on T-bonds is 7%, and the market risk premium is estimated to be 6%.\n• For the bond-yield-plus-risk-premium approach, the firm uses a risk premium of 4%.\n• Coleman’s target capital structure is 30% debt, 10% preferred stock, and 60% common equity.\n\nAnswer the numerical parts:\nb. What is the market interest rate on Coleman’s debt and its component cost of debt?\nc(1). What is the firm’s cost of preferred stock?\nd(2). What is Coleman’s estimated cost of common equity using the CAPM approach?\ne. What is the estimated cost of common equity using the DCF approach?\nf. What is the bond-yield-plus-risk-premium estimate for Coleman’s cost of common equity?\ng. What is your final estimate for r_s?\ni(2). Coleman estimates that if it issues new common stock, the flotation cost will be 15%. Coleman incorporates the flotation costs into the DCF approach. What is the estimated cost of newly issued common stock, considering the flotation cost?\nj. What is Coleman’s overall, or weighted average, cost of capital (WACC)? Ignore flotation costs.',
      parts: [
        { id: 'col_rd', label: 'a. After-tax cost of debt (%)', unit: '%', expected: 6.0, tolerance: 0.05, decimals: 2 },
        { id: 'col_rp', label: 'b. Nominal cost of preferred r_p (%)', unit: '%', expected: 9.0, tolerance: 0.05, decimals: 2 },
        { id: 'col_rs', label: 'c. Average cost of retained earnings r_s (%)', unit: '%', expected: 14.0, tolerance: 0.05, decimals: 2 },
        { id: 'col_re', label: 'd. Cost of new common stock r_e (%)', unit: '%', expected: 15.35, tolerance: 0.08, decimals: 2 },
        { id: 'col_wacc', label: 'e. Composite WACC with RE (%)', unit: '%', expected: 11.1, tolerance: 0.08, decimals: 2 },
      ],
      hints: [
        'Bond YTM: try r_semi = 5.0% → 60×PVIFA(5%,30) + 1000/1.05^30 = $1,153.72 → 10% annual × (1 - 0.40) = 6.00%.',
        'CAPM = 7% + 1.2(6%) = 14.20%; DCF = 4.19(1.05)/50 + 5% = 13.80%; BY+RP = 10% + 4% = 14.00% → average = 14.00%.',
      ],
      solutionSteps: [
        {
          label: 'a. After-Tax Cost of Debt r_d(1 − T)',
          detail:
            '15-year, 12% semiannual bonds have N = 30 periods, PMT = $60, FV = $1,000, and PV = −$1,153.72. Testing r_semi = 5.0%: PV = $60 × [(1 − 1.05⁻³⁰)/0.05] + $1,000 / 1.05³⁰ = $60(15.37245) + $231.38 = $922.35 + $231.38 = $1,153.72 exact. Annual nominal r_d = 2 × 5.0% = 10.00%. With T = 40%: r_d(1 − T) = 10.00%(1 − 0.40) = 6.00%.',
          formulaLatex: 'r_d(1 - T) = (2 \\times 5.00\\%)(1 - 0.40) = 10.00\\%(0.60) = 6.00\\%',
          result: '6.00%',
        },
        {
          label: 'b. Nominal Cost of Preferred Stock r_p',
          detail:
            'Annual dividend D_p = 10% × $100.00 par = $10.00 ($2.50 quarterly), and P_p = $111.10. Divide D_p by P_p with NO tax shield: $10.00 / $111.10 = 9.0009% ≈ 9.00%.',
          formulaLatex: 'r_p = \\frac{D_p}{P_p} = \\frac{\\$10.00}{\\$111.10} = 9.00\\%',
          result: '9.00%',
        },
        {
          label: 'c. Average Cost of Retained Earnings r_s (CAPM, DCF & BY+RP)',
          detail:
            'CAPM: 7.0% + 1.2(6.0%) = 7.0% + 7.2% = 14.20%. DCF: D_1 = $4.19(1.05) = $4.3995 → $4.3995 / $50.00 + 5.0% = 8.799% + 5.0% = 13.80%. BY+RP: r_d + RP = 10.0% + 4.0% = 14.00%. Simple average: (14.20% + 13.80% + 14.00%) / 3 = 42.00% / 3 = 14.00%.',
          formulaLatex: 'r_s = \\frac{14.20\\% + 13.80\\% + 14.00\\%}{3} = 14.00\\%',
          result: '14.00%',
        },
        {
          label: 'd. Cost of New Common Stock r_e (15% Flotation via DCF)',
          detail:
            'Net issuing proceeds P_0(1 − F) = $50.00 × (1 − 0.15) = $42.50. With D_1 = $4.19(1.05) = $4.3995 and g = 5.0%: r_e = $4.3995 / $42.50 + 5.0% = 10.3518% + 5.0% = 15.3518% ≈ 15.35%.',
          formulaLatex: 'r_e = \\frac{D_1}{P_0(1 - F)} + g = \\frac{\\$4.19(1.05)}{\\$50.00(0.85)} + 5.00\\% = \\frac{\\$4.3995}{\\$42.50} + 5.00\\% = 15.35\\%',
          result: '15.35%',
        },
        {
          label: 'e. Coleman Composite WACC (With Retained Earnings)',
          detail:
            'Apply target weights w_d = 0.30, w_p = 0.10, w_c = 0.60 using retained earnings r_s = 14.00%: 0.30(6.00%) + 0.10(9.00%) + 0.60(14.00%) = 1.80% + 0.90% + 8.40% = 11.10%.',
          formulaLatex: '\\text{WACC} = 0.30(6.00\\%) + 0.10(9.00\\%) + 0.60(14.00\\%) = 1.80\\% + 0.90\\% + 8.40\\% = 11.10\\%',
          result: '11.10%',
        },
      ],
    },
    {
      id: 'coc_p2',
      title: 'Problem 10-21 · Skye Computer Company Market-Value WACC (CAPM + DCF Diff)',
      sourceRef: '15e Problem 10-21',
      difficulty: 'Challenge',
      marks: 12,
      prompt:
        '10-21 CALCULATING THE WACC: Here is the condensed 2018 balance sheet for Skye Computer Company (in thousands of dollars):\n\nSkye’s earnings per share last year were $3.20. The common stock sells for $55.00, last year’s dividend (D_0) was $2.10, and a flotation cost of 10% would be required to sell new common stock. Security analysts are projecting that the common dividend will grow at an annual rate of 9%. Skye’s preferred stock pays a dividend of $3.30 per share, and its preferred stock sells for $30.00 per share. The firm’s before-tax cost of debt is 10%, and its marginal tax rate is 35%. The firm’s currently outstanding 10% annual coupon rate, long-term debt sells at par value. The market risk premium is 5%, the risk-free rate is 6%, and Skye’s beta is 1.516. The firm’s total debt, which is the sum of the company’s short-term debt and long-term debt, equals $1.2 million.\na. Calculate the cost of each capital component, that is, the after-tax cost of debt, the cost of preferred stock, the cost of equity from retained earnings, and the cost of newly issued common stock. Use the DCF method to find the cost of common equity.\nb. Now calculate the cost of common equity from retained earnings, using the CAPM method.\nc. What is the cost of new common stock based on the CAPM? (Hint: Find the difference between r_e and r_s as determined by the DCF method, and add that differential to the CAPM value for r_s.)\nd. If Skye continues to use the same market-value capital structure, what is the firm’s WACC assuming that (1) it uses only retained earnings for equity and (2) if it expands so rapidly that it must issue new common stock?',
      givenTable: {
        headers: ['Assets ($000s)', '2018', 'Liabilities and Equity ($000s)', '2018'],
        rows: [
          ['Current assets', '$2,000', 'Accounts payable and accruals', '$900'],
          ['Net fixed assets', '3,000', 'Short-term debt', '100'],
          ['', '', 'Long-term debt', '1,100'],
          ['', '', 'Preferred stock (10,000 shares)', '250'],
          ['', '', 'Common stock (50,000 shares)', '1,300'],
          ['', '', 'Retained earnings', '1,350'],
          ['', '', 'Total common equity', '$2,650'],
          ['Total assets', '$5,000', 'Total liabilities and equity', '$5,000'],
        ],
      },
      parts: [
        { id: 'sk_wd', label: 'a. Market-value debt weight w_d (%)', unit: '%', expected: 28.24, tolerance: 0.1, decimals: 2 },
        { id: 'sk_wc', label: 'b. Market-value common equity weight w_c (%)', unit: '%', expected: 64.71, tolerance: 0.1, decimals: 2 },
        { id: 'sk_capm', label: 'c. CAPM cost of retained earnings r_s (%)', unit: '%', expected: 13.58, tolerance: 0.05, decimals: 2 },
        { id: 'sk_wacc1', label: 'd. WACC using retained earnings (%)', unit: '%', expected: 11.4, tolerance: 0.1, decimals: 2 },
        { id: 'sk_wacc2', label: 'e. WACC using new common stock (%)', unit: '%', expected: 11.7, tolerance: 0.1, decimals: 2 },
      ],
      hints: [
        'Total MV = $1,200k debt + (10k × $30 = $300k pref) + (50k × $55 = $2,750k common) = $4,250k.',
        'DCF r_s = 2.289/55 + 9% = 13.16%; DCF r_e = 2.289/49.50 + 9% = 13.62% → flotation diff = +0.46% added to CAPM 13.58% = 14.04%!',
      ],
      solutionSteps: [
        {
          label: 'a. Market-Value Debt Weight w_d (%)',
          detail:
            'Exclude spontaneous Accounts Payable & Accruals ($900k). Sum investor-supplied capital at market value: Debt MV = $100k + $1,100k = $1,200k; Preferred MV = 10,000 × $30.00 = $300k; Common Equity MV = 50,000 × $55.00 = $2,750k. Total MV = $1,200k + $300k + $2,750k = $4,250k. Thus w_d = $1,200k / $4,250k = 28.2353% ≈ 28.24% (and w_p = $300k / $4,250k = 7.0588% ≈ 7.06%).',
          formulaLatex: 'w_d = \\frac{\\$1,200\\text{k}}{\\$1,200\\text{k} + \\$300\\text{k} + \\$2,750\\text{k}} = \\frac{\\$1,200\\text{k}}{\\$4,250\\text{k}} = 28.24\\%',
          result: '28.24%',
        },
        {
          label: 'b. Market-Value Common Equity Weight w_c (%)',
          detail:
            'Divide Common Equity MV ($2,750k) by Total Investor Capital MV ($4,250k): $2,750k / $4,250k = 64.7059% ≈ 64.71%.',
          formulaLatex: 'w_c = \\frac{50,000 \\times \\$55.00}{\\$4,250\\text{k}} = \\frac{\\$2,750\\text{k}}{\\$4,250\\text{k}} = 64.71\\%',
          result: '64.71%',
        },
        {
          label: 'c. CAPM Cost of Retained Earnings r_s (%)',
          detail:
            'Using r_RF = 6.00%, market risk premium RP_M = 5.00%, and beta = 1.516: r_s = 6.00% + (5.00%)(1.516) = 6.00% + 7.58% = 13.58%.',
          formulaLatex: 'r_s = r_{RF} + (RP_M)b_i = 6.00\\% + (5.00\\%)(1.516) = 13.58\\%',
          result: '13.58%',
        },
        {
          label: 'd. Market-Value WACC Using Retained Earnings (%)',
          detail:
            'Component costs: r_d(1 − T) = 10.0%(1 − 0.35) = 6.50%; r_p = $3.30 / $30.00 = 11.00%; CAPM r_s = 13.58%. Blend with market-value weights [28.2353%, 7.0588%, 64.7059%]: 0.282353(6.50%) + 0.070588(11.00%) + 0.647059(13.58%) = 1.8353% + 0.7765% + 8.7871% = 11.3988% ≈ 11.40%.',
          formulaLatex: '\\text{WACC}_{RE} = 0.2824(6.50\\%) + 0.0706(11.00\\%) + 0.6471(13.58\\%) = 11.40\\%',
          result: '11.40%',
        },
        {
          label: 'e. Market-Value WACC Using New Common Stock (%)',
          detail:
            'Find DCF flotation differential: D_1 = $2.10(1.09) = $2.289 → DCF r_s = $2.289/$55.00 + 9.0% = 13.1618%; DCF r_e = $2.289/[$55.00(0.90)] + 9.0% = $2.289/$49.50 + 9.0% = 13.6242%. Differential = 13.6242% − 13.1618% = 0.4624% (0.46%). Add to CAPM r_s: r_e = 13.58% + 0.4624% = 14.0424% (14.04%). Blend: 0.282353(6.50%) + 0.070588(11.00%) + 0.647059(14.0424%) = 1.8353% + 0.7765% + 9.0863% = 11.6980% ≈ 11.70%.',
          formulaLatex: '\\text{WACC}_{\\text{new}} = 0.2824(6.50\\%) + 0.0706(11.00\\%) + 0.6471(14.04\\%) = 11.70\\%',
          result: '11.70%',
        },
      ],
    },
    {
      id: 'coc_p3',
      title: 'Problems 10-9 & 10-12 · Paulson Market WACC & Empire Electric Hurdle Decision',
      sourceRef: '15e Problems 10-9 & 10-12',
      difficulty: 'Exam Level',
      marks: 9,
      prompt:
        '10-9 WACC: The Paulson Company’s year-end balance sheet is shown below. Its cost of common equity is 14%, its before-tax cost of debt is 10%, and its marginal tax rate is 40%. Assume that the firm’s long-term debt sells at par value. The firm’s total debt, which is the sum of the company’s short-term debt and long-term debt, equals $1,167. The firm has 576 shares of common stock outstanding that sell for $4.00 per share. Calculate Paulson’s WACC using market-value weights.\n\n10-12 WACC: Empire Electric Company (EEC) uses only debt and common equity. It can borrow unlimited amounts at an interest rate of r_d = 9% as long as it finances at its target capital structure, which calls for 35% debt and 65% common equity. Its last dividend (D_0) was $2.20, its expected constant growth rate is 6%, and its common stock sells for $26. EEC’s tax rate is 40%. Two projects are available: Project A has a rate of return of 12% and Project B’s return is 11%. These two projects are equally risky and about as risky as the firm’s existing assets.\na. What is its cost of common equity?\nb. What is the WACC?\nc. Which projects should Empire accept?',
      givenTable: {
        headers: ['Paulson Assets', 'Amount', 'Paulson Liabilities & Equity', 'Amount'],
        rows: [
          ['Cash', '$120', 'Accounts payable and accruals', '$10'],
          ['Accounts receivable', '240', 'Short-term debt', '47'],
          ['Inventories', '360', 'Long-term debt', '1,120'],
          ['Plant and equipment, net', '2,160', 'Common equity', '1,703'],
          ['Total assets', '$2,880', 'Total liabilities and equity', '$2,880'],
        ],
      },
      parts: [
        { id: 'paul_wacc', label: 'A. Paulson market-value WACC (%)', unit: '%', expected: 11.31, tolerance: 0.05, decimals: 2 },
        { id: 'eec_rs', label: 'B1. Empire Electric r_s (%)', unit: '%', expected: 14.97, tolerance: 0.05, decimals: 2 },
        { id: 'eec_wacc', label: 'B2. Empire Electric WACC (%)', unit: '%', expected: 11.62, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        'Paulson: Total investor MV = ($47 + $1,120) + (576 × $4) = $1,167 + $2,304 = $3,471.',
        'EEC: WACC = 0.35 × 9%(0.60) + 0.65 × 14.97% = 11.62% → accept ONLY Project A (12% > 11.62%).',
      ],
      solutionSteps: [
        {
          label: 'A (10-9): Paulson Market-Value WACC',
          detail:
            'Exclude $10 Accounts Payable & Accruals. Debt MV = $47 + $1,120 = $1,167; Equity MV = 576 × $4.00 = $2,304 (ignore $1,703 book equity). Total MV = $1,167 + $2,304 = $3,471, so w_d = 1,167 / 3,471 = 33.6214% and w_c = 2,304 / 3,471 = 66.3786%. With r_d(1 − T) = 10.0%(1 − 0.40) = 6.00% and r_s = 14.00%: WACC = 0.336214(6.00%) + 0.663786(14.00%) = 2.0173% + 9.2930% = 11.3103% ≈ 11.31%.',
          formulaLatex: '\\text{WACC} = \\frac{1,167}{3,471}(6.00\\%) + \\frac{2,304}{3,471}(14.00\\%) = 2.02\\% + 9.29\\% = 11.31\\%',
          result: '11.31%',
        },
        {
          label: 'B1 (10-12a): Empire Electric Cost of Common Equity r_s',
          detail:
            'Grow D_0 = $2.20 by g = 6.00%: D_1 = $2.20 × 1.06 = $2.332. Divide by P_0 = $26.00 and add g = 6.00%: $2.332 / $26.00 + 6.00% = 8.9692% + 6.00% = 14.9692% ≈ 14.97%.',
          formulaLatex: 'r_s = \\frac{D_0(1 + g)}{P_0} + g = \\frac{\\$2.20(1.06)}{\\$26.00} + 6.00\\% = \\frac{\\$2.332}{\\$26.00} + 6.00\\% = 14.97\\%',
          result: '14.97%',
        },
        {
          label: 'B2 (10-12b & c): Empire Electric WACC & Project Decision',
          detail:
            'After-tax debt cost = 9.00%(1 − 0.40) = 5.40%. Apply target weights w_d = 0.35 and w_c = 0.65: WACC = 0.35(5.40%) + 0.65(14.9692%) = 1.8900% + 9.7300% = 11.6200% ≈ 11.62%. (Accept ONLY Project A at 12% > 11.62%; reject Project B at 11% < 11.62%.)',
          formulaLatex: '\\text{WACC} = 0.35(5.40\\%) + 0.65(14.969\\%) = 1.89\\% + 9.73\\% = 11.62\\%',
          result: '11.62%',
        },
      ],
    },
    {
      id: 'coc_p4',
      title: 'Standard WACC Calculation & Debt Weight Back-Solve',
      sourceRef: 'Brigham & Houston 15e, Ch. 10 · Problems 10-8 & 10-11',
      difficulty: 'Core',
      marks: 14,
      prompt:
        '10-8 COST OF COMMON EQUITY AND WACC: Palencia Paints Corporation has a target capital structure of 35% debt and 65% common equity, with no preferred stock. Its before-tax cost of debt is 8%, and its marginal tax rate is 40%. The current stock price is P_0 = $22.00. The last dividend was D_0 = $2.25, and it is expected to grow at a 5% constant rate. What is its cost of common equity and its WACC?\n\n10-11 WACC AND PERCENTAGE OF DEBT FINANCING: Hook Industries’s capital structure consists solely of debt and common equity. It can issue debt at r_d = 11%, and its common stock currently pays a $2.00 dividend per share (D_0 = $2.00). The stock’s price is currently $24.75, its dividend is expected to grow at a constant rate of 7% per year, its tax rate is 35%, and its WACC is 13.95%. What percentage of the company’s capital structure consists of debt?',
      parts: [
        { id: 'coc_p4_a', label: '10-8: Cost of retained earnings r_s', unit: '%', expected: 15.74, tolerance: 0.05, decimals: 2 },
        { id: 'coc_p4_b', label: '10-8: Palencia WACC', unit: '%', expected: 11.91, tolerance: 0.05, decimals: 2 },
        { id: 'coc_p4_c', label: '10-11: Target debt weight w_d', unit: '%', expected: 19.97, tolerance: 0.2, decimals: 2 },
      ],
      hints: [
        '10-8: D_1 = 2.25(1.05) = $2.3625 → r_s = 2.3625/22 + 0.05 = 15.7386%.',
        '10-11: First find r_s = 2.00(1.07)/24.75 + 0.07 = 15.6465% and r_d(1−T) = 7.15%. Then set 13.95% = w_d(7.15%) + (1 − w_d)(15.6465%).',
      ],
      manualFormula: 'WACC = w_d r_d(1−T) + (1−w_d) r_s; w_d = (r_s − WACC) / (r_s − r_d(1−T))',
      solutionSteps: [
        {
          label: '10-8a: Palencia Cost of Retained Earnings r_s',
          detail:
            'Grow D_0 = $2.25 by g = 5.00%: D_1 = $2.25 × 1.05 = $2.3625. Divide by P_0 = $22.00 and add g = 5.00%: $2.3625 / $22.00 + 5.00% = 10.7386% + 5.00% = 15.7386% ≈ 15.74%.',
          formulaLatex: 'r_s = \\frac{D_0(1 + g)}{P_0} + g = \\frac{\\$2.25(1.05)}{\\$22.00} + 5.00\\% = \\frac{\\$2.3625}{\\$22.00} + 5.00\\% = 15.74\\%',
          result: '15.74%',
        },
        {
          label: '10-8b: Palencia Composite WACC',
          detail:
            'After-tax debt cost = 8.00%(1 − 0.40) = 4.80%. Apply target weights w_d = 0.35 and w_c = 0.65: WACC = 0.35(4.80%) + 0.65(15.7386%) = 1.6800% + 10.2301% = 11.9101% ≈ 11.91%.',
          formulaLatex: '\\text{WACC} = 0.35(4.80\\%) + 0.65(15.7386\\%) = 1.68\\% + 10.23\\% = 11.91\\%',
          result: '11.91%',
        },
        {
          label: '10-11: Solving Hook Industries’ Target Debt Weight w_d',
          detail:
            'Find component costs first: r_d(1 − T) = 11.00%(1 − 0.35) = 7.15%; D_1 = $2.00(1.07) = $2.14 → r_s = $2.14 / $24.75 + 7.00% = 8.6465% + 7.00% = 15.6465%. Set 13.95% = w_d(7.15%) + (1 − w_d)(15.6465%), giving w_d = (15.6465% − 13.95%) / (15.6465% − 7.15%) = 1.6965% / 8.4965% = 19.967% ≈ 19.97%.',
          formulaLatex: 'w_d = \\frac{r_s - \\text{WACC}}{r_s - r_d(1 - T)} = \\frac{15.6465\\% - 13.95\\%}{15.6465\\% - 7.15\\%} = \\frac{1.6965\\%}{8.4965\\%} = 19.97\\%',
          result: '19.97%',
        },
      ],
    },
    {
      id: 'coc_p5',
      title: 'Flotation-Adjusted External Equity & WACC -> Growth Bridge',
      sourceRef: 'Brigham & Houston 15e, Ch. 10 · Problems 10-13 & 10-15',
      difficulty: 'Exam Level',
      marks: 16,
      prompt:
        '10-13 COST OF COMMON EQUITY WITH FLOTATION: Banyan Co.’s common stock currently sells for $46.75 per share. The growth rate is a constant 6%, and the company has an expected dividend yield of 5%. The expected long-run dividend payout ratio is 20%, and the expected return on equity (ROE) is 7.5%. New stock can be sold to the public at the current price, but a flotation cost of 5% would be incurred. What would be the cost of new equity?\n\n10-15 WACC AND COST OF COMMON EQUITY: Kahn Inc. has a target capital structure of 60% common equity and 40% debt to fund its $10 billion in operating assets. Furthermore, Kahn Inc. has a WACC of 13%, a before-tax cost of debt of 10%, and a tax rate of 40%. The company’s retained earnings are adequate to provide the common equity portion of its capital budget. Its expected dividend next year (D_1) is $3, and the current stock price is $35.\na. What is the company’s expected growth rate?\nb. If the firm’s net income is expected to be $1.1 billion, what portion of its net income is the firm expected to pay out as dividends? (Hint: Refer to Equation 9.4 in Chapter 9.)',
      parts: [
        { id: 'coc_p5_a', label: '10-13: Cost of new common stock r_e', unit: '%', expected: 11.26, tolerance: 0.05, decimals: 2 },
        { id: 'coc_p5_b', label: '10-15: Cost of equity r_s from WACC', unit: '%', expected: 17.67, tolerance: 0.05, decimals: 2 },
        { id: 'coc_p5_c', label: '10-15: Constant growth rate g', unit: '%', expected: 9.10, tolerance: 0.05, decimals: 2 },
        { id: 'coc_p5_d', label: '10-15: Implied dividend payout ratio', unit: '%', expected: 50.39, tolerance: 0.25, decimals: 2 },
      ],
      hints: [
        '10-13: Divide the dividend yield D_1/P_0 by (1 − F), then add g: 5%/(1−0.05) + 6%.',
        '10-15: After finding r_s = 17.67% and g = 17.6667% − 3/35 = 9.095%, use ROE = NI / Equity ($1.1B / $6B = 18.333%) and g = ROE × (1 − Payout).',
      ],
      manualFormula: 'r_e = (D_1/P_0)/(1−F) + g; g = ROE × (1 − Payout)',
      solutionSteps: [
        {
          label: '10-13: Banyan Cost of New Common Stock r_e (5% Flotation)',
          detail:
            'Given expected dividend yield D_1 / P_0 = 5.00%, flotation F = 5.00%, and constant growth g = 6.00% (payout and ROE are not needed here), divide dividend yield by (1 − F) and add g: 5.00% / (1 − 0.05) + 6.00% = 5.2632% + 6.00% = 11.2632% ≈ 11.26%.',
          formulaLatex: 'r_e = \\frac{D_1 / P_0}{1 - F} + g = \\frac{5.00\\%}{1 - 0.05} + 6.00\\% = 5.263\\% + 6.00\\% = 11.26\\%',
          result: '11.26%',
        },
        {
          label: '10-15 (Step 1): Kahn Cost of Retained Earnings r_s From WACC',
          detail:
            'After-tax debt cost = 10.00%(1 − 0.40) = 6.00%. Substitute into WACC = 0.40 r_d(1 − T) + 0.60 r_s: 13.00% = 0.40(6.00%) + 0.60 r_s = 2.40% + 0.60 r_s → r_s = (13.00% − 2.40%) / 0.60 = 10.60% / 0.60 = 17.6667% ≈ 17.67%.',
          formulaLatex: 'r_s = \\frac{\\text{WACC} - w_d r_d(1 - T)}{w_c} = \\frac{13.00\\% - 0.40(6.00\\%)}{0.60} = \\frac{10.60\\%}{0.60} = 17.67\\%',
          result: '17.67%',
        },
        {
          label: '10-15a: Kahn Implied Constant Growth Rate g',
          detail:
            'Compute dividend yield D_1 / P_0 = $3.00 / $35.00 = 8.5714%. Subtract from r_s = 17.6667%: g = 17.6667% − 8.5714% = 9.0952% ≈ 9.10%.',
          formulaLatex: 'g = r_s - \\frac{D_1}{P_0} = 17.6667\\% - \\frac{\\$3.00}{\\$35.00} = 17.6667\\% - 8.5714\\% = 9.10\\%',
          result: '9.10%',
        },
        {
          label: '10-15b: Kahn Implied Dividend Payout Ratio',
          detail:
            'Common equity = 60% × $10.0B = $6.0B, so ROE = NI / Equity = $1.1B / $6.0B = 18.3333%. Using g = ROE × (1 − Payout): Retention = g / ROE = 9.0952% / 18.3333% = 49.610%, so Payout = 1 − 49.610% = 50.39%.',
          formulaLatex: '\\text{Payout} = 1 - \\frac{g}{\\text{ROE}} = 1 - \\frac{9.0952\\%}{18.3333\\%} = 1 - 0.4961 = 50.39\\%',
          result: '50.39%',
        },
      ],
    },
    {
      id: 'coc_p6',
      title: 'Implied Growth/EPS & Full Three-Component WACC',
      sourceRef: 'Brigham & Houston 15e, Ch. 10 · Problems 10-17 & 10-18',
      difficulty: 'Exam Level',
      marks: 15,
      prompt:
        '10-17 CALCULATION OF g AND EPS: Sidman Products’s common stock currently sells for $60.00 a share. The firm is expected to earn $5.40 per share this year and to pay a year-end dividend of $3.60, and it finances only with common equity.\na. If investors require a 9% return, what is the expected growth rate?\nb. If Sidman reinvests retained earnings in projects whose average return is equal to the stock’s expected rate of return, what will be next year’s EPS? (Hint: Refer to Equation 9.4 in Chapter 9.)\n\n10-18 WACC AND OPTIMAL CAPITAL BUDGET: Adamson Corporation is considering four average-risk projects with the following costs and rates of return:\n• Project 1: $2,000, 16.00% | Project 2: $3,000, 15.00% | Project 3: $5,000, 13.75% | Project 4: $2,000, 12.50%\nThe company estimates that it can issue debt at a rate of r_d = 10%, and its tax rate is 30%. It can issue preferred stock that pays a constant dividend of $5.00 per year at $50.00 per share. Also, its common stock currently sells for $38.00 per share; the next expected dividend, D_1, is $4.25, and the dividend is expected to grow at a constant rate of 5% per year. The target capital structure consists of 75% common stock, 15% debt, and 10% preferred stock.\na. What is the cost of each of the capital components?\nb. What is Adamson’s WACC?\nc. Only projects with expected returns that exceed WACC will be accepted. Which projects should Adamson accept?',
      parts: [
        { id: 'coc_p6_a', label: '10-17: Expected growth rate g', unit: '%', expected: 3.00, tolerance: 0.05, decimals: 2 },
        { id: 'coc_p6_b', label: '10-17: Expected next-year EPS_1', unit: '$', expected: 5.56, tolerance: 0.02, decimals: 2 },
        { id: 'coc_p6_c', label: '10-18: Cost of common equity r_s', unit: '%', expected: 16.18, tolerance: 0.05, decimals: 2 },
        { id: 'coc_p6_d', label: '10-18: Adamson WACC', unit: '%', expected: 14.19, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        '10-17: g = r_s − D_1/P_0 = 9.0% − 3.60/60 = 3.0%, then EPS_1 = 5.40 × 1.03.',
        '10-18: Weight components: 0.15×7% (debt) + 0.10×10% (preferred) + 0.75×16.1842% (common).',
      ],
      manualFormula: 'g = r_s − D_1/P_0; WACC = w_d r_d(1−T) + w_p r_p + w_c r_s',
      solutionSteps: [
        {
          label: '10-17a: Sidman Expected Growth Rate g',
          detail:
            'Rearrange DCF r_s = D_1 / P_0 + g for g: g = 9.00% − ($3.60 / $60.00) = 9.00% − 6.00% = 3.00%. (Check via retention: ROE = r_s = 9.00%, Retention = ($5.40 − $3.60)/$5.40 = 1/3 → g = 9.00% × 1/3 = 3.00%.)',
          formulaLatex: 'g = r_s - \\frac{D_1}{P_0} = 9.00\\% - \\frac{\\$3.60}{\\$60.00} = 9.00\\% - 6.00\\% = 3.00\\%',
          result: '3.00%',
        },
        {
          label: '10-17b: Sidman Expected Next-Year EPS_1',
          detail: 'Grow current EPS_0 = $5.40 by g = 3.00%: $5.40 × (1 + 0.03) = $5.562 ≈ $5.56.',
          formulaLatex: '\\text{EPS}_1 = \\text{EPS}_0(1 + g) = \\$5.40(1.03) = \\$5.56',
          result: '$5.56',
        },
        {
          label: '10-18a: Adamson Cost of Common Equity r_s',
          detail:
            'D_1 = $4.25 is already next year’s expected dividend. Divide by P_0 = $38.00 and add g = 5.00%: $4.25 / $38.00 + 5.00% = 11.1842% + 5.00% = 16.1842% ≈ 16.18%.',
          formulaLatex: 'r_s = \\frac{D_1}{P_0} + g = \\frac{\\$4.25}{\\$38.00} + 5.00\\% = 11.184\\% + 5.00\\% = 16.18\\%',
          result: '16.18%',
        },
        {
          label: '10-18b: Adamson Three-Component WACC & Project Selection',
          detail:
            'After-tax debt cost = 10.00%(1 − 0.30) = 7.00%; preferred cost = $5.00 / $50.00 = 10.00%; common cost r_s = 16.1842%. Apply target weights (15% debt, 10% preferred, 75% common): WACC = 0.15(7.00%) + 0.10(10.00%) + 0.75(16.1842%) = 1.0500% + 1.0000% + 12.1382% = 14.1882% ≈ 14.19%. (Accept Projects 1 [16.00%] and 2 [15.00%]; reject 3 [13.75%] and 4 [12.50%].)',
          formulaLatex: '\\text{WACC} = 0.15(7.00\\%) + 0.10(10.00\\%) + 0.75(16.1842\\%) = 1.05\\% + 1.00\\% + 12.14\\% = 14.19\\%',
          result: '14.19%',
        },
      ],
    },
    {
      id: 'coc_p7',
      title: 'Risk-Adjusted Hurdle Rates & Capital-Constrained Budgeting',
      sourceRef: 'Brigham & Houston 15e, Ch. 10 · Problem 10-19',
      difficulty: 'Challenge',
      marks: 14,
      prompt:
        '10-19 ADJUSTING COST OF CAPITAL FOR RISK (Parts a & b): Ziege Systems is considering the following independent projects for the coming year:\n\nZiege’s WACC is 10%, but it adjusts for risk by adding 2% to the WACC for high-risk projects and subtracting 2% for low-risk projects.\na. Which projects should Ziege accept if it faces no capital constraints?\nb. If Ziege can only invest a total of $13 million, which projects should it accept, and what would be the dollar size of its capital budget?',
      givenTable: {
        headers: ['Project', 'Required Investment', 'Rate of Return', 'Risk'],
        rows: [
          ['A', '$4 million', '14.0%', 'High'],
          ['B', '$5 million', '11.5%', 'High'],
          ['C', '$3 million', '9.5%', 'Low'],
          ['D', '$2 million', '9.0%', 'Average'],
          ['E', '$6 million', '12.5%', 'High'],
          ['F', '$5 million', '12.5%', 'Average'],
          ['G', '$6 million', '7.0%', 'Low'],
          ['H', '$3 million', '11.5%', 'Low'],
        ],
      },
      parts: [
        { id: 'coc_p7_a', label: 'a. Total unconstrained capital budget ($M)', unit: '$M', expected: 21.00, tolerance: 0.1, decimals: 2 },
        { id: 'coc_p7_b', label: 'b. Capital budget under $13M limit ($M)', unit: '$M', expected: 12.00, tolerance: 0.1, decimals: 2 },
        { id: 'coc_p7_c', label: 'Spread over hurdle rate on best project (H)', unit: '%', expected: 3.50, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        'Compare each IRR against its risk-adjusted WACC: High=12% (accept A, E), Avg=10% (accept F), Low=8% (accept C, H).',
        'Under $13M cap, rank positive excess returns: H (+3.5%, $3M), F (+2.5%, $5M), A (+2.0%, $4M) = $12M; remaining $1M cannot fund C ($3M).',
      ],
      manualFormula: 'Accept if IRR > WACC_adj (12% High, 10% Avg, 8% Low)',
      solutionSteps: [
        {
          label: 'a. Unconstrained Risk-Adjusted Capital Budget ($M)',
          detail:
            'Risk-adjusted hurdles: High = 10% + 2% = 12.0%, Average = 10.0%, Low = 10% − 2% = 8.0%. Accept A ($4M, 14.0% > 12%), C ($3M, 9.5% > 8%), E ($6M, 12.5% > 12%), F ($5M, 12.5% > 10%), and H ($3M, 11.5% > 8%). Reject B (11.5% < 12%), D (9.0% < 10%), and G (7.0% < 8%). Total budget = $4M + $3M + $6M + $5M + $3M = $21.00M.',
          formulaLatex: '\\text{Budget}_{\\text{unconstrained}} = \\$4\\text{M} + \\$3\\text{M} + \\$6\\text{M} + \\$5\\text{M} + \\$3\\text{M} = \\$21.00\\text{M}',
          result: '$21.00M',
        },
        {
          label: 'b. Constrained Capital Budget Under $13M Limit ($M)',
          detail:
            'Rank accepted projects by excess return over their risk-adjusted hurdle: (1) H (+3.5%, $3M → $3M), (2) F (+2.5%, $5M → $8M), (3) A (+2.0%, $4M → $12M). Only $1M remains, which cannot fund C ($3M). Optimal constrained budget = $3M + $5M + $4M = $12.00M (Projects H, F, A).',
          formulaLatex: '\\text{Budget}_{\\$13\\text{M cap}} = \\$3\\text{M} + \\$5\\text{M} + \\$4\\text{M} = \\$12.00\\text{M} \\;\\;(\\text{Projects H, F, A})',
          result: '$12.00M',
        },
        {
          label: 'c. Spread Over Hurdle Rate on Best Project (H)',
          detail:
            'Project H is Low-risk, so its risk-adjusted hurdle rate is 10.00% − 2.00% = 8.00%. Subtracting from H’s 11.50% rate of return gives an excess spread of 11.50% − 8.00% = 3.50%.',
          formulaLatex: '\\text{Spread}_H = \\text{IRR}_H - \\text{WACC}_{\\text{Low}} = 11.50\\% - 8.00\\% = 3.50\\%',
          result: '3.50%',
        },
      ],
    },
    {
      id: 'coc_p8',
      title: '10-Year Historical EPS CAGR to Full WACC Estimation',
      sourceRef: 'Brigham & Houston 15e, Ch. 10 · Problem 10-20',
      difficulty: 'Challenge',
      marks: 15,
      prompt:
        '10-20 WACC: The following table gives Foust Company’s earnings per share for the last 10 years. The common stock, 7.8 million shares outstanding, is now (1/1/19) selling for $65.00 per share. The expected dividend at the end of the current year (12/31/19) is 55% of the 2018 EPS. Because investors expect past trends to continue, g may be based on the historical earnings growth rate. (Note that 9 years of growth are reflected in the 10 years of data.)\n\nThe current interest rate on new debt is 9%; Foust’s marginal tax rate is 40%, and its target capital structure is 40% debt and 60% equity.\na. Calculate Foust’s after-tax cost of debt and common equity. Calculate the cost of equity as r_s = D_1/P_0 + g.\nb. Find Foust’s WACC.',
      givenTable: {
        headers: ['Year', 'EPS', 'Year', 'EPS'],
        rows: [
          ['2009', '$3.90', '2014', '$5.73'],
          ['2010', '$4.21', '2015', '$6.19'],
          ['2011', '$4.55', '2016', '$6.68'],
          ['2012', '$4.91', '2017', '$7.22'],
          ['2013', '$5.31', '2018', '$7.80'],
        ],
      },
      parts: [
        { id: 'coc_p8_a', label: '9-period historical EPS CAGR (g)', unit: '%', expected: 8.01, tolerance: 0.05, decimals: 2 },
        { id: 'coc_p8_b', label: 'Next expected dividend D_1', unit: '$', expected: 4.29, tolerance: 0.05, decimals: 2 },
        { id: 'coc_p8_c', label: 'Cost of equity r_s (D_1/P_0 + g)', unit: '%', expected: 14.61, tolerance: 0.08, decimals: 2 },
        { id: 'coc_p8_d', label: 'Foust Company WACC', unit: '%', expected: 10.92, tolerance: 0.08, decimals: 2 },
      ],
      hints: [
        'EPS doubled over 9 years: g = (7.80 / 3.90)^(1/9) − 1 = 2^(1/9) − 1 ≈ 8.01%.',
        'The expected dividend at 12/31/19 (D_1) is 55% of 2018 EPS: D_1 = 0.55 × $7.80 = $4.29 → r_s = 4.29/65 + 8.006% = 14.61% (App. B rounds to 14.6%).',
      ],
      manualFormula: 'g = (EPS_9 / EPS_0)^(1/9) − 1; WACC = 0.40 r_d(1−T) + 0.60 r_s',
      solutionSteps: [
        {
          label: 'a1. 9-Period Historical EPS Compound Growth Rate g',
          detail:
            'From 2009 ($3.90) to 2018 ($7.80) spans 9 compounding periods: g = ($7.80 / $3.90)^(1/9) − 1 = 2^(1/9) − 1 = 1.080060 − 1 = 8.0060% ≈ 8.01%.',
          formulaLatex: 'g = \\left(\\frac{\\text{EPS}_{2018}}{\\text{EPS}_{2009}}\\right)^{1/9} - 1 = \\left(\\frac{\\$7.80}{\\$3.90}\\right)^{1/9} - 1 = 2^{1/9} - 1 = 8.01\\%',
          result: '8.01%',
        },
        {
          label: 'a2. Next Expected Dividend D_1',
          detail:
            'The expected dividend at 12/31/19 (D_1) is 55% of 2018 EPS ($7.80): D_1 = 0.55 × $7.80 = $4.29.',
          formulaLatex: 'D_1 = 0.55 \\times \\text{EPS}_{2018} = 0.55 \\times \\$7.80 = \\$4.29',
          result: '$4.29',
        },
        {
          label: 'a3. Cost of Common Equity r_s (D_1 / P_0 + g)',
          detail:
            'With P_0 = $65.00, D_1 = $4.29, and g = 8.0060%: D_1 / P_0 = $4.29 / $65.00 = 6.6000%, so r_s = 6.6000% + 8.0060% = 14.6060% ≈ 14.61% (App. B rounds to 14.6%).',
          formulaLatex: 'r_s = \\frac{D_1}{P_0} + g = \\frac{\\$4.29}{\\$65.00} + 8.006\\% = 6.60\\% + 8.006\\% = 14.61\\%',
          result: '14.61%',
        },
        {
          label: 'b. Foust Company WACC',
          detail:
            'After-tax debt cost = 9.00%(1 − 0.40) = 5.40%. Apply target weights (40% debt, 60% common equity): WACC = 0.40(5.40%) + 0.60(14.6060%) = 2.1600% + 8.7636% = 10.9236% ≈ 10.92%.',
          formulaLatex: '\\text{WACC} = 0.40(9.0\\%)(1 - 0.40) + 0.60(14.606\\%) = 2.16\\% + 8.76\\% = 10.92\\%',
          result: '10.92%',
        },
      ],
    },
    {
      id: 'coc_p9',
      title: 'Ziege Rising Marginal WACC Step-Ups & Midwest Optimal Capital Budget',
      sourceRef: 'Brigham & Houston 15e, Ch. 10 · Problems 10-19(c) Full & 10-5',
      difficulty: 'Challenge',
      marks: 18,
      prompt:
        '10-19(c) ZIEGE SYSTEMS MARGINAL STEP-UPS: Continuing Problem 10-19 (base WACC = 10%, +2% for High-risk, −2% for Low-risk; projects A [$4M, 14.0%, High], B [$5M, 11.5%, High], C [$3M, 9.5%, Low], D [$2M, 9.0%, Avg], E [$6M, 12.5%, High], F [$5M, 12.5%, Avg], G [$6M, 7.0%, Low], H [$3M, 11.5%, Low]):\nc. Suppose Ziege can raise additional funds beyond the $13 million, but each new increment (or partial increment) of $5 million of new capital will cause the WACC to increase by 1%. Assuming that Ziege uses the same method of risk adjustment, which projects should it now accept, and what would be the dollar size of its capital budget?\n\n10-5 PROJECT SELECTION: Midwest Water Works estimates that its WACC is 10.5%. The company is considering the following capital budgeting projects:\n• A: $1M, 12.0% | B: $2M, 11.5% | C: $2M, 11.2% | D: $2M, 11.0% | E: $1M, 10.7% | F: $1M, 10.3% | G: $1M, 10.2%\nAssume that each of these projects is just as risky as the firm’s existing assets and that the firm may accept all the projects or only some of them. Which set of projects should be accepted? Explain.',
      parts: [
        { id: 'coc_p9_a', label: '10-19c: Low-risk hurdle rate in $13M–$18M tier', unit: '%', expected: 9.00, tolerance: 0.05, decimals: 2 },
        { id: 'coc_p9_b', label: '10-19c: High-risk hurdle rate in $13M–$18M tier', unit: '%', expected: 13.00, tolerance: 0.05, decimals: 2 },
        { id: 'coc_p9_c', label: '10-19c: Ziege optimal total capital budget ($M)', unit: '$M', expected: 15.00, tolerance: 0.1, decimals: 2 },
        { id: 'coc_p9_d', label: '10-5: Midwest optimal capital budget ($M)', unit: '$M', expected: 8.00, tolerance: 0.1, decimals: 2 },
      ],
      hints: [
        '10-19c: H ($3M) + F ($5M) + A ($4M) = $12M (all clear the initial 10% base hurdles). Next, Project C ($3M) pushes cumulative spending from $12M to $15M into the $13M–$18M bracket where base WACC = 11% (Low hurdle = 11% − 2% = 9.0% < 9.5%, ACCEPTED!).',
        'Project E ($6M, 12.5%, High) would require a 13%–14% High-risk hurdle above $15M (> 12.5%), so E is REJECTED!',
      ],
      manualFormula: 'Accept projects in descending excess-return order until Return < Risk-Adjusted Marginal WACC',
      solutionSteps: [
        {
          label: '10-19c (a): Low-Risk Hurdle Rate in the $13M–$18M Tier',
          detail:
            'Beyond $13M, the first $5M increment ($13M–$18M) raises base WACC by +1.00% from 10.00% to 11.00%. Subtract the 2.00% low-risk adjustment: 11.00% − 2.00% = 9.00%.',
          formulaLatex: '\\text{Hurdle}_{\\text{Low, }\\$13\\text{M–}\\$18\\text{M}} = (10.00\\% + 1.00\\%) - 2.00\\% = 9.00\\%',
          result: '9.00%',
        },
        {
          label: '10-19c (b): High-Risk Hurdle Rate in the $13M–$18M Tier',
          detail:
            'With base WACC = 11.00% in the $13M–$18M tier, add the +2.00% high-risk adjustment: 11.00% + 2.00% = 13.00%.',
          formulaLatex: '\\text{Hurdle}_{\\text{High, }\\$13\\text{M–}\\$18\\text{M}} = (10.00\\% + 1.00\\%) + 2.00\\% = 13.00\\%',
          result: '13.00%',
        },
        {
          label: '10-19c (c): Ziege Optimal Total Capital Budget ($M)',
          detail:
            'First $13M (base 10%): H ($3M, +3.5%), F ($5M, +2.5%), and A ($4M, +2.0%) total $12M. Next highest spread project C ($3M, Low-risk, 9.50%) pushes cumulative capital from $12M to $15M—crossing into the $13M–$18M tier where Low-risk hurdle = 9.00%. Since 9.50% > 9.00%, C is ACCEPTED! Next candidate E ($6M, High-risk, 12.50%) faces a 13.00%–14.00% High-risk hurdle above $15M (> 12.50%), so E is REJECTED. Optimal budget = $3M + $5M + $4M + $3M = $15.00M.',
          formulaLatex: '\\text{Budget}_{10\\text{-}19c} = \\$3\\text{M} + \\$5\\text{M} + \\$4\\text{M} + \\$3\\text{M} = \\$15.00\\text{M} \\;\\;(\\text{H, F, A, C})',
          result: '$15.00M',
        },
        {
          label: '10-5: Midwest Water Works Optimal Capital Budget ($M)',
          detail:
            'All projects have average risk, so compare each project’s return directly against WACC = 10.50%: accept A ($1M, 12.0%), B ($2M, 11.5%), C ($2M, 11.2%), D ($2M, 11.0%), and E ($1M, 10.7%); reject F ($1M, 10.3% < 10.5%) and G ($1M, 10.2% < 10.5%). Total budget = $1M + $2M + $2M + $2M + $1M = $8.00M.',
          formulaLatex: '\\text{Budget}_{10\\text{-}5} = \\$1\\text{M} + \\$2\\text{M} + \\$2\\text{M} + \\$2\\text{M} + \\$1\\text{M} = \\$8.00\\text{M}',
          result: '$8.00M',
        },
      ],
    },
    {
      id: 'coc_p10',
      title: 'Allied Table 10.1 Integrated WACC & Flotation Approach 1 vs. Approach 2',
      sourceRef: 'Brigham & Houston 15e, Ch. 10 · Table 10.1 & Sec. 10-6A/B',
      difficulty: 'Challenge',
      marks: 18,
      prompt:
        'Part A (15e Ch. 10 Table 10.1 & Sec. 10-6C/10-7 Allied Food Products): Allied’s target capital structure consists of 45% debt, 2% preferred stock, and 53% common equity, with a 40% marginal tax rate. Pre-tax debt YTM r_d = 10.0%; preferred pays $10.00 directly to hedge funds at $97.50 net price (no flotation costs); cost of retained earnings r_s = 13.5%, and cost of new common stock r_e = 14.1%. Allied’s addition to retained earnings in 2019 is expected to be $66 million. Compute (1) r_p (%), (2) WACC with retained earnings (%), (3) WACC with new common stock (%), and (4) Retained Earnings Breakpoint BP_RE ($M).\n\nPart B (Sec. 10-6A Add Flotation Costs to a Project’s Cost): Consider a 1-year project with an initial cost (not including flotation costs) of $100 million. After 1 year, the project is expected to produce an inflow of $115 million. Therefore, its expected rate of return is $115 / $100 − 1 = 0.15 = 15.0%. However, if the project requires the company to raise $100 million of new capital and incur $2 million of flotation costs, what is the project’s lowered expected rate of return (%)?',
      parts: [
        { id: 'coc_p10_a', label: 'Allied: Preferred stock cost r_p', unit: '%', expected: 10.26, tolerance: 0.06, decimals: 2 },
        { id: 'coc_p10_b', label: 'Allied: Composite WACC (retained earnings)', unit: '%', expected: 10.06, tolerance: 0.08, decimals: 2 },
        { id: 'coc_p10_c', label: 'Allied: Composite WACC (new common stock)', unit: '%', expected: 10.38, tolerance: 0.08, decimals: 2 },
        { id: 'coc_p10_d', label: 'Allied: Retained earnings breakpoint BP_RE ($M)', unit: '$M', expected: 124.53, tolerance: 0.25, decimals: 2 },
        { id: 'coc_p10_e', label: '10-6A: 1-yr return adding $2M flotation to cost', unit: '%', expected: 12.75, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        'Allied: r_d(1−T) = 10%(0.6) = 6.00%; r_p = 10 / 97.50 = 10.2564% (text rounds 10.3% → WACC 10.1% / 10.4%).',
        '10-6A: Total Year-0 outlay = $100M + $2M = $102M → Return = ($115M / $102M) − 1 = 12.75% (down from 15.0%!).',
      ],
      manualFormula: 'BP_RE = RE / w_c; Approach 1 Return = CF_1 / (Cost + Flotation) − 1',
      solutionSteps: [
        {
          label: 'Allied (1): Cost of Preferred Stock r_p',
          detail:
            'Annual dividend D_p = $10.00; direct-placement issuing price P_p = $97.50 (no flotation costs per 15e Sec. 10-4 fn. 10). Divide with no tax shield: $10.00 / $97.50 = 10.2564% ≈ 10.26% (Table 10.1 rounds to 10.3%).',
          formulaLatex: 'r_p = \\frac{D_p}{P_p} = \\frac{\\$10.00}{\\$97.50} = 10.26\\%',
          result: '10.26%',
        },
        {
          label: 'Allied (2): Composite WACC Using Retained Earnings',
          detail:
            'After-tax debt cost = 10.0%(1 − 0.40) = 6.00%. Weight [45%, 2%, 53%] against [6.00%, 10.2564%, 13.50%]: 0.45(6.00%) + 0.02(10.2564%) + 0.53(13.50%) = 2.7000% + 0.2051% + 7.1550% = 10.0601% ≈ 10.06% (Table 10.1 rounds to 10.1%).',
          formulaLatex: '\\text{WACC}_{RE} = 0.45(6.00\\%) + 0.02(10.26\\%) + 0.53(13.50\\%) = 10.06\\%',
          result: '10.06%',
        },
        {
          label: 'Allied (3): Marginal WACC Using New Common Stock',
          detail:
            'Above the breakpoint, replace r_s = 13.50% with r_e = 14.10%: 0.45(6.00%) + 0.02(10.2564%) + 0.53(14.10%) = 2.7000% + 0.2051% + 7.4730% = 10.3781% ≈ 10.38% (Table 10.1 rounds to 10.4%).',
          formulaLatex: '\\text{WACC}_{\\text{new}} = 0.45(6.00\\%) + 0.02(10.26\\%) + 0.53(14.10\\%) = 10.38\\%',
          result: '10.38%',
        },
        {
          label: 'Allied (4): Retained Earnings Breakpoint BP_RE ($M)',
          detail:
            'Divide 2019 addition to retained earnings ($66.0M) by common equity target weight (0.53): $66.0M / 0.53 = $124.528M ≈ $124.53M.',
          formulaLatex: 'BP_{RE} = \\frac{\\text{RE}}{w_c} = \\frac{\\$66\\text{M}}{0.53} = \\$124.53\\text{M}',
          result: '$124.53M',
        },
        {
          label: 'Sec. 10-6A: 1-Year Project Return Adding $2M Flotation to Cost',
          detail:
            'Adding $2M flotation cost to the $100M initial outlay raises total Year-0 investment to $102M. With a $115M Year-1 inflow: ($115M / $102M) − 1 = 1.127451 − 1 = 12.7451% ≈ 12.75% (down from 15.0%).',
          formulaLatex: 'r_{\\text{proj}} = \\frac{\\$115\\text{M}}{\\$100\\text{M} + \\$2\\text{M}} - 1 = \\frac{\\$115\\text{M}}{\\$102\\text{M}} - 1 = 12.75\\%',
          result: '12.75%',
        },
      ],
    },
    {
      id: 'coc_p11',
      title: 'Semiannual Bond YTM Extraction & Double-Breakpoint Marginal WACC',
      sourceRef: 'Brigham & Houston 15e, Ch. 10 · Sec. 10-2, 10-3 & 10-6C Synthesis',
      difficulty: 'Challenge',
      marks: 20,
      prompt:
        'A firm targets 40% Debt, 10% Preferred, and 50% Common Equity with T = 40%:\n• Debt: New 20-year, 8% semiannual coupon bonds ($40 every 6 mos, $1,000 par) can be issued at $828.41 (up to $6.8M of debt; beyond $6.8M, new debt costs 12% pre-tax).\n• Preferred: Pays $1.50 quarterly ($6.00/yr) on a $62.50 price with 4% flotation cost.\n• Common Equity: D_0 = $3.00, g = 6%, P_0 = $39.75, new stock flotation F = 10%, and additions to retained earnings = $6.0M.\nCompute (a) after-tax cost of the initial debt tier (%), (b) cost of preferred r_p (%), (c) external equity cost r_e (%), (d) Debt & RE breakpoints ($M) and marginal WACC for a $15.0M capital budget (%), and (e) marginal WACC for a $20.0M capital budget (%).',
      parts: [
        { id: 'coc_p11_a', label: 'a. Initial after-tax cost of debt r_d(1−T)', unit: '%', expected: 6.00, tolerance: 0.05, decimals: 2 },
        { id: 'coc_p11_b', label: 'b. Cost of preferred stock r_p', unit: '%', expected: 10.00, tolerance: 0.05, decimals: 2 },
        { id: 'coc_p11_c', label: 'c. Cost of external common equity r_e', unit: '%', expected: 14.89, tolerance: 0.05, decimals: 2 },
        { id: 'coc_p11_d', label: 'd. Marginal WACC for a $15.0M budget', unit: '%', expected: 10.84, tolerance: 0.08, decimals: 2 },
        { id: 'coc_p11_e', label: 'e. Marginal WACC for a $20.0M budget', unit: '%', expected: 11.32, tolerance: 0.08, decimals: 2 },
      ],
      hints: [
        'Bond YTM check: Try 5.0% per 6 mos (N = 40): 40 × PVIFA(5%,40) + 1000/1.05^40 = 40(17.15909) + 142.046 = $828.41 exact! Annual r_d = 10% → AT = 6.00%.',
        'Breakpoints: BP_RE = $6.0M / 0.50 = $12.0M; BP_debt = $6.8M / 0.40 = $17.0M! So at $15.0M use r_e + cheap debt; at $20.0M use r_e + 12%(0.60) = 7.20% debt!',
      ],
      manualFormula: 'BP_RE = 6.0/0.50 = $12M; BP_debt = 6.8/0.40 = $17M',
      solutionSteps: [
        {
          label: 'a. Initial After-Tax Cost of Debt r_d(1 − T)',
          detail:
            '20-year, 8% semiannual bonds have N = 40 periods, PMT = $40, FV = $1,000, and PV = −$828.41. Testing r_semi = 5.0%: PV = $40[(1 − 1.05⁻⁴⁰)/0.05] + $1,000/1.05⁴⁰ = $40(17.15909) + $142.046 = $686.36 + $142.05 = $828.41 exact. Annual r_d = 2 × 5.0% = 10.00%. With T = 40%: r_d(1 − T) = 10.00%(1 − 0.40) = 6.00%.',
          formulaLatex: 'r_d(1 - T) = (2 \\times 5.00\\%)(1 - 0.40) = 10.00\\%(0.60) = 6.00\\%',
          result: '6.00%',
        },
        {
          label: 'b. Cost of Preferred Stock r_p',
          detail:
            'Annual dividend D_p = 4 × $1.50 = $6.00. Net issuing price with 4% flotation = $62.50(1 − 0.04) = $60.00. Divide with no tax shield: $6.00 / $60.00 = 10.00%.',
          formulaLatex: 'r_p = \\frac{4 \\times \\$1.50}{\\$62.50(1 - 0.04)} = \\frac{\\$6.00}{\\$60.00} = 10.00\\%',
          result: '10.00%',
        },
        {
          label: 'c. Cost of External Common Equity r_e',
          detail:
            'Grow D_0 = $3.00 by g = 6.00%: D_1 = $3.00 × 1.06 = $3.18. Net proceeds with 10% flotation = $39.75(1 − 0.10) = $35.775. Compute r_e = $3.18 / $35.775 + 6.00% = 8.8889% + 6.00% = 14.8889% ≈ 14.89%.',
          formulaLatex: 'r_e = \\frac{D_0(1 + g)}{P_0(1 - F)} + g = \\frac{\\$3.18}{\\$39.75(0.90)} + 6.00\\% = \\frac{\\$3.18}{\\$35.775} + 6.00\\% = 14.89\\%',
          result: '14.89%',
        },
        {
          label: 'd. Marginal WACC for a $15.0M Capital Budget',
          detail:
            'Compute both breakpoints: BP_RE = $6.0M / 0.50 = $12.0M; BP_debt = $6.8M / 0.40 = $17.0M. Because $12.0M < $15.0M < $17.0M, the $15.0M budget uses external equity r_e = 14.8889% while debt remains at the initial 6.00% after-tax tier: WACC = 0.40(6.00%) + 0.10(10.00%) + 0.50(14.8889%) = 2.4000% + 1.0000% + 7.4444% = 10.8444% ≈ 10.84%.',
          formulaLatex: '\\text{WACC}_{\\$15\\text{M}} = 0.40(6.00\\%) + 0.10(10.00\\%) + 0.50(14.889\\%) = 10.84\\%',
          result: '10.84%',
        },
        {
          label: 'e. Marginal WACC for a $20.0M Capital Budget',
          detail:
            'Because $20.0M > BP_debt = $17.0M, marginal debt jumps to 12.00% pre-tax, or r_d(1 − T) = 12.00%(1 − 0.40) = 7.20%. Blend with r_p = 10.00% and r_e = 14.8889%: WACC = 0.40(7.20%) + 0.10(10.00%) + 0.50(14.8889%) = 2.8800% + 1.0000% + 7.4444% = 11.3244% ≈ 11.32%.',
          formulaLatex: '\\text{WACC}_{\\$20\\text{M}} = 0.40(7.20\\%) + 0.10(10.00\\%) + 0.50(14.889\\%) = 11.32\\%',
          result: '11.32%',
        },
      ],
    },
    {
      id: 'coc_p12',
      title: 'Skye Book vs. Market Weights + DCF vs. CAPM & Bouchard CAGR Cost',
      sourceRef: 'Brigham & Houston 15e, Ch. 10 · Problems 10-16 Full & 10-21 Variants',
      difficulty: 'Exam Level',
      marks: 15,
      prompt:
        '10-16 COST OF COMMON EQUITY: The Bouchard Company’s EPS was $6.50 in 2018, up from $4.42 in 2013. The company pays out 40% of its earnings as dividends, and its common stock sells for $36.00.\na. Calculate the past growth rate in earnings. (Hint: This is a 5-year growth period.)\nb. The last dividend was D_0 = 0.4($6.50) = $2.60. Calculate the next expected dividend, D_1, assuming that the past growth rate continues.\nc. What is Bouchard’s cost of retained earnings, r_s?\n\n10-21 CALCULATING THE WACC (DCF vs. CAPM & Book vs. Market Sensitivity): Using Skye Computer Company’s 2018 balance sheet and data (debt = $1,200k at 10% before tax, T = 35%; preferred = 10,000 shares @ $250k book / $30.00 market with $3.30 div; common = 50,000 shares @ $2,650k book / $55.00 market with D_0 = $2.10, g = 9%, and CAPM r_s = 13.58%; Accounts payable and accruals = $900k), calculate (1) DCF cost of equity r_s (%), (2) Market-Value WACC using DCF r_s (%), and (3) Book-Value WACC (excluding $900k AP) using CAPM r_s (%).',
      parts: [
        { id: 'coc_p12_a', label: '10-16a: Bouchard 5-yr EPS CAGR g', unit: '%', expected: 8.02, tolerance: 0.08, decimals: 2 },
        { id: 'coc_p12_b', label: '10-16b: Bouchard expected D_1', unit: '$', expected: 2.81, tolerance: 0.03, decimals: 2 },
        { id: 'coc_p12_c', label: '10-16c: Bouchard cost of equity r_s', unit: '%', expected: 15.81, tolerance: 0.08, decimals: 2 },
        { id: 'coc_p12_d', label: '10-21: Skye DCF cost of equity r_s', unit: '%', expected: 13.16, tolerance: 0.05, decimals: 2 },
        { id: 'coc_p12_e', label: '10-21: Skye Market-Value WACC (DCF)', unit: '%', expected: 11.13, tolerance: 0.08, decimals: 2 },
        { id: 'coc_p12_f', label: '10-21: Skye Book-Value WACC (CAPM)', unit: '%', expected: 11.35, tolerance: 0.08, decimals: 2 },
      ],
      hints: [
        '10-16: g = (6.50 / 4.42)^(1/5) − 1 = 8.02% (text rounds 8.0%). D_0 = 0.40(6.50) = $2.60 → D_1 = 2.60(1.0802) = $2.81.',
        '10-21 Book capital (excl. AP $900k) = 1,200 + 250 + 2,650 = $4,100k → weights [29.27%, 6.10%, 64.63%].',
      ],
      manualFormula: 'g = (EPS_5/EPS_0)^{1/5} − 1; Total Book Capital = Debt + Pref + Common Equity (excl. AP)',
      solutionSteps: [
        {
          label: '10-16a: Bouchard 5-Year Historical EPS CAGR g',
          detail:
            'Over 5 years from 2013 ($4.42) to 2018 ($6.50): g = ($6.50 / $4.42)^(1/5) − 1 = (1.470588)^0.2 − 1 = 1.080197 − 1 = 8.0197% ≈ 8.02% (text rounds to 8.0%).',
          formulaLatex: 'g = \\left(\\frac{\\$6.50}{\\$4.42}\\right)^{1/5} - 1 = (1.470588)^{0.2} - 1 = 8.02\\%',
          result: '8.02%',
        },
        {
          label: '10-16b: Bouchard Next Expected Dividend D_1',
          detail:
            'With D_0 = 0.40($6.50) = $2.60 and g = 8.0197%: D_1 = $2.60 × 1.080197 = $2.8085 ≈ $2.81 (using 8.00%: $2.60 × 1.08 = $2.808 ≈ $2.81).',
          formulaLatex: 'D_1 = D_0(1 + g) = \\$2.60(1 + 0.0802) = \\$2.81',
          result: '$2.81',
        },
        {
          label: '10-16c: Bouchard Cost of Retained Earnings r_s',
          detail:
            'With P_0 = $36.00, D_1 = $2.81, and App. B g = 8.00%: r_s = $2.81 / $36.00 + 8.00% = 7.8056% + 8.00% = 15.8056% ≈ 15.81% (unrounded g = 8.02% gives 15.82%).',
          formulaLatex: 'r_s = \\frac{D_1}{P_0} + g = \\frac{\\$2.81}{\\$36.00} + 8.00\\% = 7.81\\% + 8.00\\% = 15.81\\%',
          result: '15.81%',
        },
        {
          label: '10-21 (1): Skye DCF Cost of Equity r_s',
          detail:
            'Grow D_0 = $2.10 by g = 9.00%: D_1 = $2.10 × 1.09 = $2.289. Divide by P_0 = $55.00 and add g = 9.00%: $2.289 / $55.00 + 9.00% = 4.1618% + 9.00% = 13.1618% ≈ 13.16%.',
          formulaLatex: 'r_{s,\\text{DCF}} = \\frac{\\$2.10(1.09)}{\\$55.00} + 9.00\\% = \\frac{\\$2.289}{\\$55.00} + 9.00\\% = 13.16\\%',
          result: '13.16%',
        },
        {
          label: '10-21 (2): Skye Market-Value WACC Using DCF r_s',
          detail:
            'Exclude $900k AP. Market Values: Debt = $1,200k, Preferred = 10k × $30 = $300k, Common = 50k × $55 = $2,750k (Total MV = $4,250k → weights 28.2353%, 7.0588%, 64.7059%). Component costs: r_d(1 − T) = 10%(1 − 0.35) = 6.50%; r_p = $3.30/$30 = 11.00%; r_s,DCF = 13.1618%. WACC = 0.282353(6.50%) + 0.070588(11.00%) + 0.647059(13.1618%) = 1.8353% + 0.7765% + 8.5165% = 11.1282% ≈ 11.13%.',
          formulaLatex: '\\text{WACC}_{\\text{MV,DCF}} = 0.2824(6.50\\%) + 0.0706(11.00\\%) + 0.6471(13.16\\%) = 11.13\\%',
          result: '11.13%',
        },
        {
          label: '10-21 (3): Skye Book-Value WACC Using CAPM r_s',
          detail:
            'Exclude $900k AP. Book Capital = $1,200k debt + $250k preferred + $2,650k common = $4,100k → weights 1,200/4,100 = 29.2683%, 250/4,100 = 6.0976%, 2,650/4,100 = 64.6341%. With CAPM r_s = 13.58%: WACC_BV = 0.292683(6.50%) + 0.060976(11.00%) + 0.646341(13.58%) = 1.9024% + 0.6707% + 8.7773% = 11.3505% ≈ 11.35%.',
          formulaLatex: '\\text{WACC}_{\\text{BV,CAPM}} = \\frac{1,200}{4,100}(6.50\\%) + \\frac{250}{4,100}(11.00\\%) + \\frac{2,650}{4,100}(13.58\\%) = 11.35\\%',
          result: '11.35%',
        },
      ],
    },
  ],
};
