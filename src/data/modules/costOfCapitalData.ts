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
      title: '3. Retained Earnings Breakpoint (BP_RE) & Divisional Risk Adjustment (Sec. 10-8 & 10-9)',
      detail:
        'If Allied expects $66M in retained earnings and finances 53% with equity, it can fund $66M / 0.53 = $124.53M of total projects before issuing new common stock. Moreover, 15e Sec. 10-9 stresses adjusting the corporate WACC upward (e.g., +2% to +3%) for high-risk divisions and downward for safe divisions so the firm neither rejects good safe projects nor accepts bad risky ones.',
    },
  ],
  conceptSections: [
    {
      id: 'coc-c1',
      number: '01',
      title: 'Investor Capital Components & After-Tax Cost of Debt (Sec. 10-1 & 10-2)',
      subtitle: 'Excluding AP/Accruals and computing marginal r_d(1 - T) from current bond YTM.',
      intuition: [
        'In 15e Chapter 10, investor-supplied capital includes ONLY short-term notes payable, long-term debt, preferred stock, and common equity. Accounts payable and accruals arise spontaneously from daily operations and are already subtracted inside NOWC—so including them in WACC would double-count working capital and bias capital weights.',
        'For debt, interest is tax-deductible under the federal-plus-state tax rate T (commonly 35%–40% in 15e problems). Always start with the pre-tax market YTM required on NEW debt today—NEVER the old historical coupon rate on existing bonds—and multiply by (1 - T).',
      ],
      formulaLatex: 'r_{d,\\text{AT}} = r_d(1 - T)',
      formulaNote: 'Brigham & Houston 15e Equation 10.2 (Marginal YTM with Interest Tax Shield)',
      symbolLegend: [
        { symbol: 'r_d', meaning: 'Pre-tax marginal yield to maturity on new corporate bonds' },
        { symbol: 'T', meaning: 'Corporate marginal tax rate (federal + state, typically 40% in 15e)' },
      ],
      deepExplanation: [
        'Accounts payable and accrued wages fluctuate automatically with sales without explicit coupon payments and are netted out when computing NOWC. Only interest-bearing debt (notes payable + long-term bonds), preferred stock, and common equity belong in the WACC pool.',
        'Even if a firm issued 7% or 8% coupon bonds a decade ago, market interest rates move every day: investors evaluate new projects against the current marginal YTM required to float new debt today.',
      ],
      walkthrough: {
        title: 'Marginal Bond YTM vs. Historical Coupon & Tax Shield',
        sourceRef: 'Brigham & Houston 15e · Problems 10-1 & 10-22(b)',
        scenario:
          'Coleman Technologies has 15-year, 12% semiannual coupon bonds trading today at $1,153.72 ($1,000 par), and faces a 40% marginal tax rate. Find Coleman’s pre-tax r_d and after-tax debt component cost.',
        steps: [
          {
            label: 'Step 1: Solve Pre-Tax Annual YTM Manually Using Semiannual Periods',
            detail: 'N = 30 semiannual periods, PMT = $60, FV = $1,000, Price = $1,153.72 > $1,000 → YTM < 12%. Guess r_semi = 5.0% (10% annual): PV = 60×15.37245 + 1000/(1.05)^30 = 922.35 + 231.38 = $1,153.72 exact!',
            formulaLatex: 'r_d = 2 \\times 5.00\\% = 10.00\\% \\text{ (NOT the 12\\% coupon!)}',
          },
          {
            label: 'Step 2: Apply Interest Tax Shield (1 - T) at T = 40%',
            detail: 'Multiply marginal pre-tax YTM by (1 - 0.40) = 0.60.',
            formulaLatex: 'r_d(1 - T) = 10.00\\%(1 - 0.40) = 6.00\\%',
          },
        ],
        finalAnswer: 'Pre-tax marginal r_d = 10.00% · After-tax debt cost = 6.00%',
      },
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
        numerical: {
          id: 'coc_c1_num',
          title: 'Problems 10-1 & 10-3 · After-Tax Debt Cost (Holmes) & Implied Equity Cost (Pearson)',
          sourceRef: '15e Problems 10-1 & 10-3',
          difficulty: 'Core',
          marks: 6,
          prompt:
            'Part A (10-1): Holmes Company’s outstanding bonds have an 8% coupon and 10% YTM. New par bonds will yield 10%, and the marginal tax rate is 40%. What is Holmes’ after-tax cost of debt (%)?\nPart B (10-3): Pearson Motors targets 30% debt and 70% common equity (no preferred), has YTM = 9%, T = 40%, and WACC = 10.50%. Back-solve for Pearson’s cost of common equity r_s (%).',
          parts: [
            { id: 'holmes_rd', label: 'A. Holmes after-tax cost of debt (%)', unit: '%', expected: 6.0, tolerance: 0.05, decimals: 2 },
            { id: 'pearson_rs', label: 'B. Pearson cost of common equity r_s (%)', unit: '%', expected: 12.69, tolerance: 0.05, decimals: 2 },
          ],
          hints: [
            'Holmes: Ignore the 8% coupon! Use new marginal YTM = 10% × (1 - 0.40).',
            'Pearson: 10.50% = 0.30 × 9%(1 - 0.40) + 0.70 × r_s → 10.50% = 1.62% + 0.70 r_s.',
          ],
          solutionSteps: [
            {
              label: 'Part A (10-1): Holmes After-Tax Debt Cost',
              detail: '10% marginal YTM × (1 - 0.40) = 6.00%.',
              formulaLatex: 'r_d(1 - T) = 10\\%(0.60) = 6.00\\%',
            },
            {
              label: 'Part B (10-3): Back-Solving Pearson’s r_s',
              detail: 'r_d(1-T) = 9%(0.6) = 5.40%. Weighted debt contribution = 0.30 × 5.40% = 1.62%.',
              formulaLatex: 'r_s = \\frac{10.50\\% - 1.62\\%}{0.70} = \\frac{8.88\\%}{0.70} = 12.69\\%',
            },
          ],
        },
      },
    },
    {
      id: 'coc-c2',
      number: '02',
      title: 'Cost of Preferred Stock r_p (Sec. 10-3, Eq. 10.3)',
      subtitle: 'Perpetual preferred dividend divided by net issuing price—with zero tax adjustment.',
      intuition: [
        'Preferred stock’s component cost r_p equals its annual preferred dividend D_p divided by current issuing price P_p—or divided by net proceeds P_p(1 - F_p) if flotation costs are incurred (Eq. 10.3).',
        'Crucial contrast with debt: preferred dividends are paid out of AFTER-TAX net income, so the issuing firm receives NO tax deduction! Never multiply r_p by (1 - T).',
        'Wait: why did Coleman Technologies (Problem 10-22) see a 9.00% preferred yield alongside a 10.00% pre-tax bond YTM even though preferred stock is riskier to investors? Because under 15e corporate tax rules (Sec. 3-5, Table 3.8), corporate investors exclude 70% of preferred dividends received from taxable income, bidding up preferred prices and pushing pre-tax yields down!',
      ],
      formulaLatex: 'r_p = \\frac{D_p}{P_p(1 - F_p)} = \\frac{D_p}{P_{p,\\text{net}}}',
      formulaNote: 'Brigham & Houston 15e Equation 10.3 (No corporate tax shield on dividends paid)',
      symbolLegend: [
        { symbol: 'D_p', meaning: 'Fixed annual preferred dividend ($)' },
        { symbol: 'P_p(1 - F_p)', meaning: 'Net preferred issuing price per share after flotation costs' },
      ],
      deepExplanation: [
        'Because preferred dividends are equity distributions made out of after-tax income, the issuer pays 100% of r_p without any (1 - T) tax reduction—making after-tax debt (e.g., 10% × 0.60 = 6.0%) cheaper than preferred (9.0%) even when market preferred yields sit below bond YTMs.',
        'If underwriting flotation fees apply (such as 5% in Problem 10-14 Travis or 2.5% in Allied Table 10.1), divide D_p by NET proceeds P_p(1 - F_p), NOT the gross market price.',
      ],
      walkthrough: {
        title: 'Perpetual Preferred Stock Cost (Problem 10-2 · Torch Industries)',
        sourceRef: 'Brigham & Houston 15e · Problem 10-2 (App. B Verified)',
        scenario:
          'Torch Industries can issue perpetual preferred stock at $57.00 per share (no flotation fee specified) paying a constant $6.00 annual dividend. Calculate Torch’s cost of preferred stock r_p.',
        steps: [
          {
            label: 'Step 1: Divide Annual Dividend D_p by Issuing Price P_p',
            detail: 'Since preferred dividends are not tax-deductible, do NOT multiply by (1 - T).',
            formulaLatex: 'r_p = \\frac{D_p}{P_p} = \\frac{\\$6.00}{\\$57.00} = 10.526\\% \\approx 10.53\\%',
          },
        ],
        finalAnswer: 'Torch Industries cost of preferred stock r_p = 10.53%',
      },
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
            'Multiply only preferred by (1 - 0.40) because corporate buyers get a 70% exclusion',
            'Ignore preferred stock because 9% is below 10%',
          ],
          correctIndex: 0,
          explanation:
            'Corporate buyers’ 70% dividend exclusion explains why preferred yields are low in the market, but the ISSUER gets zero tax deduction for paying preferred dividends—so after-tax cost to Coleman is 9.0% vs. 6.0% for debt!',
        },
        numerical: {
          id: 'coc_c2_num',
          title: 'Problems 10-2 & 10-14 · Preferred Cost With & Without Flotation (Torch & Travis)',
          sourceRef: '15e Problems 10-2 & 10-14 (App. B Verified)',
          difficulty: 'Core',
          marks: 6,
          prompt:
            'Part A (10-2): Torch Industries sells perpetual preferred stock at $57.00 per share with an annual dividend of $6.00 (no flotation). Find r_p (%).\nPart B (10-14): Travis Industries plans to issue perpetual preferred stock paying an $11.00 annual dividend. Market price is $108.50, and flotation costs are 5% of market price (netting $103.075 ≈ $103.08/share). Find Travis’s cost of preferred stock r_p (%).',
          parts: [
            { id: 'torch', label: 'A. Torch Industries cost of preferred r_p (%)', unit: '%', expected: 10.53, tolerance: 0.05, decimals: 2 },
            { id: 'travis', label: 'B. Travis Industries net preferred cost r_p (%)', unit: '%', expected: 10.67, tolerance: 0.05, decimals: 2 },
          ],
          hints: [
            'Torch: $6.00 / $57.00.',
            'Travis: divide $11.00 by NET issuing proceeds ($108.50 × 0.95 = $103.075), NOT market price $108.50!',
          ],
          solutionSteps: [
            {
              label: 'Part A (10-2): Torch Zero-Flotation Preferred',
              detail: '$6.00 / $57.00 = 10.526% → 10.53%.',
              formulaLatex: 'r_p = \\frac{\\$6.00}{\\$57.00} = 10.53\\%',
            },
            {
              label: 'Part B (10-14): Travis Preferred With 5% Flotation',
              detail: 'Net proceeds = 108.50(1 - 0.05) = $103.075 ($103.08 rounded).',
              formulaLatex: 'r_p = \\frac{\\$11.00}{\\$108.50(0.95)} = \\frac{\\$11.00}{\\$103.075} = 10.67\\%',
            },
          ],
        },
      },
    },
    {
      id: 'coc-c3',
      number: '03',
      title: 'Cost of Retained Earnings r_s: CAPM, DCF & Bond-Yield + RP (Sec. 10-4 to 10-6)',
      subtitle: 'Triangulating equity cost using three independent textbook methods.',
      intuition: [
        '15e presents three ways to estimate the cost of internal common equity (retained earnings), r_s: (1) CAPM: r_s = r_RF + (RP_M)b_i; (2) Discounted Cash Flow (DCF): r_s = D_1 / P_0 + g; and (3) Bond-Yield-Plus-Risk-Premium: r_s = r_d + Risk Premium (typically 3%–5%, midpoint 4%).',
        'Because each method relies on different assumptions (beta estimates in CAPM vs. constant growth g in DCF vs. judgmental spread in BY+RP), financial managers compute all available methods and average them—like Allied’s 13.0%, 14.0%, 13.7% → 13.5%, or Coleman’s 14.2%, 13.8%, 14.0% → 14.0%.',
        'Watch how DCF growth g is given: sometimes directly (e.g., 6%), sometimes via Retention Ratio × ROE [g = (1 - Payout) × ROE], and sometimes as a 5-year historical EPS CAGR as in Problem 10-16 (Bouchard Company)!',
      ],
      formulaLatex: 'r_s = r_{RF} + (RP_M)b_i \\quad | \\quad r_s = \\frac{D_1}{P_0} + g \\quad | \\quad r_s = r_d + RP_{\\text{equity}}',
      formulaNote: 'Brigham & Houston 15e Equations 10.4–10.7 (Three Independent Equity Cost Estimators)',
      symbolLegend: [
        { symbol: 'r_s', meaning: 'Cost of internal common equity from retained earnings' },
        { symbol: 'RP_M', meaning: 'Market risk premium (r_M - r_RF), typically 4%–7% in CAPM' },
      ],
      deepExplanation: [
        'Common stockholders own both retained earnings and paid-in capital. Retaining net income instead of paying dividends deprives investors of reinvesting at rate r_s on equivalent-risk stocks—making r_s the strict opportunity cost of internal equity.',
        'Exam problems frequently combine DCF, CAPM, and Bond-Yield+RP (typically adding 3%–5% to the firm’s own pre-tax bond yield r_d). When all three appear without weights, take the simple arithmetic mean.',
      ],
      walkthrough: {
        title: 'Triangulating All Three Cost of Equity Methods (Problem 10-6 · Callahan)',
        sourceRef: 'Brigham & Houston 15e · Problem 10-6 (App. B Verified)',
        scenario:
          'Callahan Technologies grows constantly at g = 6%, sells for P_0 = $22.00, paid D_0 = $2.00, and will pay D_1 = $2.12. It has beta = 1.2, r_RF = 6%, r_M = 13%, and bond yield r_d = 11% (use 4% midpoint RP). Find CAPM, DCF, BY+RP, and average r_s.',
        steps: [
          {
            label: 'Step 1: DCF, CAPM, and Bond-Yield-Plus-Risk-Premium',
            detail: 'DCF uses D_1 = $2.12 (already grown!); CAPM uses RP_M = 13% - 6% = 7%; BY+RP adds 4% midpoint to 11%.',
            formulaLatex: '\\text{DCF} = \\frac{2.12}{22} + 6\\% = 15.64\\%, \\quad \\text{CAPM} = 6\\% + 1.2(7\\%) = 14.4\\%, \\quad \\text{BY+RP} = 11\\% + 4\\% = 15.0\\%',
          },
          {
            label: 'Step 2: Equal-Confidence Average Cost of Retained Earnings r_s',
            detail: 'Average (15.6% + 14.4% + 15.0%) / 3 = 15.00%.',
            formulaLatex: 'r_s = \\frac{15.6\\% + 14.4\\% + 15.0\\%}{3} = 15.0\\%',
          },
        ],
        finalAnswer: 'DCF = 15.6% · CAPM = 14.4% · BY+RP = 15.0% · Average r_s = 15.0%',
      },
      commonMistake: {
        trap: 'Confusing Market Return r_M with Market Risk Premium RP_M in CAPM, or treating Retained Earnings as free (0% cost)',
        whyWrong: 'In Problem 10-6, "average return on the market is 13%" is r_M, so RP_M = 13% - 6% = 7%. Plugging 13% directly into RP_M double-counts r_RF!',
        howToAvoid: 'Underline "return on the market (r_M)" vs. "market risk premium (RP_M = r_M - r_RF)" before writing CAPM.',
      },
      practice: {
        mcq: {
          id: 'coc_c3_mcq',
          question:
            'Why is there a positive cost r_s associated with using Retained Earnings instead of issuing new common stock (15e Sec. 10-4 & 10-22 d.1)?',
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
        numerical: {
          id: 'coc_c3_num',
          title: 'Problems 10-16 & 10-12(a) · Historical EPS Growth DCF (Bouchard) & Empire Electric r_s',
          sourceRef: '15e Problems 10-16 & 10-12(a)',
          difficulty: 'Exam Level',
          marks: 8,
          prompt:
            'Part A (10-16 Bouchard): EPS rose from $4.42 in 2013 to $6.50 in 2018 (5-year period). Payout ratio is 40% (D_0 = $2.60) and P_0 = $36.00. Assuming historical EPS growth continues, find (a1) past growth rate g (%), (a2) expected D_1 ($), and (a3) DCF cost of retained earnings r_s (%).\nPart B (10-12a Empire Electric): EEC last paid D_0 = $2.20, g = 6%, and P_0 = $26.00. Find EEC’s cost of common equity r_s (%).',
          parts: [
            { id: 'bouch_g', label: 'A1. Bouchard 5-yr EPS growth g (%)', unit: '%', expected: 8.02, tolerance: 0.05, decimals: 2 },
            { id: 'bouch_d1', label: 'A2. Bouchard next dividend D_1 ($)', unit: '$', expected: 2.81, tolerance: 0.02, decimals: 2 },
            { id: 'bouch_rs', label: 'A3. Bouchard cost of equity r_s (%)', unit: '%', expected: 15.82, tolerance: 0.08, decimals: 2 },
            { id: 'eec_rs', label: 'B. Empire Electric cost of equity r_s (%)', unit: '%', expected: 14.97, tolerance: 0.05, decimals: 2 },
          ],
          hints: [
            'Bouchard g: (6.50 / 4.42)^(1/5) - 1 = 8.02%. Then D_1 = $2.60(1.0802) = $2.8085.',
            'EEC: remember to grow D_0 = $2.20 by 1.06 to get D_1 = $2.332!',
          ],
          solutionSteps: [
            {
              label: 'Part A (10-16): Bouchard CAGR → D_1 → r_s',
              detail: 'g = (6.50/4.42)^(1/5) - 1 = 8.019%. D_1 = 2.60(1.08019) = $2.8085 (~$2.81).',
              formulaLatex: 'r_s = \\frac{\\$2.8085}{\\$36.00} + 8.019\\% = 7.801\\% + 8.019\\% = 15.82\\%',
            },
            {
              label: 'Part B (10-12a): Empire Electric DCF Cost',
              detail: 'D_1 = 2.20(1.06) = $2.332.',
              formulaLatex: 'r_s = \\frac{\\$2.332}{\\$26.00} + 6\\% = 8.969\\% + 6\\% = 14.97\\%',
            },
          ],
        },
      },
    },
    {
      id: 'coc-c4',
      number: '04',
      title: 'Flotation Costs r_e & Retained Earnings Breakpoint BP_RE (Sec. 10-7 & 10-8)',
      subtitle: 'Accounting for new equity issuing fees and marginal WACC jump points.',
      intuition: [
        'When a firm’s capital budget exhausts retained earnings and forces it to issue NEW common stock, underwriters charge a percentage flotation cost F. As shown in Eq. 10.8, flotation reduces net proceeds per share from P_0 to P_0(1 - F), raising equity cost from r_s to r_e = D_1 / [P_0(1 - F)] + g.',
        'How big can the capital budget grow before hitting r_e? Compute the Retained Earnings Breakpoint (Eq. 10.10): BP_RE = Addition to Retained Earnings / Equity Weight w_c. Up to BP_RE, WACC uses r_s; for every capital dollar above BP_RE, WACC uses r_e!',
        'When BOTH cheap debt and retained earnings have breakpoints (Problem 10-10 Olsen Outfitters), find BOTH breakpoints (BP_RE and BP_debt), locate where the total expansion dollar sits, and blend the marginal costs active on that last dollar!',
      ],
      formulaLatex: 'r_e = \\frac{D_1}{P_0(1 - F)} + g, \\qquad BP_{RE} = \\frac{\\text{Addition to Retained Earnings}}{w_c}',
      formulaNote: 'Brigham & Houston 15e Equations 10.8 & 10.10 (External Equity & Breakpoint)',
      symbolLegend: [
        { symbol: 'F', meaning: 'Percentage flotation / underwriting fee deducted from P_0' },
        { symbol: 'BP_RE', meaning: 'Total capital raised before internal retained earnings run out' },
      ],
      deepExplanation: [
        'Notice that flotation F shrinks ONLY the cash the company pockets per share [P_0(1 - F)], leaving investors’ long-run dividend growth rate g completely untouched outside the fraction bar.',
        'Once total capital raised crosses BP_RE (or any low-cost debt breakpoint BP_debt), the marginal cost of capital jumps stepwise upward for every incremental dollar beyond the breakpoint.',
      ],
      walkthrough: {
        title: 'Cost of Retained Earnings vs. New Stock With Flotation (Problem 10-7 · Evanec)',
        sourceRef: 'Brigham & Houston 15e · Problem 10-7',
        scenario:
          'Evanec Company’s next dividend is D_1 = $3.18, g = 6%, P_0 = $36.00, and new common stock nets $32.40 per share after flotation costs. Compute r_s, percentage flotation cost F, and r_e.',
        steps: [
          {
            label: 'Step 1: Compute Retained Earnings Cost r_s & Percentage Flotation F',
            detail: 'D_1 = $3.18 is already next year’s dividend. Flotation dollar fee is $36.00 - $32.40 = $3.60.',
            formulaLatex: 'r_s = \\frac{\\$3.18}{\\$36.00} + 6\\% = 14.83\\%, \\qquad F = \\frac{\\$36.00 - \\$32.40}{\\$36.00} = 10.00\\%',
          },
          {
            label: 'Step 2: Compute Cost of New Common Equity r_e Using Net Proceeds $32.40',
            detail: 'Divide D_1 = $3.18 by net price $32.40, then add g = 6% (note: never multiply g by (1 - F)!).',
            formulaLatex: 'r_e = \\frac{\\$3.18}{\\$32.40} + 6\\% = 9.815\\% + 6\\% = 15.81\\%',
          },
        ],
        finalAnswer: 'r_s = 14.83% · Flotation F = 10.00% · New Equity r_e = 15.81%',
      },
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
        numerical: {
          id: 'coc_c4_num',
          title: 'Problems 10-4 & 10-10 · Jarett Flotation Cost & Olsen Marginal Last-Dollar WACC',
          sourceRef: '15e Problems 10-4 & 10-10 (App. B Verified)',
          difficulty: 'Exam Level',
          marks: 9,
          prompt:
            'Part A (10-4 Jarett): P_0 = $30.00, D_1 = $1.00, g = 4%, and issuing new stock incurs a 10% flotation cost. Compute (a1) r_s (%) and (a2) r_e (%).\nPart B (10-10 Olsen Outfitters): Target structure is 55% equity / 45% debt, T = 40%. Olsen has $4M of retained earnings (r_s = 11%, beyond which r_e = 12.5%) and up to $4M of debt at r_d = 9% (beyond which new debt costs 13%). Olsen’s total expansion requires $8.2M. Find WACC for the LAST dollar raised (%).',
          parts: [
            { id: 'jar_rs', label: 'A1. Jarett cost of retained earnings r_s (%)', unit: '%', expected: 7.33, tolerance: 0.05, decimals: 2 },
            { id: 'jar_re', label: 'A2. Jarett cost of new equity r_e (%)', unit: '%', expected: 7.7, tolerance: 0.05, decimals: 2 },
            { id: 'olsen_wacc', label: 'B. Olsen WACC on the $8.2M-th dollar (%)', unit: '%', expected: 9.31, tolerance: 0.05, decimals: 2 },
          ],
          hints: [
            'Jarett: P_net = $30.00(0.90) = $27.00 → r_e = $1.00/$27.00 + 4%.',
            'Olsen: BP_RE = $4M / 0.55 = $7.27M; BP_debt = $4M / 0.45 = $8.89M. At $8.2M, Olsen has crossed BP_RE ($7.27M) so it uses r_e = 12.5%, while STILL below BP_debt ($8.89M) so it uses r_d = 9%!',
          ],
          solutionSteps: [
            {
              label: 'Part A (10-4): Jarett r_s vs. r_e',
              detail: 'r_s = 1/30 + 0.04 = 7.33%; r_e = 1/(30×0.9) + 0.04 = 1/27 + 0.04 = 7.70%.',
              formulaLatex: 'r_s = 7.33\\%, \\qquad r_e = \\frac{1}{27} + 0.04 = 7.70\\%',
            },
            {
              label: 'Part B (10-10): Locate $8.2M Relative to Both Breakpoints',
              detail: 'BP_RE = $4M/0.55 = $7.27M < $8.2M < BP_debt = $4M/0.45 = $8.89M. So use r_e = 12.5% and r_d = 9%!',
              formulaLatex: '\\text{WACC}_{\\$8.2\\text{M}} = 0.45(9\\%)(1 - 0.40) + 0.55(12.5\\%) = 2.43\\% + 6.875\\% = 9.31\\%',
            },
          ],
        },
      },
    },
    {
      id: 'coc-c5',
      number: '05',
      title: 'Composite WACC, Market-Value Weights & Divisional Risk (Sec. 10-7 & 10-9)',
      subtitle: 'Allied Table 10.1 synthesis and avoiding single-hurdle-rate capital misallocation.',
      intuition: [
        'When target capital structure is not given directly, compute weights using MARKET VALUES—Shares × Current Share Price for equity and current market value for debt—NEVER balance-sheet book equity! And always exclude spontaneous Accounts Payable & Accruals from the total.',
        'In 15e Section 10-9, a firm with divisions of different risk (say, a safe division at 7%, average at 10%, and high-risk at 13%) MUST adjust each project’s hurdle rate for risk. Applying the flat 10% corporate WACC to all divisions automatically rejects safe value-creating projects (like 9% > 7%) and accepts risky value-destroying projects (like 11% < 13%)!',
      ],
      formulaLatex: '\\text{WACC} = w_d r_d(1 - T) + w_p r_p + w_c r_s',
      formulaNote: 'Brigham & Houston 15e Equation 10.1 & Sec. 10-9 Divisional Risk-Adjusted Hurdle Rates',
      symbolLegend: [
        { symbol: 'w_d, w_p, w_c', meaning: 'Target (or market-value) capital weights summing to 1.00' },
        { symbol: 'WACC', meaning: 'Marginal cost of capital for an average-risk project' },
      ],
      deepExplanation: [
        'Market values outperform historical accounting book figures because shareholders evaluate returns against what their shares are worth TODAY (Shares × P_0), not original paid-in par value.',
        'Under Sec. 10-9, composite WACC applies strictly to average-risk investments. Adding +2% to +3% for risky R&D divisions and subtracting 2% for stable utility divisions prevents misallocating capital.',
      ],
      walkthrough: {
        title: 'Allied Food Products Composite WACC & Breakpoint Synthesis',
        sourceRef: 'Brigham & Houston 15e · Table 10.1 & Sec. 10-7/10-8',
        scenario:
          'Allied targets 45% debt (r_d = 10%, T = 40%), 2% preferred ($10 dividend at $97.50 net price), and 53% common equity (r_s = 13.5%, r_e = 14.1% with 10% flotation). Verify Allied’s Table 10.1 WACC with retained earnings vs. new stock, plus BP_RE given $66M retained earnings.',
        steps: [
          {
            label: 'Step 1: Compute After-Tax Debt & Preferred Component Costs',
            detail: 'Debt AT = 10%(0.60) = 6.0%; Preferred = $10/$97.50 = 10.26% (rounded 10.3% in Table 10.1).',
            formulaLatex: 'w_d r_d(1-T) = 0.45(6.0\\%) = 2.70\\%, \\qquad w_p r_p = 0.02(10.26\\%) = 0.21\\%',
          },
          {
            label: 'Step 2: WACC With Retained Earnings vs. New Stock, Plus BP_RE',
            detail: 'Below BP_RE = $66M / 0.53 = $124.53M: 2.70 + 0.21 + 0.53(13.5) = 10.06% (~10.1%). Above $124.53M: replace 13.5% with 14.1% → 10.38% (~10.4%).',
            formulaLatex: '\\text{WACC}_{RE} = 10.06\\% \\;(\\approx 10.1\\%), \\quad \\text{WACC}_{new} = 10.38\\% \\;(\\approx 10.4\\%), \\quad BP_{RE} = \\$124.53\\text{M}',
          },
        ],
        finalAnswer: 'WACC_RE = 10.06% (10.1%) · WACC_new = 10.38% (10.4%) · BP_RE = $124.53M',
      },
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
        numerical: {
          id: 'coc_c5_num',
          title: 'Allied Food Products · Table 10.1 Exact WACC & Breakpoint Verification',
          sourceRef: '15e Chapter 10 Table 10.1 & Eq. 10.10',
          difficulty: 'Exam Level',
          marks: 7,
          prompt:
            'Allied targets 45% debt (r_d = 10%, T = 40%), 2% preferred (r_p = 10.26% from $10 / $97.50), and 53% common equity (r_s = 13.5%, r_e = 14.1%), with $66M projected retained earnings.\nCompute (a) composite WACC using retained earnings (%), (b) marginal WACC using new common stock (%), and (c) Retained Earnings Breakpoint BP_RE ($ millions).',
          parts: [
            { id: 'wacc_re', label: 'a. Allied WACC with retained earnings (%)', unit: '%', expected: 10.06, tolerance: 0.06, decimals: 2 },
            { id: 'wacc_new', label: 'b. Allied WACC with new common stock (%)', unit: '%', expected: 10.38, tolerance: 0.06, decimals: 2 },
            { id: 'bp_re', label: 'c. Retained Earnings Breakpoint BP_RE ($M)', unit: '$', expected: 124.53, tolerance: 0.2, decimals: 2 },
          ],
          hints: [
            'w_d r_d(1-T) = 0.45 × 6.0% = 2.70%; w_p r_p = 0.02 × 10.26% = 0.205%.',
            'BP_RE = $66M / 0.53.',
          ],
          solutionSteps: [
            {
              label: 'a & b. WACC Below & Above Breakpoint',
              detail: 'Using r_s = 13.5%: 2.70 + 0.205 + 7.155 = 10.06% (Table 10.1 shows 10.1%). Using r_e = 14.1%: 2.70 + 0.205 + 7.473 = 10.38% (10.4%).',
              formulaLatex: '\\text{WACC}_{RE} = 10.06\\%, \\qquad \\text{WACC}_{new} = 10.38\\%',
            },
            {
              label: 'c. Retained Earnings Breakpoint',
              detail: 'Divide retained earnings $66M by equity target weight 0.53.',
              formulaLatex: 'BP_{RE} = \\frac{\\$66\\text{M}}{0.53} = \\$124.53\\text{M}',
            },
          ],
        },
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
          label: 'Step 1: Compute After-Tax Debt, Preferred & Equity Component Costs',
          detail: 'r_d(1-T) = 12%(0.6) = 7.20%; r_p = $11/$95 = 11.58%; r_s = 3.60(1.09)/$54 + 9% = 3.924/54 + 9% = 16.27%.',
          formulaLatex: 'r_d(1-T) = 7.20\\%, \\quad r_p = 11.58\\%, \\quad r_s = 16.27\\%',
        },
        {
          label: 'Step 2: Compute Composite WACC & Retained Earnings Breakpoint',
          detail: 'Addition to RE = $34,285.72 × 0.70 = $24,000. BP_RE = $24,000 / 0.60 = $40,000.',
          formulaLatex: '\\text{WACC} = 0.25(7.20\\%) + 0.15(11.58\\%) + 0.60(16.27\\%) = 13.30\\%, \\quad BP_{RE} = \\$40,000',
        },
        {
          label: 'Step 3: Select Optimal Capital Budget',
          detail: 'Accept A ($10k, 17.4%), B ($20k, 16.0%), and C ($10k, 14.2%)—all exceed 13.30% WACC and total exactly $40,000 (= BP_RE). Reject D (13.2%) & E (12.0%).',
          formulaLatex: '\\text{Accept A, B, C} \\implies \\text{Optimal Budget} = \\$40,000',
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
          label: 'Step 1: Exclude AP ($10) & Value Debt and Equity at Market Prices',
          detail: 'Debt MV = $1,167; Equity MV = 576 × $4.00 = $2,304 (ignoring $1,703 book equity!). Total MV = $3,471.',
          formulaLatex: 'w_d = \\frac{1,167}{3,471} = 33.62\\%, \\qquad w_c = \\frac{2,304}{3,471} = 66.38\\%',
        },
        {
          label: 'Step 2: Multiply by After-Tax Debt (6.0%) and Equity (14.0%)',
          detail: '0.3362(6.0%) + 0.6638(14.0%) = 2.02% + 9.29% = 11.31%.',
          formulaLatex: '\\text{WACC} = 11.31\\%',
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
        'Coleman Technologies has T = 40% and targets 30% debt, 10% preferred, and 60% common equity:\n• Debt: 15-yr, 12% semiannual bonds selling at $1,153.72 (private placement, 0% flotation).\n• Preferred: 10%, $100 par, quarterly dividend ($2.50/qtr) selling at $111.10.\n• Common equity: P_0 = $50.00, D_0 = $4.19, g = 5%, b = 1.2, r_RF = 7%, RP_M = 6%, BY risk premium = 4%. New stock flotation F = 15%.\nCompute (a) after-tax debt cost (%), (b) nominal cost of preferred r_p (%), (c) average r_s (%) across CAPM, DCF, and BY+RP, (d) new stock cost r_e (%) with 15% flotation, and (e) composite WACC (%) using retained earnings.',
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
          label: 'a & b. After-Tax Debt & Preferred Stock',
          detail: 'Semiannual YTM = 5.0% → 10.0% annual → 10%(0.60) = 6.00%. Preferred = $10 / $111.10 = 9.00% nominal.',
          formulaLatex: 'r_d(1-T) = 6.00\\%, \\qquad r_p = \\frac{\\$10.00}{\\$111.10} = 9.00\\%',
        },
        {
          label: 'c & d. Common Equity r_s Triangulation & Flotation r_e',
          detail: 'CAPM = 14.20%, DCF = 13.80%, BY+RP = 14.00% → avg r_s = 14.00%. Flotation F = 15% gives P_net = $42.50.',
          formulaLatex: 'r_s = 14.00\\%, \\qquad r_e = \\frac{4.19(1.05)}{50(0.85)} + 5\\% = 10.35\\% + 5\\% = 15.35\\%',
        },
        {
          label: 'e. Coleman Composite WACC (With Retained Earnings)',
          detail: '0.30(6.00%) + 0.10(9.00%) + 0.60(14.00%) = 1.80% + 0.90% + 8.40% = 11.10%.',
          formulaLatex: '\\text{WACC} = 11.10\\%',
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
        'Skye Computer’s balance sheet shows AP & Accruals = $900k, Debt (ST $100k + LT $1,100k @ 10% par) = $1,200k, Preferred (10,000 shares, book $250k) selling at $30.00 ($3.30 dividend), and Common (50,000 shares, book $2,650k) selling at $55.00 (D_0 = $2.10, g = 9%, F = 10%). Also T = 35%, r_RF = 6%, RP_M = 5%, b = 1.516.\nUsing MARKET-VALUE weights and CAPM r_s (plus the DCF flotation differential r_e - r_s as instructed in 10-21c), find (a) MV debt weight w_d (%), (b) MV equity weight w_c (%), (c) CAPM r_s (%), (d) WACC with retained earnings (%), and (e) WACC with new common stock (%).',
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
          label: 'a & b. Market-Value Capital Weights (Exclude AP $900k)',
          detail: 'Debt = $1,200k (28.24%), Pref = $300k (7.06%), Equity = $2,750k (64.71%), Total MV = $4,250k.',
          formulaLatex: 'w_d = 28.24\\%, \\quad w_p = 7.06\\%, \\quad w_c = 64.71\\%',
        },
        {
          label: 'c. Component Costs (AT Debt, Pref, CAPM r_s, Adjusted r_e)',
          detail: 'r_d(1-T) = 10%(0.65) = 6.50%; r_p = $3.30/$30 = 11.00%; CAPM r_s = 6% + 1.516(5%) = 13.58%; DCF diff = 13.62% - 13.16% = 0.46% → r_e = 14.04%.',
          formulaLatex: 'r_s = 13.58\\%, \\qquad r_e = 14.04\\%',
        },
        {
          label: 'd & e. Skye MV WACC Before & After Breakpoint',
          detail: 'Using CAPM r_s: 0.2824(6.50) + 0.0706(11.00) + 0.6471(13.58) = 11.40%. Using r_e = 14.04%: 11.70%.',
          formulaLatex: '\\text{WACC}_{RE} = 11.40\\%, \\qquad \\text{WACC}_{new} = 11.70\\%',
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
        'Part A (10-9 Paulson): Balance sheet has AP & Accruals = $10, ST Debt = $47, LT Debt = $1,120 (at par), and 576 common shares at $4.00/share. Given r_d = 10%, T = 40%, r_s = 14%, find Paulson’s Market-Value WACC (%).\nPart B (10-12 Empire Electric): Target structure is 35% debt (r_d = 9%, T = 40%) and 65% common equity (D_0 = $2.20, g = 6%, P_0 = $26.00). Project A yields 12% and Project B yields 11%. Find (b1) r_s (%) and (b2) EEC’s WACC (%).',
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
          label: 'Part A (10-9): Paulson Market-Value WACC',
          detail: 'Exclude $10 AP! w_d = 1,167/3,471 = 33.62%, w_c = 2,304/3,471 = 66.38%.',
          formulaLatex: '\\text{WACC} = 0.3362(6\\%) + 0.6638(14\\%) = 11.31\\%',
        },
        {
          label: 'Part B (10-12): Empire Electric WACC & Acceptance',
          detail: 'r_s = 2.332/26 + 6% = 14.97%. WACC = 0.35(5.40%) + 0.65(14.969%) = 11.62%. Accept Project A (12%), reject B (11%).',
          formulaLatex: '\\text{WACC} = 11.62\\%',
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
        'Part A (10-8): Palencia Paints uses 35% debt and 65% common equity. Debt costs r_d = 8%, T = 40%, P_0 = $22.00, D_0 = $2.25, and g = 5%. Find Palencia’s cost of common equity r_s and WACC.\n\nPart B (10-11): Hook Industries has WACC = 13.95%, r_d = 11%, T = 35%, D_0 = $2.00, P_0 = $24.75, and g = 7%, using only debt and internal equity. What percentage of Hook’s capital structure is debt (w_d)?',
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
          label: 'Part A (10-8): Palencia Cost of Equity & WACC',
          detail: 'r_s = 2.25(1.05)/22 + 5% = 15.74%. WACC = 0.35 × 8%(1 − 0.40) + 0.65 × 15.7386% = 1.68% + 10.23% = 11.91%.',
          formulaLatex: 'r_s = 15.74\\%, \\quad \\text{WACC} = 11.91\\%',
        },
        {
          label: 'Part B (10-11): Solving for Target Debt Weight w_d',
          detail: 'AT r_d = 11%(0.65) = 7.15%; r_s = 2.14/24.75 + 7% = 15.6465%. w_d = (15.6465 − 13.95)/(15.6465 − 7.15) = 19.97% (≈ 20%).',
          formulaLatex: 'w_d = \\frac{15.6465\\% - 13.95\\%}{15.6465\\% - 7.15\\%} = 19.97\\%',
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
        'Part A (10-13): Banyan Co.’s expected dividend yield (D_1/P_0) is 5%, growth g = 6%, and issuing new common stock incurs a 5% flotation cost (F = 5%). Compute Banyan’s cost of new external equity r_e.\n\nPart B (10-15): Kahn Inc. targets 60% equity and 40% debt. WACC = 13%, r_d = 10%, T = 40%, D_1 = $3.00, P_0 = $35.00. Total assets = $10B financed identically to its target mix, and Net Income = $1.1B. Find Kahn’s (1) cost of equity r_s, (2) growth rate g, and (3) retention/payout ratio (compute Dividend Payout Ratio %).',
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
          label: 'Part A (10-13): External Equity With Flotation Cost',
          detail: 'r_e = 5% / (1 − 0.05) + 6% = 5.263% + 6% = 11.26%.',
          formulaLatex: 'r_e = \\frac{5\\%}{0.95} + 6\\% = 11.26\\%',
        },
        {
          label: 'Part B (10-15): Reverse-Solving WACC → g → Payout',
          detail: '0.13 = 0.40(10%×0.6) + 0.60 r_s → r_s = 10.6%/0.60 = 17.6667%. g = 17.6667% − 3/35 = 9.0952% ≈ 9.10%. ROE = 1.1B/(0.6×10B) = 18.333%. Retention = g/ROE = 9.0952/18.333 = 49.61% → Payout = 50.39%.',
          formulaLatex: 'r_s = 17.67\\%, \\quad g = 9.10\\%, \\quad \\text{Payout} = 50.39\\%',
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
        'Part A (10-17): Sidman Co. stock trades at P_0 = $60.00, last EPS_0 = $5.40, expected D_1 = $3.60, and r_s = 9.0%. Compute constant growth rate g and expected EPS_1.\n\nPart B (10-18): Adamson Corp. uses 75% common equity, 15% preferred stock, and 10% debt. Before-tax r_d = 10%, T = 30%, preferred pays $5 on a $50 price (zero flotation), common P_0 = $38.00, D_1 = $4.25, and g = 5%. Find r_s and overall WACC.',
      parts: [
        { id: 'coc_p6_a', label: '10-17: Expected growth rate g', unit: '%', expected: 3.00, tolerance: 0.05, decimals: 2 },
        { id: 'coc_p6_b', label: '10-17: Expected next-year EPS_1', unit: '$', expected: 5.56, tolerance: 0.02, decimals: 2 },
        { id: 'coc_p6_c', label: '10-18: Cost of common equity r_s', unit: '%', expected: 16.18, tolerance: 0.05, decimals: 2 },
        { id: 'coc_p6_d', label: '10-18: Adamson WACC', unit: '%', expected: 14.19, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        '10-17: g = r_s − D_1/P_0 = 9.0% − 3.60/60 = 3.0%, then EPS_1 = 5.40 × 1.03.',
        '10-18: Weight components: 0.10×7% (debt) + 0.15×10% (preferred) + 0.75×16.1842% (common).',
      ],
      manualFormula: 'g = r_s − D_1/P_0; WACC = w_d r_d(1−T) + w_p r_p + w_c r_s',
      solutionSteps: [
        {
          label: 'Part A (10-17): Sidman Growth & EPS_1',
          detail: 'g = 9.0% − 3.60/60 = 3.00%. EPS_1 = 5.40 × (1.03) = $5.56.',
          formulaLatex: 'g = 3.00\\%, \\quad EPS_1 = \\$5.56',
        },
        {
          label: 'Part B (10-18): 3-Component WACC',
          detail: 'AT r_d = 10%(0.70) = 7.00%; r_p = 5/50 = 10.00%; r_s = 4.25/38 + 5% = 16.1842%. WACC = 0.10(7) + 0.15(10) + 0.75(16.1842) = 14.19%.',
          formulaLatex: '\\text{WACC} = 0.70\\% + 1.50\\% + 12.14\\% = 14.19\\%',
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
        'Ziege Systems has an average-risk WACC = 10% (+2% for High-risk = 12%, −2% for Low-risk = 8%). Independent projects: A ($4M, 14.0%, High), B ($5M, 11.5%, High), C ($3M, 9.5%, Low), D ($2M, 9.0%, Avg), E ($6M, 12.5%, High), F ($5M, 12.5%, Avg), G ($6M, 7.0%, Low), H ($3M, 11.5%, Low). Compute total accepted capital budget under (a) unconstrained funding, and (b) a $13M capital spending limit ranking highest return-spread above hurdle rate.',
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
          label: 'a. Unconstrained Risk-Adjusted Acceptance',
          detail: 'Accept A ($4M, 14%>12%), C ($3M, 9.5%>8%), E ($6M, 12.5%>12%), F ($5M, 12.5%>10%), and H ($3M, 11.5%>8%) = $21.00M.',
          formulaLatex: '\\text{Budget}_{\\text{unconstrained}} = 4 + 3 + 6 + 5 + 3 = \\$21\\text{M}',
        },
        {
          label: 'b. $13M Cap Ranking',
          detail: 'Top spreads: H (+3.5%, $3M), F (+2.5%, $5M), A (+2.0%, $4M) → $3 + $5 + $4 = $12M total (leaving $1M short of C).',
          formulaLatex: '\\text{Budget}_{\\$13\\text{M cap}} = \\$12\\text{M} \\;\\;(\\text{Projects H, F, A})',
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
        'Foust Company’s EPS grew from $3.90 (9 years ago) to $7.80 today across 9 compounding periods. Its constant dividend payout is 55%, stock price P_0 = $65.00, target capital structure is 40% debt and 60% common equity, debt yield is r_d = 9.0%, and T = 40%. Estimate EPS growth rate g, D_1, r_s, and Foust’s WACC.',
      parts: [
        { id: 'coc_p8_a', label: '9-period historical EPS CAGR (g)', unit: '%', expected: 8.01, tolerance: 0.05, decimals: 2 },
        { id: 'coc_p8_b', label: 'Next expected dividend D_1', unit: '$', expected: 4.29, tolerance: 0.05, decimals: 2 },
        { id: 'coc_p8_c', label: 'Cost of equity r_s (D_1/P_0 + g)', unit: '%', expected: 14.61, tolerance: 0.08, decimals: 2 },
        { id: 'coc_p8_d', label: 'Foust Company WACC', unit: '%', expected: 10.92, tolerance: 0.08, decimals: 2 },
      ],
      hints: [
        'EPS doubled over 9 years: g = (7.80 / 3.90)^(1/9) − 1 = 2^(1/9) − 1 ≈ 8.01%.',
        'Use App. B textbook convention: D_0 = 0.55×7.80 = $4.29 or D_1 = $4.29 (wait: textbook uses D_1 = 0.55×7.80 = $4.29 OR D_1 = 4.29×1.0801? Notice App. B gives r_s = 14.6% and WACC = 10.92%, which comes from D_1 = $4.29 → 4.29/65 + 8.006% = 14.606%!).',
      ],
      manualFormula: 'g = (EPS_9 / EPS_0)^(1/9) − 1; WACC = 0.40 r_d(1−T) + 0.60 r_s',
      solutionSteps: [
        {
          label: 'Step 1: Historical CAGR & Cost of Equity',
          detail: 'g = (7.80/3.90)^(1/9) − 1 = 8.01%. Using 55% of $7.80 gives D_1 = $4.29 (exact App. B basis), so r_s = 4.29/65 + 8.006% = 14.61%.',
          formulaLatex: 'g = 8.01\\%, \\quad r_s = \\frac{4.29}{65} + 8.01\\% = 14.61\\%',
        },
        {
          label: 'Step 2: Foust WACC',
          detail: 'AT debt = 9%(1 − 0.40) = 5.40%. WACC = 0.40(5.40%) + 0.60(14.606%) = 2.16% + 8.76% = 10.92%.',
          formulaLatex: '\\text{WACC} = 0.40(5.40\\%) + 0.60(14.61\\%) = 10.92\\%',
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
        'Part A (10-19c Ziege Systems Full): Ziege’s base WACC is 10% for up to $13M of capital (+2% for High-risk, −2% for Low-risk). Beyond $13M, each $5M increment (or partial increment: $13M–$18M, $18M–$23M, etc.) increases base WACC by +1 percentage point. Projects ranked by spread over base hurdle: H ($3M, 11.5%, Low), F ($5M, 12.5%, Avg), A ($4M, 14.0%, High), C ($3M, 9.5%, Low), E ($6M, 12.5%, High), B ($5M, 11.5%, High), D ($2M, 9.0%, Avg), G ($6M, 7.0%, Low). Compute (1) marginal Low-risk hurdle rate (%) inside the $13M–$18M bracket, (2) marginal High-risk hurdle rate (%) inside $13M–$18M, and (3) optimal total capital budget ($M).\nPart B (10-5 Midwest Water Works): With constant WACC = 10.5%, independent average-risk projects are A ($1M, 12.0%), B ($2M, 11.5%), C ($2M, 11.2%), D ($2M, 11.0%), E ($1M, 10.7%), F ($1M, 10.3%), G ($1M, 10.2%). Find Midwest’s optimal capital budget ($M).',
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
          label: 'Part A (10-19c): Marginal Step-Up Schedule',
          detail: 'First $13M: base = 10% (H, F, A = $12M accepted). $13M–$18M tier: base = 11% → Low hurdle = 9.0%, High hurdle = 13.0%. Project C (Low, 9.5% > 9.0%, $3M) brings total to $15M. Next Project E (High, 12.5% < 13.0%) fails! Optimal budget = $15M (H, F, A, C).',
          formulaLatex: '\\text{Budget}_{10\\text{-}19c} = 3 + 5 + 4 + 3 = \\$15.00\\text{M}',
        },
        {
          label: 'Part B (10-5): Midwest Unconstrained Optimal Budget',
          detail: 'Accept all independent projects exceeding 10.5% WACC: A ($1M) + B ($2M) + C ($2M) + D ($2M) + E ($1M) = $8.00M (reject F 10.3% & G 10.2%).',
          formulaLatex: '\\text{Budget}_{10\\text{-}5} = \\$8.00\\text{M}',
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
        'Part A (15e Allied Table 10.1): Allied targets 45% debt, 2% preferred, and 53% common equity (T = 40%). Pre-tax debt YTM r_d = 10.0%; preferred pays $10.00 on $100 par with 2.5% flotation; retained earnings cost r_s = 13.5% and new common equity cost r_e = 14.1%. Expected additions to retained earnings = $66.0M. Compute (1) Allied preferred cost r_p (%), (2) WACC using retained earnings (%), (3) WACC using new common stock (%), and (4) Retained Earnings Breakpoint BP_RE ($M).\nPart B (Sec. 10-6A Flotation Approach 1): A 1-year project requires $100M in productive investment plus $2M of underwriting flotation costs, and pays $115M at Year 1. Compute its flotation-adjusted return (%).',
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
          label: 'Part A: Allied Food Products Table 10.1 Verification',
          detail: 'r_p = $10/$97.50 = 10.26%. WACC_RE = 0.45(6.0%) + 0.02(10.256%) + 0.53(13.5%) = 10.06% (text: 10.1%). WACC_new = 0.45(6.0%) + 0.02(10.256%) + 0.53(14.1%) = 10.38% (text: 10.4%). BP_RE = 66 / 0.53 = $124.53M.',
          formulaLatex: '\\text{WACC}_{RE} = 10.06\\%, \\quad \\text{WACC}_{new} = 10.38\\%, \\quad BP_{RE} = \\$124.53\\text{M}',
        },
        {
          label: 'Part B (Sec. 10-6A): Adding Flotation Dollars to Year-0 Project Outlay',
          detail: 'Raising $100M + $2M flotation = $102M initial outlay → $115M / $102M − 1 = 12.75%.',
          formulaLatex: 'r_{\\text{proj}} = \\frac{\\$115\\text{M}}{\\$102\\text{M}} - 1 = 12.75\\%',
        },
      ],
    },
    {
      id: 'coc_p11',
      title: 'Semiannual Bond YTM Extraction & Double-Breakpoint Marginal WACC',
      sourceRef: 'Brigham & Houston 15e, Ch. 10 · Sec. 10-2, 10-3 & 10-8 Synthesis',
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
          label: 'a–c. Marginal Debt, Preferred & External Equity Costs',
          detail: 'Bond semi YTM = 5.0% → r_d = 10% → AT = 6.00%. Pref: net = 62.50(0.96) = $60 → r_p = 6/60 = 10.00%. Equity: D_1 = 3.00(1.06) = $3.18 → r_s = 3.18/39.75 + 6% = 14.00%; r_e = 3.18/(39.75×0.90) + 6% = 14.89%.',
          formulaLatex: 'r_{d,\\text{AT}} = 6.00\\%, \\quad r_p = 10.00\\%, \\quad r_e = 14.89\\%',
        },
        {
          label: 'd–e. Double-Breakpoint Marginal WACC ($15M vs. $20M)',
          detail: 'BP_RE = $12M, BP_debt = $17M. At $15M ($12M < $15M < $17M): 0.40(6.00) + 0.10(10.00) + 0.50(14.889) = 10.84%. At $20M (> $17M): debt jumps to 7.20% → 0.40(7.20) + 0.10(10.00) + 0.50(14.889) = 11.32%.',
          formulaLatex: '\\text{WACC}_{15\\text{M}} = 10.84\\%, \\qquad \\text{WACC}_{20\\text{M}} = 11.32\\%',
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
        'Part A (10-16 Bouchard Full): Bouchard’s EPS grew from $4.42 (2013) to $6.50 (2018) over 5 years. Dividend payout = 40% and stock price P_0 = $36.00. Compute (1) 5-year EPS CAGR g (%), (2) next expected dividend D_1 ($), and (3) cost of retained earnings r_s (%).\nPart B (10-21 Skye Sensitivity): Recall Skye Computer’s debt = $1,200k (AT cost 6.50%), preferred = $250k book / $300k MV (r_p = 11.00%), common = $2,650k book / $2,750k MV (D_0 = $2.10, g = 9%, P_0 = $55.00, CAPM r_s = 13.58%). Compute (1) DCF r_s (%), (2) Market-Value WACC using DCF r_s (%), and (3) Book-Value WACC (excluding $900k AP) using CAPM r_s (%).',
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
          label: 'Part A (10-16): Bouchard Growth & DCF Cost of Equity',
          detail: 'g = (6.50/4.42)^0.2 − 1 = 8.02%. D_0 = $2.60 → D_1 = 2.60(1.0802) = $2.81. r_s = 2.81/36 + 8.02% = 15.81%.',
          formulaLatex: 'g = 8.02\\%, \\quad D_1 = \\$2.81, \\quad r_s = 15.81\\%',
        },
        {
          label: 'Part B (10-21): DCF vs. CAPM & Market vs. Book Comparison',
          detail: 'DCF r_s = 2.10(1.09)/55 + 9% = 13.16%. Market-Value WACC (DCF) = 0.2824(6.5) + 0.0706(11) + 0.6471(13.16) = 11.13%. Book-Value WACC (CAPM) = (1200/4100)(6.5) + (250/4100)(11) + (2650/4100)(13.58) = 11.35%.',
          formulaLatex: '\\text{WACC}_{\\text{MV,DCF}} = 11.13\\%, \\qquad \\text{WACC}_{\\text{BV,CAPM}} = 11.35\\%',
        },
      ],
    },
  ],
};
