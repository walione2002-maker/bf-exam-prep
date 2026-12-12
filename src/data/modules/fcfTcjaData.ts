import type { ModuleSectionContent } from '../../types';

export const fcfTcjaData: ModuleSectionContent = {
  id: 'fcf-tcja',
  overview:
    'Tax Law, Free Cash Flow, Financial Ratios & MACRS (Brigham & Houston 15e · Chapters 3, 4 & Appendix 12A) bridges accounting statements to corporate valuation and capital budgeting cash flows. Master 15e’s progressive corporate/individual tax brackets, 70% dividend exclusion, 2-year/20-year NOL carryback/carryforward rules, Excess Cash vs. Notes Payable rules in NOWC & FCF, Chapter 4’s Sales/Inventories turnover & DuPont identity, and MACRS 3-year/5-year depreciation shields.',
  learningGoals: [
    'Compute corporate and personal tax liabilities, marginal rates, and average tax rates using 15e progressive tax brackets (Tables 3.6 & 3.8).',
    'Apply 15e corporate tax rules: 100% debt interest deductibility, 70% dividend-received exclusion (12% effective tax at T = 40%), and 2-year carryback / 20-year carryforward Net Operating Losses.',
    'Calculate Net Operating Working Capital (excluding Notes Payable and explicitly marked Excess Cash), NOPAT, Free Cash Flow (Eq. 3.3), ROIC, EVA, and MVA.',
    'Solve Chapter 4 ratio and DuPont problems (including 15e’s Inventory Turnover = Sales / Inventories) and Appendix 12A MACRS depreciation tax shields & After-Tax Salvage Value.',
  ],
  analogy: {
    title: 'Profit on Paper vs. Spendable Cash in the Register (With IRS Rules Attached)',
    headline: 'A growing firm can report booming accounting Net Income while bleeding cash—and tax rules shape every dollar.',
    paragraphs: [
      'Your uncle’s pizza shop makes $75,000 in accounting profit, yet spends $50,000 renovating the ovens and $10,000 stocking more mozzarella. Only $15,000 of Free Cash Flow actually remains for investors! Conversely, fast-expanding startups intentionally generate NEGATIVE FCF while building factories whose Return on Invested Capital (ROIC) beats WACC.',
      'Under Brigham & Houston 15e’s pre-2018 tax regime, Aunt & Uncle’s corporate taxes climb through progressive brackets up to a 35% federal cap (~40% combined federal + state), debt interest is 100% deductible, 70% of intercorporate dividends are excluded, losses carry back 2 years for an immediate IRS refund, and MACRS accelerates equipment tax deductions without subtracting salvage value.',
    ],
    takeaway:
      'ALWAYS anchor to three 15e rules: (1) Combined Marginal Tax T = 40% (100% interest deductible; 70% dividend exclusion = 12% eff tax), (2) Exclude Notes Payable (and labeled Excess Cash) from NOWC, and (3) Chapter 4 defines Inventory Turnover = Sales / Inventories!',
  },
  keyFormulas: [
    {
      label: 'NOWC & Two Identical Paths to Free Cash Flow (Eq. 3.1 to 3.3)',
      latex: '\\text{NOWC} = \\text{Op CA} - (\\text{AP} + \\text{Accruals}), \\qquad \\text{FCF} = \\text{EBIT}(1 - T) - (\\Delta\\text{NOWC} + \\Delta\\text{NFA}) = [\\text{EBIT}(1-T)+\\text{Dep}] - [\\text{CapEx}+\\Delta\\text{NOWC}]',
      note: 'Because Gross CapEx = ΔNFA + Dep, Depreciation adds and cancels—both formulas give exact same FCF!',
    },
    {
      label: 'ROIC & EVA Spread Twin (Ch 3 · Eq. 3.4 to 3.6)',
      latex: '\\text{EVA} = \\text{NOPAT} - (\\text{Capital})(\\text{WACC}) = (\\text{ROIC} - \\text{WACC}) \\times \\text{Total Capital}, \\qquad \\text{MVA} = (\\text{Shares}\\times P_0) - \\text{Book Equity}',
      note: 'Since NOPAT = ROIC × Total Capital, EVA is literally excess return (ROIC − WACC) × Capital!',
    },
    {
      label: 'DuPont Identity & 15e Inventory Turnover (Ch 4)',
      latex: '\\text{ROE} = \\underbrace{\\frac{\\text{NI}}{\\text{Sales}}}_{\\text{PM}} \\times \\underbrace{\\frac{\\text{Sales}}{\\text{Assets}}}_{\\text{TAT}} \\times \\underbrace{\\frac{\\text{Assets}}{\\text{Equity}}}_{\\text{EM}} = \\text{ROA} \\times \\text{EM}, \\qquad \\text{Inv TO} = \\frac{\\text{Sales}}{\\text{Inventories}}',
      note: 'Notice Sales and Assets cancel algebraically into NI / Equity; ROA × EM = ROE!',
    },
    {
      label: 'MACRS Depreciation & Unified Disposal Cash Flow (App. 12A)',
      latex: '\\text{Basis} = \\text{Cost} + \\text{Install}, \\qquad \\text{AT Salvage} = SV - T(SV - BV_{\\text{rem}}) = SV + T(BV_{\\text{rem}} - SV)',
      note: 'One formula handles BOTH gains (tax paid when SV > BV) and losses (tax refund when SV < BV)!',
    },
  ],
  mentalModelTitle: '15e Bridge Framework Across Ch 3, Ch 4 & App. 12A',
  mentalModelPoints: [
    {
      title: '1. Progressive Corporate Taxes, 70% Exclusion & 2-Yr / 20-Yr NOL (Table 3.8)',
      detail:
        '15e uses progressive federal brackets starting at 15% (to $50k), 25%, 34%, 39% ($100k–$335k bubble), 34%, 35%, 38% ($15M–$18.33M), and 35% above $18.333M (~40% with state taxes). Corporations receive 100% interest deductibility, exclude 70% of dividends received (12% effective tax at T = 40%), and carry operating losses back 2 years / forward 20 years.',
    },
    {
      title: '2. Cash & Notes Payable in NOWC + The CapEx / ΔNFA Cancellation',
      detail:
        'In NOWC = Op CA - (AP + Accruals), NEVER subtract Short-Term Notes Payable (it is investor-supplied debt!). For Cash: Allied & Powell Panther (3-17) treat all cash as operating ("no excess cash"), whereas Arlington (3-14) treats cash as "excess cash" and excludes it. In FCF = OCF - Gross CapEx - ΔNOWC, because Gross CapEx = ΔNFA + Depr, Depreciation cancels cleanly into NOPAT - ΔNFA - ΔNOWC!',
    },
    {
      title: '3. Chapter 4 Ratio Conventions & MACRS Half-Year Basis',
      detail:
        'Check two classic exam pitfalls: (a) 15e Chapter 4 computes Inventory Turnover = Sales / Inventories (confirming Problem 4-22 & Allied 4.9x), NOT COGS / Inventories; and (b) MACRS multiplies [33%, 45%, 15%, 7%] against FULL Cost + Installation without deducting Salvage Value, creating a non-zero Year-3 Book Value = 7% × Basis.',
    },
  ],
  conceptSections: [
    {
      id: 'tcja-c1',
      number: '01',
      title: 'Progressive Tax Brackets, Marginal vs. Average Rates & Debt Shield (Sec. 3-5)',
      subtitle: 'Applying 15e Tables 3.6 & 3.8 accurately on personal and corporate returns.',
      intuition: [
        'Unlike a single flat corporate rate, Brigham & Houston 15e’s corporate tax schedule (Table 3.8) and individual schedule (Table 3.6) are PROGRESSIVE: higher slices of income hit higher marginal brackets (15%, 25%, 34%, 39% corporate bubble, up to 35% federal / 40% combined federal + state).',
        'Always separate MARGINAL tax rate (tax on the NEXT dollar earned—used for WACC and project decisions) from AVERAGE tax rate (Total Tax / Taxable Income). Also remember interest paid is 100% tax-deductible, whereas dividends paid give zero corporate tax break.',
      ],
      formulaLatex: '\\text{Tax} = \\text{Base Tax} + T_{\\text{marg}}(\\text{Income} - \\text{Bracket Floor}), \\qquad T_{\\text{avg}} = \\frac{\\text{Total Tax}}{\\text{Taxable Income}}',
      formulaNote: 'Brigham & Houston 15e Tables 3.6 & 3.8 Progressive Tax Schedule',
      symbolLegend: [
        { symbol: 'T_marg', meaning: 'Tax rate applied to the next incremental dollar (used in WACC & NPV)' },
        { symbol: 'T_avg', meaning: 'Total tax bill divided by total taxable income (strictly <= T_marg below peak)' },
      ],
      deepExplanation: [
        'Under progressive brackets, climbing into a 33% or 39% bracket NEVER causes existing lower dollars of income to be re-taxed at the higher rate; only income above the bracket cutoff is taxed at that marginal percentage.',
        'Because corporate interest expense is 100% deductible against marginal taxable income while dividends are paid after tax, capital budgeting and WACC decisions always use the MARGINAL tax rate (typically 40% federal + state in 15e).',
      ],
      walkthrough: {
        title: 'Married Joint Progressive Tax Calculation (Problem 3-8 · Britton Couple)',
        sourceRef: 'Brigham & Houston 15e · Table 3.6 & Problem 3-8 (App. B Verified)',
        scenario:
          'Susan and Stan Britton file jointly with $375,000 taxable income. Under Table 3.6, income from $233,350 to $416,700 pays a base tax of $52,222.50 plus 33% of any excess over $233,350. Find total tax liability, marginal rate, and average rate.',
        steps: [
          {
            label: 'Step 1: Compute Base Tax Plus 33% on Income Above $233,350',
            detail: 'Excess above threshold = $375,000 - $233,350 = $141,650. Marginal tax = 0.33 × $141,650 = $46,744.50.',
            formulaLatex: '\\text{Tax} = \\$52,222.50 + 0.33(\\$375,000 - \\$233,350) = \\$98,967.00',
          },
          {
            label: 'Step 2: Identify Marginal Rate (33%) vs. Average Tax Rate (26.39%)',
            detail: 'Divide total tax ($98,967) by taxable income ($375,000) → 26.39% (< 33% marginal rate!).',
            formulaLatex: '\\text{Marginal} = 33.0\\%, \\qquad \\text{Average} = \\frac{\\$98,967}{\\$375,000} = 26.39\\%',
          },
        ],
        finalAnswer: 'Federal Tax = $98,967 · Marginal = 33% · Average = 26.39%',
      },
      commonMistake: {
        trap: 'Multiplying the ENTIRE taxable income by the top marginal bracket rate (e.g., 33% × $375,000 = $123,750)',
        whyWrong: 'Lower slices of income were ALREADY taxed at 10%, 15%, 25%, and 28%! Only dollars ABOVE $233,350 face 33%.',
        howToAvoid: 'Always use the bracket formula: Base Tax + Marginal Rate × (Income - Bracket Floor).',
      },
      practice: {
        mcq: {
          id: 'tcja_c1_mcq',
          question:
            'Under 15e Chapter 3 tax rules, why does corporate debt carry a major tax advantage over preferred or common stock financing at T = 40%?',
          options: [
            'Corporate interest expense is 100% tax-deductible before taxes are computed, whereas dividends paid are distributed out of after-tax earnings with zero corporate deduction',
            'Preferred dividends are 100% tax-deductible while bond interest is taxed twice',
            'Only firms earning under $50,000 can deduct interest expense',
            'Corporate tax rates are flat 15% with zero interest deductibility',
          ],
          correctIndex: 0,
          explanation:
            '15e Sec. 3-5 stresses that interest deductibility lowers effective debt cost to r_d(1 - T), whereas common and preferred dividends receive no deduction at the corporate level.',
        },
        numerical: {
          id: 'tcja_c1_num',
          title: 'Table 3.8 Progressive Corporate Brackets & Problem 3-8 Personal Bracket Check',
          sourceRef: '15e Ch 3 Tables 3.6 & 3.8',
          difficulty: 'Core',
          marks: 7,
          prompt:
            'Part A (Corporate Table 3.8): A corporation earns $200,000 taxable income, falling in the $100,000–$335,000 bracket ($22,250 base tax + 39% on income above $100,000). Find (a1) total federal corporate tax ($) and (a2) average corporate tax rate (%).\nPart B (3-8 Married Joint): Verify the Brittons’ $375,000 return ($52,222.50 base + 33% over $233,350): enter (b1) federal tax ($) and (b2) average tax rate (%).',
          parts: [
            { id: 'corp_tax', label: 'A1. Corporate federal tax on $200,000 ($)', unit: '$', expected: 61250, tolerance: 10, decimals: 0 },
            { id: 'corp_avg', label: 'A2. Corporate average tax rate (%)', unit: '%', expected: 30.63, tolerance: 0.05, decimals: 2 },
            { id: 'brit_tax', label: 'B1. Brittons’ federal tax liability ($)', unit: '$', expected: 98967, tolerance: 10, decimals: 0 },
            { id: 'brit_avg', label: 'B2. Brittons’ average tax rate (%)', unit: '%', expected: 26.39, tolerance: 0.05, decimals: 2 },
          ],
          hints: [
            'Corporate: $22,250 + 0.39($200,000 - $100,000) = $61,250.',
            'Average tax rate = Total Tax / Taxable Income.',
          ],
          solutionSteps: [
            {
              label: 'Part A: Progressive Corporate $100k–$335k Bubble Bracket',
              detail: 'Tax = $22,250 + 0.39($100,000) = $61,250. Average rate = $61,250 / $200,000 = 30.625% (~30.63%), lower than its 39% marginal bracket!',
              formulaLatex: '\\text{Tax} = \\$61,250, \\qquad \\text{Avg Rate} = 30.63\\%',
            },
            {
              label: 'Part B: Britton Joint Tax Return',
              detail: '$52,222.50 + 0.33(141,650) = $98,967 → avg = 98,967 / 375,000 = 26.39%.',
              formulaLatex: '\\text{Tax} = \\$98,967, \\qquad \\text{Avg Rate} = 26.39\\%',
            },
          ],
        },
      },
    },
    {
      id: 'tcja-c2',
      number: '02',
      title: '70% Dividend Exclusion & 2-Yr Carryback / 20-Yr Carryforward NOL (Sec. 3-5)',
      subtitle: 'Preventing triple taxation on corporate stock holdings and recovering tax refunds.',
      intuition: [
        'When Corporation A owns <20% of Corporation B’s common or preferred stock, 15e Sec. 3-5 specifies that **70% of dividends received is EXCLUDED from taxable income**—only the remaining 30% is taxed! At a 40% combined corporate tax rate, dividends received face an effective tax rate of only (0.30)(40%) = **12%**, letting firms keep 88 cents on the dollar vs. 60 cents on bond interest!',
        'For Net Operating Losses (NOLs), 15e teaches the classic **2-Year Carryback, 20-Year Carryforward** rule: apply a current loss backward up to 2 years first to generate an immediate IRS cash refund of taxes paid in those profitable years, then carry any leftover loss forward up to 20 years (offsetting 100% of future taxable income).',
      ],
      formulaLatex: '\\text{AT Div}_{\\text{corp}} = \\text{Div}(1 - 0.30T), \\qquad \\text{NOL Rule} = \\text{2-Yr Carryback / 20-Yr Carryforward}',
      formulaNote: 'Brigham & Houston 15e Section 3-5 Corporate Dividend Exclusion & NOL Treatment',
      symbolLegend: [
        { symbol: '0.30T', meaning: 'Effective corporate tax on dividends received after 70% exclusion (12% when T = 40%)' },
        { symbol: 'NOL', meaning: 'Net Operating Loss carried back 2 prior years for IRS refund, then 20 years forward' },
      ],
      deepExplanation: [
        'The 70% exclusion mitigates triple taxation when one corporation owns minority preferred or common shares in another corporation—explaining why corporate buyers eagerly bid up preferred stocks until their pre-tax yield sits below corporate bond yields.',
        'Because losses can carry back 2 years first against past taxable profits, profitable companies hit by a temporary downturn receive immediate cash infusions to stabilize liquidity before any balance rolls forward up to 20 years.',
      ],
      walkthrough: {
        title: '15e Text Example: $10,000 Corporate Interest vs. Dividend Income at 40% Tax',
        sourceRef: 'Brigham & Houston 15e · Chapter 3 Sec. 3-5',
        scenario:
          'Allied (T = 40%) has $10,000 to report as either bond interest or preferred dividends from an <20% stake. Compare after-tax cash kept under each source.',
        steps: [
          {
            label: 'Step 1: Bond Interest Income (0% Exclusion → 40% Tax)',
            detail: 'All $10,000 of interest is fully taxable at 40%.',
            formulaLatex: '\\text{AT Interest} = \\$10,000(1 - 0.40) = \\$6,000',
          },
          {
            label: 'Step 2: Corporate Dividend Income (70% Excluded → 12% Effective Tax)',
            detail: 'Taxable portion = 30% × $10,000 = $3,000 → Tax = 0.40 × $3,000 = $1,200 (12% effective tax!).',
            formulaLatex: '\\text{AT Dividend} = \\$10,000(1 - 0.30 \\times 0.40) = \\$10,000(1 - 0.12) = \\$8,800',
          },
        ],
        finalAnswer: 'Interest keeps $6,000 · Preferred/Common Dividend keeps $8,800 (12% effective tax)',
      },
      commonMistake: {
        trap: 'Confusing the 70% dividend-received EXCLUSION with a 70% tax credit, or using 50% instead of 70%',
        whyWrong: 'In 15e, 70% is EXCLUDED so 30% is TAXABLE: T_eff = 0.30 × 40% = 12% (keeping 88%). Meanwhile interest receives 0% exclusion (40% tax).',
        howToAvoid: 'Write: Excluded = 70% → Taxable = 30% → Effective Tax = 0.30 × T!',
      },
      practice: {
        mcq: {
          id: 'tcja_c2_mcq',
          question:
            'Why does U.S. tax law in 15e Chapter 3 grant corporations a 70% exclusion on dividends received from another corporation (for <20% ownership) (15e Q 3-11)?',
          options: [
            'To prevent TRIPLE taxation of the same corporate earnings before individuals finally receive dividends and pay personal taxes',
            'Because corporations receive a 70% tax shield on dividends they PAY OUT to shareholders',
            'Because corporate bond interest already receives a 70% exclusion',
            'To forbid carrying back operating losses',
          ],
          correctIndex: 0,
          explanation:
            'Without the 70% intercorporate dividend exclusion, earnings would be taxed at Corp 1, taxed again at Corp 2, and taxed a third time at the personal level!',
        },
        numerical: {
          id: 'tcja_c2_num',
          title: 'Dividend Exclusion (T = 40%) & 2-Year NOL Carryback Cash Refund',
          sourceRef: '15e Ch 3 Sec. 3-5',
          difficulty: 'Exam Level',
          marks: 7,
          prompt:
            'Part A: A corporation in the 40% combined tax bracket receives $25,000 in corporate bond interest and $25,000 in dividends from a 5%-owned firm. Compute total combined after-tax income kept ($).\nPart B: A firm earned $2.0M in Year -2 and $3.0M in Year -1 (paying 40% tax in both years), then suffers a -$7.0M operating loss (NOL) today. Under 15e’s 2-yr carryback / 20-yr carryforward rule, find (b1) immediate cash tax refund from carrying back 2 years ($M) and (b2) unused NOL carried forward ($M).',
          parts: [
            { id: 'at_inc', label: 'A. Combined after-tax interest + dividend ($)', unit: '$', expected: 37000, tolerance: 25, decimals: 0 },
            { id: 'nol_refund', label: 'B1. Immediate 2-yr carryback refund ($M)', unit: '$', expected: 2.0, tolerance: 0.05, decimals: 2 },
            { id: 'nol_fwd', label: 'B2. Remaining NOL carried forward ($M)', unit: '$', expected: 2.0, tolerance: 0.05, decimals: 2 },
          ],
          hints: [
            'Part A: Interest keeps $25,000(0.60) = $15,000; Dividends keep $25,000(1 - 0.12) = $22,000.',
            'Part B: 2 prior years had $2M + $3M = $5M taxable income → offset all $5M at 40% tax = $2.0M refund, leaving $7M - $5M = $2.0M carryforward!',
          ],
          solutionSteps: [
            {
              label: 'Part A: 40% Bond Tax vs. 12% Dividend Tax',
              detail: 'Interest AT = $25k(0.60) = $15,000. Dividend AT = $25k(1 - 0.30×0.40) = $25k(0.88) = $22,000.',
              formulaLatex: '\\$15,000 + \\$22,000 = \\$37,000',
            },
            {
              label: 'Part B: 2-Year Carryback Refund & Carryforward Balance',
              detail: 'Offset $2M (Yr -2) + $3M (Yr -1) = $5M of loss → cash refund = 0.40 × $5M = $2.0M. Unused loss = $7M - $5M = $2.0M (valid up to 20 years forward!).',
              formulaLatex: '\\text{Refund} = \\$2.0\\text{M}, \\qquad \\text{Carryforward} = \\$2.0\\text{M}',
            },
          ],
        },
      },
    },
    {
      id: 'tcja-c3',
      number: '03',
      title: 'NOWC, GAAP NWC & Operating vs. Excess Cash Rule (Ch 3 Eq. 3.1)',
      subtitle: 'Separating free spontaneous credit (AP & Accruals) from Notes Payable and excess cash.',
      intuition: [
        'Net Operating Working Capital (NOWC = Operating Current Assets - Operating Current Liabilities) differs from accounting Net Working Capital (NWC = CA - CL) in TWO places that decide exam points: (1) Notes Payable (interest-bearing bank loans) is EXCLUDED from Operating Current Liabilities—only Accounts Payable and Accruals count! (2) Check the Cash line wording!',
        'When the problem states "all cash is needed for operations" or "no excess cash" (Allied Food Products, Ch 3 ST-2 Rattner, 3-17 Powell Panther), INCLUDE Cash in NOWC. When it states "all cash is excess cash not needed for operations" (3-14 Arlington), EXCLUDE Cash from NOWC!',
      ],
      formulaLatex: '\\text{NOWC} = \\text{Operating CA} - (\\text{Accounts Payable} + \\text{Accruals})',
      formulaNote: 'Brigham & Houston 15e Equation 3.1 (Exclude short-term Notes Payable & Excess Cash)',
      symbolLegend: [
        { symbol: 'Operating CA', meaning: 'AR + Inventories (+ Operating Cash unless marked excess)' },
        { symbol: 'AP + Accruals', meaning: 'Spontaneous non-interest-bearing operating liabilities' },
      ],
      deepExplanation: [
        'Short-term Notes Payable represents investor-supplied debt financing rather than free supplier credit, so subtracting it inside NOWC would contaminate operating cash flow with financing flows.',
        'Always read the problem’s cash assumption carefully: in Allied and Powell Panther (3-17) cash belongs inside operating working capital; in Arlington (3-14) all cash is explicitly surplus nonoperating cash and stays out of NOWC.',
      ],
      walkthrough: {
        title: 'NOWC vs. GAAP NWC (Ch 3 ST-2 · Rattner Robotics)',
        sourceRef: 'Brigham & Houston 15e · Ch 3 ST-2 (App. A Verified)',
        scenario:
          'Rattner Robotics reports $14M operating current assets (no excess cash), $3M accounts payable, $1M accruals, and $2M notes payable. Compute NOWC vs. GAAP NWC.',
        steps: [
          {
            label: 'Step 1: Compute NOWC (Exclude $2M Notes Payable)',
            detail: 'Subtract ONLY spontaneous Accounts Payable ($3M) and Accruals ($1M).',
            formulaLatex: '\\text{NOWC} = \\$14\\text{M} - (\\$3\\text{M} + \\$1\\text{M}) = \\$10\\text{M}',
          },
          {
            label: 'Step 2: Compare With GAAP Net Working Capital (Includes Notes Payable)',
            detail: 'NWC = Total Current Assets - Total Current Liabilities (including $2M Notes Payable).',
            formulaLatex: '\\text{NWC} = \\$14\\text{M} - (\\$3\\text{M} + \\$1\\text{M} + \\$2\\text{M}) = \\$8\\text{M}',
          },
        ],
        finalAnswer: 'NOWC = $10.0M (exclude Notes!) vs. GAAP NWC = $8.0M',
      },
      commonMistake: {
        trap: 'Including Short-Term Notes Payable inside NOWC, or forgetting to check if Cash is labeled Excess Cash',
        whyWrong: 'Notes Payable is financed debt (compensated via WACC, not spontaneous vendor credit). Including excess cash inflates operating working capital artificially.',
        howToAvoid: 'Circle Cash (read "excess" vs "operating") and cross out Notes Payable before writing NOWC = Op CA - (AP + Accr)!',
      },
      practice: {
        mcq: {
          id: 'tcja_c3_mcq',
          question:
            'In 15e Problem 3-14 (Arlington Corp.), you are told "all cash is excess cash not needed for operating purposes," whereas in 3-17 (Powell Panther), "the firm has no excess cash." How do you treat Cash and Notes Payable in NOWC for BOTH problems?',
          options: [
            'Always exclude Notes Payable in both; exclude Cash in Arlington (excess) and include Cash in Powell Panther (operating)',
            'Include Notes Payable and Cash in both firms identically',
            'Always include excess cash in NOWC and exclude operating cash',
            'Subtract Long-Term Debt from NOWC',
          ],
          correctIndex: 0,
          explanation:
            'Notes Payable is financing capital, NEVER an operating current liability. Cash enters NOWC ONLY when operating (needed for daily transactions), never when marked excess.',
        },
        numerical: {
          id: 'tcja_c3_num',
          title: 'Problem 3-14(a) · Arlington NOWC With Excess Cash Excluded',
          sourceRef: '15e Problem 3-14(a) (App. B Verified)',
          difficulty: 'Exam Level',
          marks: 7,
          prompt:
            'Arlington Corp. assumes ALL cash is excess cash:\n• 2017: Cash = $14,000, AR = $30,000, Inv = $27,000; AP = $9,000, Accr = $6,000, Notes = $5,050.\n• 2018: Cash = $15,000, AR = $35,000, Inv = $33,320; AP = $10,100, Accr = $8,000, Notes = $7,000.\nCompute (a) 2017 NOWC ($), (b) 2018 NOWC ($), and (c) change in NOWC ΔNOWC ($).',
          parts: [
            { id: 'nowc17', label: 'a. Arlington 2017 NOWC ($)', unit: '$', expected: 42000, tolerance: 10, decimals: 0 },
            { id: 'nowc18', label: 'b. Arlington 2018 NOWC ($)', unit: '$', expected: 50220, tolerance: 10, decimals: 0 },
            { id: 'dnowc', label: 'c. Change in NOWC (ΔNOWC) ($)', unit: '$', expected: 8220, tolerance: 10, decimals: 0 },
          ],
          hints: [
            'Exclude Cash ($14k / $15k) AND exclude Notes Payable ($5,050 / $7,000)!',
            'NOWC_2017 = (30,000 + 27,000) - (9,000 + 6,000) = 57,000 - 15,000 = $42,000.',
          ],
          solutionSteps: [
            {
              label: 'a & b. Exclude Both Excess Cash and Notes Payable',
              detail: '2017: (30,000 + 27,000) - (9,000 + 6,000) = $42,000. 2018: (35,000 + 33,320) - (10,100 + 8,000) = 68,320 - 18,100 = $50,220.',
              formulaLatex: '\\text{NOWC}_{2017} = \\$42,000, \\qquad \\text{NOWC}_{2018} = \\$50,220',
            },
            {
              label: 'c. Change in NOWC',
              detail: '$50,220 - $42,000 = +$8,220 increase in working capital tied up in operations.',
              formulaLatex: '\\Delta\\text{NOWC} = \\$50,220 - \\$42,000 = \\$8,220',
            },
          ],
        },
      },
    },
    {
      id: 'tcja-c4',
      number: '04',
      title: 'NOPAT, Free Cash Flow (Eq. 3.3), ROIC, EVA & MVA (Sec. 3-4)',
      subtitle: 'Measuring true cash generation and economic value created above WACC.',
      intuition: [
        'Free Cash Flow (FCF) measures after-tax operating cash remaining AFTER funding necessary net fixed assets and NOWC: FCF = EBIT(1 - T) - ΔTotal Net Operating Capital = EBIT(1 - T) - ΔNOWC - ΔNet Fixed Assets. Notice Depreciation cancels out when using ΔNFA because Gross CapEx = ΔNFA + Depr!',
        'Economic Value Added (EVA) checks single-year economic profit after charging WACC on Total Invested Capital: EVA = EBIT(1 - T) - Capital × WACC. Market Value Added (MVA) measures cumulative stock market wealth above contributed book equity: MVA = (Shares × P_0) - Book Equity.',
      ],
      formulaLatex: '\\text{FCF} = \\text{EBIT}(1 - T) - (\\Delta\\text{NOWC} + \\Delta\\text{NFA}), \\qquad \\text{EVA} = \\text{EBIT}(1 - T) - (\\text{Capital})(\\text{WACC})',
      formulaNote: 'Brigham & Houston 15e Equations 3.2–3.6 (NOPAT, FCF, ROIC, EVA & MVA)',
      symbolLegend: [
        { symbol: 'NOPAT', meaning: 'Net Operating Profit After Taxes = EBIT(1 - T)' },
        { symbol: 'ΔNFA + ΔNOWC', meaning: 'Net new investment in fixed and working operating capital' },
      ],
      deepExplanation: [
        'While Net Income mixes in interest deductions and noncash depreciation, FCF isolates the exact pre-financing operating cash flow available to repay debt, pay dividends, buy back stock, or acquire marketable securities.',
        'Notice why EVA aligns management incentives with stockholders: positive accounting net income can still destroy economic value if NOPAT fails to exceed the dollar capital charge Capital × WACC.',
      ],
      walkthrough: {
        title: 'Operating Cash Flow, FCF, EVA & MVA (Ch 3 ST-2 · Rattner Robotics)',
        sourceRef: 'Brigham & Houston 15e · Ch 3 ST-2 (App. A Verified)',
        scenario:
          'Rattner had EBIT = $5M, Depr = $1M, Interest = $1M, T = 40%, constant NOWC = $10M, Net Fixed Assets rising from $12M to $15M, Ending Equity = $17.4M (500k shares @ $52), Total Invested Capital = $25M, and WACC = 9%. Find FCF, MVA, and EVA.',
        steps: [
          {
            label: 'Step 1: Net Income vs. Free Cash Flow (Eq. 3.3)',
            detail: 'NI = ($5M - $1M)(0.6) = $2.40M. NOPAT = $5M(0.6) = $3.0M. Since ΔNFA = $15M - $12M = $3M and ΔNOWC = 0, FCF = $3.0M - $3.0M = $0 (all NOPAT reinvested in new plant!).',
            formulaLatex: '\\text{FCF} = \\$5\\text{M}(0.60) - (\\$15\\text{M} - \\$12\\text{M}) - 0 = \\$0',
          },
          {
            label: 'Step 2: EVA & MVA',
            detail: 'EVA = $3.0M - $25M(9%) = $3.00M - $2.25M = $0.75M. MVA = (500k × $52) - $17.4M = $26.0M - $17.4M = $8.60M.',
            formulaLatex: '\\text{EVA} = \\$0.75\\text{M}, \\qquad \\text{MVA} = \\$8.60\\text{M}',
          },
        ],
        finalAnswer: 'NI = $2.40M · FCF = $0 · EVA = $0.75M · MVA = $8.60M',
      },
      commonMistake: {
        trap: 'Adding Depreciation to EBIT(1 - T) AND subtracting ONLY ΔNFA instead of Gross CapEx (ΔNFA + Depr)',
        whyWrong: 'Gross CapEx ALREADY equals ΔNet Fixed Assets + Depreciation! Adding Depr once without subtracting it inside CapEx double-counts noncash depreciation in FCF.',
        howToAvoid: 'Use either FCF = [EBIT(1-T) + Depr] - [ΔNFA + Depr + ΔNOWC] OR the streamlined FCF = EBIT(1-T) - ΔNFA - ΔNOWC!',
      },
      practice: {
        mcq: {
          id: 'tcja_c4_mcq',
          question:
            'Could a healthy, rapidly growing company report NEGATIVE Free Cash Flow yet trade at a high, rising stock price (15e Q 3-8)?',
          options: [
            'Yes—negative FCF caused by aggressive CapEx and working capital investments earning ROIC > WACC creates massive future FCFs and high stock value',
            'No—negative FCF always implies imminent bankruptcy',
            'Yes, but only if EBIT(1 - T) is negative every year forever',
            'No—Net Income must equal FCF for any profitable company',
          ],
          correctIndex: 0,
          explanation:
            'Amazon and fast-growing firms regularly show negative early FCF while pouring cash into high-ROIC projects; investors price the high future cash flows!',
        },
        numerical: {
          id: 'tcja_c4_num',
          title: 'Problems 3-7 & 3-14(b/d/e) · Barton EVA & Arlington FCF, EVA & MVA',
          sourceRef: '15e Problems 3-7 & 3-14(b, d, e) (App. B Verified)',
          difficulty: 'Exam Level',
          marks: 9,
          prompt:
            'Part A (3-7 Barton): EBIT = $3,500,000, T = 36%, Total Invested Capital = $20,000,000, WACC = 8%. Compute Barton’s EVA ($).\nPart B (3-14 Arlington): Continuing Arlington (ΔNOWC = $8,220): EBIT = $44,000, T = 40%, Net Plant & Equip rose from $46,000 to $48,000, Notes Payable = $7,000, Long-Term Bonds = $20,000, Book Common Equity = $86,220 (4,000 shares @ $25.00), WACC = 10%. Find (b1) 2018 FCF ($), (b2) 2018 EVA ($), and (b3) Year-end MVA ($).',
          parts: [
            { id: 'barton_eva', label: 'A. Barton Industries EVA ($)', unit: '$', expected: 640000, tolerance: 50, decimals: 0 },
            { id: 'arl_fcf', label: 'B1. Arlington 2018 FCF ($)', unit: '$', expected: 16180, tolerance: 10, decimals: 0 },
            { id: 'arl_eva', label: 'B2. Arlington 2018 EVA ($)', unit: '$', expected: 15078, tolerance: 10, decimals: 0 },
            { id: 'arl_mva', label: 'B3. Arlington 2018 MVA ($)', unit: '$', expected: 13780, tolerance: 10, decimals: 0 },
          ],
          hints: [
            'Barton: 3.5M(1 - 0.36) - 20M(0.08) = 2,240,000 - 1,600,000.',
            'Arlington Total Invested Capital = Notes ($7k) + Bonds ($20k) + Equity ($86,220) = $113,220 → EVA = 44,000(0.60) - 113,220(0.10) = $15,078 (App B exact!).',
          ],
          solutionSteps: [
            {
              label: 'Part A (3-7): Barton Industries EVA',
              detail: 'NOPAT = $3.5M(0.64) = $2,240,000; Capital charge = $20M(0.08) = $1,600,000.',
              formulaLatex: '\\text{EVA}_{\\text{Barton}} = \\$2,240,000 - \\$1,600,000 = \\$640,000',
            },
            {
              label: 'Part B (3-14): Arlington FCF, EVA & MVA',
              detail: 'FCF = 44,000(0.6) - 8,220 - 2,000 = 26,400 - 10,220 = $16,180. Invested Capital = 7,000+20,000+86,220 = $113,220 → EVA = 26,400 - 11,322 = $15,078. MVA = 4,000($25) - $86,220 = $13,780.',
              formulaLatex: '\\text{FCF} = \\$16,180, \\quad \\text{EVA} = \\$15,078, \\quad \\text{MVA} = \\$13,780',
            },
          ],
        },
      },
    },
    {
      id: 'tcja-c5',
      number: '05',
      title: '15e Financial Ratios (Sales/Inv), DuPont & MACRS Depreciation (Ch 4 & App. 12A)',
      subtitle: 'Chapter 4 turnover conventions, DuPont ROE decomposition, and MACRS vs. Straight-Line.',
      intuition: [
        'Pay special attention to 15e Chapter 4’s textbook formula for **Inventory Turnover = Sales / Inventories** (e.g., Allied: $3,000 / $615 = 4.9x, and Problem 4-22: Inv = Sales / 5.0 = $90,000)—it uses **Sales**, NOT Cost of Goods Sold! Also master **DuPont ROE = (NI / Sales) × (Sales / TA) × (TA / Equity)** and **EV / EBITDA = (Equity MV + Total Debt - Cash) / EBITDA**.',
        'In **Appendix 12A**, MACRS accelerates tax deductions (3-yr: 33%, 45%, 15%, 7%; 5-yr: 20%, 32%, 19%, 12%, 11%, 6%) over FULL Cost + Installation **without subtracting salvage value**. Faster Year 1–2 depreciation boosts PV of Depreciation Tax Shields over Straight-Line (Problem 12-6). When sold early at Year N, Remaining Book Value stays positive, so After-Tax Salvage = SV - T(SV - Remaining BV)!',
      ],
      formulaLatex: '\\text{Inv TO}_{15e} = \\frac{\\text{Sales}}{\\text{Inventories}}, \\qquad \\text{AT Salv} = SV - T(SV - BV_{\\text{rem}})',
      formulaNote: 'Brigham & Houston 15e Chapter 4 Ratios, DuPont Eq. 4.1 & Appendix 12A MACRS',
      symbolLegend: [
        { symbol: 'Inv TO', meaning: 'Sales divided by Inventories (15e Chapter 4 textbook ratio)' },
        { symbol: 'BV_rem', meaning: 'Undepreciated MACRS basis remaining at disposal (e.g., 7% after Yr 3 of 3-yr MACRS)' },
      ],
      deepExplanation: [
        'Breaking ROE into Profit Margin × Total Assets Turnover × Equity Multiplier reveals whether strong shareholder returns stem from operational profitability, efficient asset velocity, or financial leverage.',
        'Under MACRS, half-year convention spreads a 3-year asset across 4 tax years [33%, 45%, 15%, 7%]. If a project ends at Year 3, the final 7% remains on the tax books—reducing taxable gain (or creating a tax-loss credit) on terminal salvage value.',
      ],
      walkthrough: {
        title: 'DuPont & Enterprise Value Multiples (Problems 4-3 & 4-4 · Henderson & Edelman)',
        sourceRef: 'Brigham & Houston 15e · Problems 4-3 & 4-4 (App. B Verified)',
        scenario:
          'Henderson Hardware (4-3) has 6% Profit Margin, 11% ROA, and 23% ROE—find TAT & Equity Multiplier. Edelman Engines (4-4) has $100M cash, $1B Notes Payable, $10.2B LT Debt, $5.1B Book Equity, 300M shares @ $20, and EBITDA = $1.368B—find M/B & EV/EBITDA.',
        steps: [
          {
            label: 'Step 1: Henderson DuPont Ratios (4-3)',
            detail: 'ROA = PM × TAT → TAT = 11% / 6% = 1.83x. ROE = ROA × EM → EM = 23% / 11% = 2.09x.',
            formulaLatex: '\\text{TAT} = \\frac{11\\%}{6\\%} = 1.83\\times, \\qquad \\text{EM} = \\frac{23\\%}{11\\%} = 2.09\\times',
          },
          {
            label: 'Step 2: Edelman Market/Book & EV/EBITDA (4-4)',
            detail: 'Market Cap = 300M × $20 = $6.0B → M/B = $6.0B / $5.1B = 1.18. EV = $6.0B + ($1.0B + $10.2B) - $0.1B = $17.1B → EV/EBITDA = $17.1B / $1.368B = 12.5x.',
            formulaLatex: '\\text{M/B} = 1.18, \\qquad \\text{EV/EBITDA} = \\frac{\\$17.10\\text{B}}{\\$1.368\\text{B}} = 12.50\\times',
          },
        ],
        finalAnswer: 'Henderson: TAT = 1.83x, EM = 2.09x · Edelman: M/B = 1.18, EV/EBITDA = 12.50x',
      },
      commonMistake: {
        trap: 'Using COGS/Inventories instead of Sales/Inventories in Ch 4 problems, or subtracting Salvage Value from MACRS depreciable basis',
        whyWrong: 'In Problem 4-22, dividing COGS by 5x yields the wrong Inventory and Cash lines; under MACRS, 3-yr percentages already sum to 100% of Cost + Installation!',
        howToAvoid: 'Write Inv TO = Sales / Inv (15e Ch 4) and MACRS Basis = Cost + Installation (NEVER minus Salvage)!',
      },
      practice: {
        mcq: {
          id: 'tcja_c5_mcq',
          question:
            'In 15e Chapter 4 & Appendix 12A, which statement about Inventory Turnover and MACRS Depreciable Basis is 100% accurate?',
          options: [
            '15e defines Inventory Turnover = Sales / Inventories (not COGS), and MACRS sets Depreciable Basis = Cost + Installation without subtracting Salvage Value',
            '15e uses COGS / Inventories, and MACRS subtracts expected Salvage Value before multiplying by [33%, 45%, 15%, 7%]',
            'MACRS applies equal 25% straight-line depreciation every year across Years 1–4',
            'DuPont ROE adds Debt/Equity to ROA rather than multiplying by Equity Multiplier',
          ],
          correctIndex: 0,
          explanation:
            '15e Chapter 4 explicitly uses Sales / Inventories (confirming Allied 4.9x & Problem 4-22) and App. 12A uses full Cost + Installation under MACRS tables.',
        },
        numerical: {
          id: 'tcja_c5_num',
          title: 'Problems 4-8, 4-14 & 12-6 · DuPont ROE & MACRS PV Advantage',
          sourceRef: '15e Problems 4-8, 4-14 & 12-6 (App. B Verified)',
          difficulty: 'Challenge',
          marks: 10,
          prompt:
            'Part A (4-8 Precious Metal): Sales = $17M, ROE = 17%, TAT = 3.2x, Common Equity = 50% of Total Assets. Find Net Income ($).\nPart B (4-14 Pacific Packaging): Sales = $17M, TAT = 2.1x, Debt/Capital = 40% (Assets = Total Capital, no preferred), Interest = $561k, EBIT = $1,258k, T = 35%. Find ROE (%).\nPart C (12-6 MACRS vs SL): $800,000 equipment using 3-yr MACRS [33%, 45%, 15%, 7%] vs. 4-yr Straight-Line ($200k/yr) at T = 35% and WACC = 8%. Compute the PV tax-shield advantage of MACRS ($).',
          parts: [
            { id: 'pm_ni', label: 'A. Precious Metal Net Income ($)', unit: '$', expected: 451562.5, tolerance: 50, decimals: 2 },
            { id: 'pac_roe', label: 'B. Pacific Packaging ROE (%)', unit: '%', expected: 9.33, tolerance: 0.05, decimals: 2 },
            { id: 'macrs_adv', label: 'C. PV tax-shield advantage of MACRS ($)', unit: '$', expected: 9478.91, tolerance: 25, decimals: 2 },
          ],
          hints: [
            '4-8: Assets = $17M / 3.2 = $5.3125M → Equity = 0.50 × Assets = $2.65625M → NI = 0.17 × Equity.',
            '12-6: Yearly MACRS depr = [$264k, $360k, $120k, $56k] vs SL $200k → ΔDepr = [+64k, +160k, -80k, -144k] × 0.35 → discount at 8%!',
          ],
          solutionSteps: [
            {
              label: 'Parts A & B (4-8 & 4-14): Balance-Sheet & DuPont Back-Solve',
              detail: '4-8: TA = $5,312,500, Eq = $2,656,250 → NI = 0.17 × $2,656,250 = $451,562.50. 4-14: Assets = Capital = 17M/2.1 = $8,095,238 → Eq = 0.60 × Capital = $4,857,143; NI = (1,258k - 561k)(0.65) = $453,050 → ROE = 9.33%.',
              formulaLatex: '\\text{NI}_{4\\text{-}8} = \\$451,562.50, \\qquad \\text{ROE}_{4\\text{-}14} = 9.33\\%',
            },
            {
              label: 'Part C (12-6): Accelerated MACRS Tax-Shield Advantage at 8%',
              detail: 'ΔTaxShield = [+$22,400, +$56,000, -$28,000, -$50,400]. Discount at 8%: 20,740.74 + 48,010.97 - 22,227.30 - 37,045.50 = $9,478.91.',
              formulaLatex: '\\text{NPV}(\\Delta\\text{Shield}) = \\$9,478.91',
            },
          ],
        },
      },
    },
  ],
  comparisonTable: {
    title: 'Brigham & Houston 15e Tax, FCF & Ratio Rules Summary',
    headers: ['Concept', '15e Standard Rule', 'Classic Exam Trap'],
    rows: [
      {
        feature: 'Corporate Tax Rate',
        columns: ['Progressive Table 3.8; ~40% Fed+State', 'Interest 100% deductible; Div paid NOT'],
      },
      {
        feature: 'Div Received & NOLs',
        columns: ['70% Div Excl (12% eff @ 40%); 2-yr back / 20-yr fwd', 'Confusing 70% exclusion with 50% or 100%'],
      },
      {
        feature: 'NOWC & Excess Cash',
        columns: ['Op CA - (AP + Accruals); check "excess cash"', 'Subtracting Notes Payable inside NOWC!'],
      },
      {
        feature: 'Ch 4 Inventory Turnover',
        columns: ['Sales / Inventories (4.9x Allied, 5x Prob 4-22)', 'Using COGS / Inventories instead of Sales'],
      },
      {
        feature: 'App. 12A MACRS Basis',
        columns: ['Cost + Installation × [33%, 45%, 15%, 7%]', 'Subtracting Salvage Value from MACRS basis!'],
      },
    ],
  },
  traps: [
    {
      id: 'tcja-trap-nowc',
      title: 'Trap #1: Subtracting Notes Payable in NOWC (or Mixing Up Excess Cash)',
      summary:
        'Using Total Current Liabilities (which includes short-term bank Notes Payable) instead of ONLY Accounts Payable + Accruals.',
      whyItFails:
        'Notes Payable is financing capital charged via WACC; including it understates NOWC and overstates FCF in growth years.',
      fixSummary:
        'NOWC = Operating CA - (Accounts Payable + Accruals). Check carefully whether Cash is operating (Powell Panther) or excess (Arlington).',
    },
    {
      id: 'tcja-trap-nol-100',
      title: 'Trap #2: Misapplying the 70% Dividend Exclusion or Subtracting Salvage From MACRS Basis',
      summary:
        'Using 40% tax on dividend income received, OR deducting expected salvage value before computing 3-year MACRS depreciation.',
      whyItFails:
        'Corporations exclude 70% of dividends (<20% stake → only 12% eff tax at T = 40%), and MACRS ALWAYS depreciates 100% of Cost + Installation (creating remaining BV at termination).',
      fixSummary:
        'AT Div = Div × (1 - 0.30T); MACRS Basis = Cost + Install; AT Salvage = SV - T(SV - Remaining BV).',
    },
  ],
  examples: [
    {
      id: 'tcja-ex-1',
      title: 'Complete Financial Statements, NOWC, FCF, EVA & MVA (Ch 3 ST-2 · Rattner Robotics)',
      sourceRef: 'Brigham & Houston 15e · Chapter 3 ST-2 (App. A Verified)',
      description:
        'Rattner Robotics earned EBIT = $5M (Depr = $1M, Interest = $1M, T = 40%), holds $14M operating CA (0 excess cash), $3M AP, $1M accruals, $2M notes, and $15M Net Fixed Assets (up from $12M; NOWC flat). Equity started at $5M common (500k shares) + $11.2M RE, and Rattner paid $1.2M dividends. Stock sells at $52/share and WACC = 9%. Find NI, NOWC, NWC, FCF, Ending Equity, MVA, and EVA.',
      givenData: ['EBIT=$5M, Depr=$1M, Int=$1M, T=40%', 'NOWC constant, ΔNFA = +$3M', '500k sh @ $52, WACC = 9%'],
      steps: [
        {
          label: 'Step 1: Net Income, NOWC vs NWC & Free Cash Flow',
          detail: 'NI = ($5M - $1M)(0.6) = $2.40M. NOWC = 14 - (3 + 1) = $10M; NWC = 14 - 6 = $8M. FCF = 5(0.6) - 3 - 0 = $0.',
          formulaLatex: '\\text{NI} = \\$2.40\\text{M}, \\quad \\text{NOWC} = \\$10\\text{M}, \\quad \\text{FCF} = \\$0',
        },
        {
          label: 'Step 2: Statement of Equity, MVA & EVA',
          detail: 'Ending RE = $11.2M + $2.4M - $1.2M = $12.4M → Ending Book Equity = $5.0M + $12.4M = $17.4M. MVA = $26.0M - $17.4M = $8.60M. Total Invested Capital = $10M + $15M = $25.0M → EVA = $3.00M - $25M(0.09) = $0.75M.',
          formulaLatex: '\\text{MVA} = \\$8.60\\text{M}, \\qquad \\text{EVA} = \\$0.75\\text{M}',
        },
      ],
      finalAnswer: 'NI=$2.4M · NOWC=$10M · FCF=$0 · MVA=$8.6M · EVA=$0.75M',
    },
  ],
  practiceProblems: [
    {
      id: 'tcja_p1',
      title: 'Problem 3-17 · Powell Panther NOWC, NOPAT & Free Cash Flow (Operating Cash)',
      sourceRef: '15e Problem 3-17',
      difficulty: 'Exam Level',
      marks: 9,
      prompt:
        'Powell Panther assumes NO excess cash:\n• 2017: Cash $10M, AR $150M, Inv $200M, Net Plant $250M; AP $90M, Accr $60M, Notes $51.5M.\n• 2018: Cash $12M, AR $180M, Inv $180M, Net Plant $300M; AP $108M, Accr $72M, Notes $67M. 2018 EBIT = $150M, T = 40%.\nCompute (a) 2017 NOWC ($M), (b) 2018 NOWC ($M), (c) 2018 NOPAT ($M), and (d) 2018 Free Cash Flow ($M).',
      parts: [
        { id: 'pp_17', label: 'a. Powell Panther 2017 NOWC ($M)', unit: '$', expected: 210.0, tolerance: 0.5, decimals: 1 },
        { id: 'pp_18', label: 'b. Powell Panther 2018 NOWC ($M)', unit: '$', expected: 192.0, tolerance: 0.5, decimals: 1 },
        { id: 'pp_nopat', label: 'c. Powell Panther 2018 NOPAT ($M)', unit: '$', expected: 90.0, tolerance: 0.5, decimals: 1 },
        { id: 'pp_fcf', label: 'd. Powell Panther 2018 FCF ($M)', unit: '$', expected: 58.0, tolerance: 0.5, decimals: 1 },
      ],
      hints: [
        '"No excess cash" → INCLUDE Cash in Operating CA, while still EXCLUDING Notes Payable ($51.5M & $67M)!',
        'Notice NOWC actually DROPPED by -$18M (from $210M to $192M), while Net Plant rose by +$50M → Net Capital Investment = -18 + 50 = +$32M!',
      ],
      solutionSteps: [
        {
          label: 'a & b. 2017 & 2018 NOWC (Operating Cash Included)',
          detail: '2017: (10+150+200) - (90+60) = 360 - 150 = $210M. 2018: (12+180+180) - (108+72) = 372 - 180 = $192M.',
          formulaLatex: '\\text{NOWC}_{17} = \\$210\\text{M}, \\quad \\text{NOWC}_{18} = \\$192\\text{M} \\;\\; (\\Delta = -\\$18\\text{M})',
        },
        {
          label: 'c & d. NOPAT & Free Cash Flow',
          detail: 'NOPAT = $150M(0.60) = $90M. ΔOpCapital = -$18M + ($300M - $250M) = +$32M.',
          formulaLatex: '\\text{FCF}_{18} = \\$90\\text{M} - \\$32\\text{M} = \\$58.0\\text{M}',
        },
      ],
    },
    {
      id: 'tcja_p2',
      title: 'Ch 4 ST-3 & Problem 4-22 · Ratio Solving (A.L. Kaiser & 15e Balance Sheet Puzzle)',
      sourceRef: '15e Ch 4 ST-3 & Problem 4-22 (App. A & B Verified)',
      difficulty: 'Challenge',
      marks: 11,
      prompt:
        'Part A (4-ST3 Kaiser, $M): Cash = $100M, Fixed Assets = $283.5M, Sales = $1,000M, NI = $50M, CL = $105.5M (Notes $20M), Current Ratio = 3.0x, DSO = 40.55 days (365-day), ROE = 12.0%. Find (a1) AR ($M), (a2) ROA (%), and (a3) Long-Term Debt ($M).\nPart B (4-22, $): Total Assets = $300,000, TAT = 1.5x, DSO = 36.5d, Inventory Turnover (Sales/Inv) = 5.0x, Current Ratio = 2.0x. Find (b1) Inventories ($) and (b2) Cash ($).',
      parts: [
        { id: 'k_ar', label: 'A1. Kaiser Accounts Receivable ($M)', unit: '$', expected: 111.1, tolerance: 0.3, decimals: 1 },
        { id: 'k_roa', label: 'A2. Kaiser ROA (%)', unit: '%', expected: 8.33, tolerance: 0.05, decimals: 2 },
        { id: 'k_ltd', label: 'A3. Kaiser Long-Term Debt ($M)', unit: '$', expected: 77.83, tolerance: 0.3, decimals: 2 },
        { id: 'p22_inv', label: 'B1. Problem 4-22 Inventories ($)', unit: '$', expected: 90000, tolerance: 100, decimals: 0 },
        { id: 'p22_cash', label: 'B2. Problem 4-22 Cash ($)', unit: '$', expected: 15000, tolerance: 100, decimals: 0 },
      ],
      hints: [
        'Kaiser: CA = 3.0 × 105.5 = $316.5M → TA = 316.5 + 283.5 = $600M. Common Equity = NI / ROE = 50 / 0.12 = $416.67M → LT Debt = 600 - 105.5 - 416.67.',
        '4-22: Sales = 1.5 × $300,000 = $450,000. Remember 15e Inv TO = Sales / Inv → Inv = $450,000 / 5 = $90,000! Note FA = 450k/3 = $150k, AR = 36.5×450k/365 = $45k.',
      ],
      solutionSteps: [
        {
          label: 'Part A (4-ST3): Unpack Kaiser’s Ratios',
          detail: 'AR = 40.55×1000/365 = $111.1M. CA = 3(105.5) = $316.5M → TA = $600M → ROA = 50/600 = 8.33%. Equity = 50/0.12 = $416.67M → LT Debt = 600 - 105.5 - 416.67 = $77.83M.',
          formulaLatex: 'AR = \\$111.1\\text{M}, \\quad ROA = 8.33\\%, \\quad \\text{LT Debt} = \\$77.83\\text{M}',
        },
        {
          label: 'Part B (4-22): Back-Solve Sales/Inv & Residual Cash',
          detail: 'Sales = $450,000 → AR = $45,000; Inv = $450k/5 = $90,000; Fixed Assets = $450k/3 = $150,000. Cash = $300,000 - $45,000 - $90,000 - $150,000 = $15,000.',
          formulaLatex: '\\text{Inv} = \\$90,000, \\qquad \\text{Cash} = \\$15,000',
        },
      ],
    },
    {
      id: 'tcja_p3',
      title: 'Ch 12 ST-2 · 3-Year MACRS Printer Cartridge Project & After-Tax Salvage NPV',
      sourceRef: '15e Ch 12 ST-2 (App. A Verified)',
      difficulty: 'Challenge',
      marks: 11,
      prompt:
        'A 3-year printer cartridge project costs $55,000 plus $10,000 installation ($65,000 depreciable basis). Current assets rise by $5,000 and payables by $3,000 at t = 0 (recovered at t = 3). Annual sales = 4,000 units @ $50 ($200,000), variable costs = 70% of sales, fixed costs (excl. depr) = $30,000/yr. Equipment uses 3-year MACRS [33%, 45%, 15%, 7%] and sells at t = 3 for $10,000. Marginal tax rate = 40%, WACC = 11%.\nCompute (a) Year-0 net outlay |CF_0| ($), (b) Year-2 operating cash flow CF_2 ($), (c) terminal After-Tax Salvage Value only ($), and (d) full Project NPV ($).',
      parts: [
        { id: 'st2_cf0', label: 'a. Year-0 initial outlay magnitude |CF_0| ($)', unit: '$', expected: 67000, tolerance: 10, decimals: 0 },
        { id: 'st2_cf2', label: 'b. Year-2 operating cash flow CF_2 ($)', unit: '$', expected: 29700, tolerance: 25, decimals: 0 },
        { id: 'st2_atsv', label: 'c. After-tax salvage value at Year 3 ($)', unit: '$', expected: 7820, tolerance: 15, decimals: 0 },
        { id: 'st2_npv', label: 'd. Project NPV at 11% WACC ($)', unit: '$', expected: 4244.52, tolerance: 25, decimals: 2 },
      ],
      hints: [
        'CF_0 = -($65,000 equip+install + $2,000 ΔNOWC) = -$67,000. Do NOT subtract $10k salvage from the $65k MACRS basis!',
        'EBITDA = 200k(0.30) - 30k = $30,000/yr → OCF_t = $30k(0.60) + 0.40(Depr_t) = $18,000 + 0.40(Depr_t). Remaining BV_3 = 65k × 7% = $4,550!',
      ],
      solutionSteps: [
        {
          label: 'a & b. Outlay & Annual MACRS Cash Flows',
          detail: 'CF_0 = -$67,000. MACRS Depr = [$21,450; $29,250; $9,750]. OCF_t = $18,000 + 0.40(Depr_t) → CF_1 = $26,580, CF_2 = $29,700, OCF_3 = $21,900.',
          formulaLatex: 'CF_0 = -\\$67,000, \\quad CF_1 = \\$26,580, \\quad CF_2 = \\$29,700',
        },
        {
          label: 'c & d. Terminal After-Tax Salvage, NOWC Recovery & NPV',
          detail: 'Remaining BV_3 = 7% × $65,000 = $4,550. AT Salvage = $10,000 - 0.40($10,000 - $4,550) = $7,820. Add +$2,000 NOWC recovery → Total CF_3 = 21,900 + 7,820 + 2,000 = $31,720.',
          formulaLatex: '\\text{NPV} = -67,000 + \\frac{26,580}{1.11} + \\frac{29,700}{1.11^2} + \\frac{31,720}{1.11^3} = \\$4,244.52 \\;\\;(\\approx \\$4,245)',
        },
      ],
    },
    {
      id: 'tcja_p4',
      title: 'Income Statement Missing Links, MVA & Retained Earnings Bridge',
      sourceRef: 'Brigham & Houston 15e, Ch. 3 · Problems 3-2, 3-3, 3-5, 3-6 & 3-10',
      difficulty: 'Core',
      marks: 15,
      prompt:
        '3-2: Byron Books has NI = $13M, EBIT = $20.8M, and T = 35%. Find Interest expense ($M).\n3-3: Patterson Corp. has EBITDA = $7.5M, NI = $2.1M, Interest = $2.0M, and T = 30%. Find Depreciation & Amortization ($M).\n3-5: Harper Co. has Common Equity = $900M, stock price = $80/sh, and MVA = $50M. Find common shares outstanding (millions).\n3-6: Masterson has $34M combined paid-in capital + retained earnings and 2M shares trading at $28. Find Market Value Added ($).\n3-10: Electronics World grew Retained Earnings from $95.5M (2017) to $144.7M (2018) while paying $22.4M dividends. Find 2018 Net Income ($M).',
      parts: [
        { id: 'tcja_p4_a', label: '3-2: Byron interest expense ($M)', unit: '$M', expected: 0.80, tolerance: 0.02, decimals: 2 },
        { id: 'tcja_p4_b', label: '3-3: Patterson D&A expense ($M)', unit: '$M', expected: 2.50, tolerance: 0.02, decimals: 2 },
        { id: 'tcja_p4_c', label: '3-5: Harper common shares (M)', unit: 'M sh', expected: 11.88, tolerance: 0.03, decimals: 2 },
        { id: 'tcja_p4_d', label: '3-6: Masterson MVA ($)', unit: '$', expected: 22000000, tolerance: 1000, decimals: 0 },
        { id: 'tcja_p4_e', label: '3-10: Electronics World 2018 Net Income ($M)', unit: '$M', expected: 71.60, tolerance: 0.1, decimals: 2 },
      ],
      hints: [
        '3-2 & 3-3: Always divide Net Income by (1 − T) first to recover EBT!',
        '3-10: End RE = Beg RE + Net Income − Dividends.',
      ],
      manualFormula: 'EBT = NI / (1−T); MVA = Shares×Price − Book Equity; ΔRE = NI − Div',
      solutionSteps: [
        {
          label: '3-2 & 3-3: Top-Down / Bottom-Up Income Statement Solve',
          detail: '3-2: EBT = 13/0.65 = $20.0M → Int = 20.8 − 20.0 = $0.80M. 3-3: EBT = 2.1/0.70 = $3.0M → EBIT = 3.0 + 2.0 = $5.0M → D&A = 7.5 − 5.0 = $2.50M.',
          formulaLatex: '\\text{Int}_{3\\text{-}2} = \\$0.80\\text{M}, \\quad \\text{D\\&A}_{3\\text{-}3} = \\$2.50\\text{M}',
        },
        {
          label: '3-5, 3-6 & 3-10: Equity Bridge & Retained Earnings',
          detail: '3-5: MV Equity = 900 + 50 = $950M ÷ $80 = 11.875M sh. 3-6: (2M×28) − 34M = $22,000,000. 3-10: NI = (144.7 − 95.5) + 22.4 = $71.60M.',
          formulaLatex: '\\text{Shares} = 11.875\\text{M}, \\quad \\text{MVA} = \\$22\\text{M}, \\quad \\text{NI} = \\$71.60\\text{M}',
        },
      ],
    },
    {
      id: 'tcja_p5',
      title: 'Target Net Income Sales Solve & Retained Earnings Statement',
      sourceRef: 'Brigham & Houston 15e, Ch. 3 · Problems 3-15 & 3-16',
      difficulty: 'Exam Level',
      marks: 14,
      prompt:
        'Part A (3-15): Edmonds Industries forecasts operating costs (excl. D&A) at 55% of sales, D&A = $1.2M, Interest = $500k, and T = 40%. If both D&A and Interest increase by 6%, what level of Sales ($) produces Net Income = $2,100,000?\n\nPart B (3-16): Davidson Corp. reported 2018 Net Income = $372M, Common Dividends = $146M, Ending 2018 Retained Earnings = $1,600M, and Cash & equivalents = $15M on its balance sheet. What was Beginning 2017 Retained Earnings ($M), and how much total cash did Davidson hold at year-end ($M)?',
      parts: [
        { id: 'tcja_p5_a', label: '3-15: Required Sales ($) for $2.1M NI', unit: '$', expected: 11782222, tolerance: 500, decimals: 0 },
        { id: 'tcja_p5_b', label: '3-16a: Beginning 2017 Retained Earnings ($M)', unit: '$M', expected: 1374, tolerance: 1, decimals: 0 },
        { id: 'tcja_p5_c', label: '3-16c: Cash available on hand ($M)', unit: '$M', expected: 15, tolerance: 0.1, decimals: 0 },
      ],
      hints: [
        '3-15: New D&A = $1.2M(1.06)=$1,272,000; New Int = $500k(1.06)=$530,000. Required EBT = 2,100,000/0.60 = $3,500,000. Then 0.45×Sales − 1,272,000 − 530,000 = 3,500,000.',
        '3-16: Cash available for dividends comes from Cash & Equivalents ($15M), NOT Retained Earnings ($1,600M)!',
      ],
      manualFormula: '0.45·Sales = EBT_target + D&A_new + Int_new; Beg RE = End RE − NI + Div',
      solutionSteps: [
        {
          label: 'Part A (3-15): Target Sales Calculation',
          detail: 'EBT = 2,100,000/0.60 = $3,500,000. Add D&A ($1,272,000) and Int ($530,000) → EBITDA = $5,302,000 = 0.45 × Sales → Sales = $11,782,222.',
          formulaLatex: '\\text{Sales} = \\frac{\\$3,500,000 + \\$1,272,000 + \\$530,000}{0.45} = \\$11,782,222',
        },
        {
          label: 'Part B (3-16): Davidson Retained Earnings & Cash Trap',
          detail: 'Beg RE = 1,600 − (372 − 146) = $1,374M. Actual cash on hand = $15M (Retained Earnings is a historical accounting balance, not cash!).',
          formulaLatex: 'RE_{2017} = \\$1,600 - \\$226 = \\$1,374\\text{M}',
        },
      ],
    },
    {
      id: 'tcja_p6',
      title: 'Ratio Cross-Links: P/E From M/B, DuPont ROE & ROIC',
      sourceRef: 'Brigham & Houston 15e, Ch. 4 · Problems 4-5, 4-6 & 4-7',
      difficulty: 'Core',
      marks: 14,
      prompt:
        '4-5: A stock has EPS = $2.40, BVPS = $21.84, and Market/Book ratio = 2.73x. Find its P/E ratio.\n4-6: A firm has Net Profit Margin = 3.0%, Equity Multiplier = 1.9, Sales = $150M, and Total Assets = $60M. Use DuPont to calculate ROE.\n4-7: Baker Co. has NI = $24,000, Interest = $5,000, T = 40%, Notes Payable = $27,000, Long-Term Debt = $75,000, and Common Equity = $250,000 (no excess cash). Compute Baker’s ROE and ROIC.',
      parts: [
        { id: 'tcja_p6_a', label: '4-5: Price/Earnings (P/E) ratio', unit: 'x', expected: 24.84, tolerance: 0.05, decimals: 2 },
        { id: 'tcja_p6_b', label: '4-6: DuPont ROE (%)', unit: '%', expected: 14.25, tolerance: 0.05, decimals: 2 },
        { id: 'tcja_p6_c', label: '4-7: Baker ROE (%)', unit: '%', expected: 9.60, tolerance: 0.05, decimals: 2 },
        { id: 'tcja_p6_d', label: '4-7: Baker ROIC (%)', unit: '%', expected: 7.67, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        '4-5: Stock Price P_0 = (M/B) × BVPS = 2.73 × $21.84 = $59.6232 → divide by EPS = $2.40.',
        '4-7: EBIT = NI/(1−T) + Int = 24,000/0.60 + 5,000 = $45,000 → NOPAT = 45,000(0.60) = $27,000. Invested Capital = 27k + 75k + 250k = $352,000.',
      ],
      manualFormula: 'ROE = PM × (Sales/Assets) × EM; ROIC = EBIT(1−T) / (Debt + Equity)',
      solutionSteps: [
        {
          label: '4-5 & 4-6: Market Multiples & DuPont Identity',
          detail: '4-5: P_0 = 2.73(21.84) = $59.6232 → P/E = 59.6232/2.40 = 24.84x. 4-6: TATO = 150/60 = 2.5 → ROE = 3.0% × 2.5 × 1.9 = 14.25%.',
          formulaLatex: '\\text{P/E} = 24.84\\times, \\quad \\text{ROE} = 14.25\\%',
        },
        {
          label: '4-7: ROE vs. Unlevered ROIC',
          detail: 'ROE = 24k/250k = 9.60%. EBIT = 40k + 5k = $45k → NOPAT = $27k ÷ ($27k+$75k+$250k = $352k) = 7.67%.',
          formulaLatex: '\\text{ROIC} = \\frac{\\$27,000}{\\$352,000} = 7.67\\%',
        },
      ],
    },
    {
      id: 'tcja_p7',
      title: 'DuPont BEP/ROIC Bridge, EV/EBITDA & Inventory Optimization',
      sourceRef: 'Brigham & Houston 15e, Ch. 4 · Problems 4-9, 4-10 & 4-15',
      difficulty: 'Challenge',
      marks: 18,
      prompt:
        '4-9: Broward has NI = $615k, ROA = 10%, Interest = $202,950, Accounts Payable = $950k, T = 30%, and remaining capital funded 40% Debt / 60% Equity. Find Broward’s BEP, ROE, and ROIC.\n4-10: Book Equity = $6.5B, P/E = 9, 180M shares, M/B = 2.0, Debt = $7B, Cash = $250M, EBITDA = $2.0B. Find Stock Price P_0 and EV/EBITDA.\n4-15: Lloyd Inc. has Sales = $200k, NI = $15k, Cash = $10k, AR = $50k, Inv = $150k (CA = $210k), CL = $50k, Common Equity = $200k. Inventory is cut until Current Ratio hits 2.5x, and freed cash repurchases equity at book value. Find the increase in ROE (% pts) and the new Quick Ratio.',
      parts: [
        { id: 'tcja_p7_a', label: '4-9: Broward BEP (%)', unit: '%', expected: 17.59, tolerance: 0.08, decimals: 2 },
        { id: 'tcja_p7_b', label: '4-9: Broward ROE (%)', unit: '%', expected: 19.71, tolerance: 0.08, decimals: 2 },
        { id: 'tcja_p7_c', label: '4-10: Stock price P_0', unit: '$', expected: 72.22, tolerance: 0.1, decimals: 2 },
        { id: 'tcja_p7_d', label: '4-10: EV / EBITDA multiple', unit: 'x', expected: 9.88, tolerance: 0.03, decimals: 2 },
        { id: 'tcja_p7_e', label: '4-15: Change in ROE (percentage pts)', unit: '% pts', expected: 5.54, tolerance: 0.08, decimals: 2 },
        { id: 'tcja_p7_f', label: '4-15: Lloyd new Quick Ratio', unit: 'x', expected: 1.20, tolerance: 0.02, decimals: 2 },
      ],
      hints: [
        '4-9: Assets = 615k/0.10 = $6.15M; Invested Capital = 6.15M − 0.95M AP = $5.20M; Equity = 0.60×5.20M = $3.12M.',
        '4-10: Market Cap = M/B × Book Eq = 2 × $6.5B = $13B. EV = $13B + $7B − $0.25B = $19.75B.',
        '4-15: Target CA = 2.5 × $50k = $125k → cut Inv by $85k → New Equity = 200k − 85k = $115k → New ROE = 15k/115k = 13.04% vs Old 7.50%.',
      ],
      manualFormula: 'EV = MV_Eq + Debt − Cash; New Equity = Old Equity − ΔInv',
      solutionSteps: [
        {
          label: '4-9 & 4-10: Capital Ratios & Enterprise Value',
          detail: '4-9: EBIT = 615k/0.7 + 202.95k = $1,081.52k → BEP = 1,081.52/6,150 = 17.59%; ROE = 615k/3,120k = 19.71%. 4-10: P_0 = $13B/180M = $72.22; EV/EBITDA = $19.75B/$2B = 9.875x ≈ 9.88x.',
          formulaLatex: '\\text{BEP} = 17.59\\%, \\quad P_0 = \\$72.22, \\quad \\text{EV/EBITDA} = 9.88\\times',
        },
        {
          label: '4-15: Lloyd Inventory Cut & Stock Buyback',
          detail: 'Old ROE = 15/200 = 7.50%. Target CA = 2.5(50) = $125k (Inv drops $85k to $65k). New Eq = 200−85 = $115k → New ROE = 15/115 = 13.04% (+5.54% pts). Quick = (10+50)/50 = 1.20x.',
          formulaLatex: '\\Delta \\text{ROE} = 13.04\\% - 7.50\\% = +5.54\\%\\text{ pts}, \\quad \\text{Quick} = 1.20\\times',
        },
      ],
    },
    {
      id: 'tcja_p8',
      title: 'Project Initial Investment Outlay (Ch. 12) & Working Capital (Ch. 3)',
      sourceRef: 'Brigham & Houston 15e, Problems 12-1 & 3-1',
      difficulty: 'Core',
      marks: 14,
      prompt:
        'Part A (12-1): Tannen Industries buys equipment for $18.0M, invests an extra $2.0M in NOWC, expensed $20k in R&D last year, and will occupy an owned building that could otherwise be sold for $1.0M after taxes & commissions (T = 40%). What is the project’s total incremental Year-0 cash outlay ($M)?\n\nPart B (3-1): Dallas & Associates has Total Assets = $2.5M, Net Fixed Assets = $2.0M, zero excess cash, Notes Payable = $150k, Long-Term Debt = $750k, Common Equity = $1.5M, and no preferred stock. Find Total Debt, Accounts Payable + Accruals, and Net Operating Working Capital (NOWC).',
      parts: [
        { id: 'tcja_p8_a', label: '12-1: Total initial project outlay ($M)', unit: '$M', expected: 21.00, tolerance: 0.05, decimals: 2 },
        { id: 'tcja_p8_b', label: '3-1: Dallas Total Debt ($)', unit: '$', expected: 900000, tolerance: 500, decimals: 0 },
        { id: 'tcja_p8_c', label: '3-1: Accounts Payable + Accruals ($)', unit: '$', expected: 100000, tolerance: 500, decimals: 0 },
        { id: 'tcja_p8_d', label: '3-1: Net Operating Working Capital ($)', unit: '$', expected: 400000, tolerance: 500, decimals: 0 },
      ],
      hints: [
        '12-1: Sunk R&D ($20k) is EXCLUDED, but the $1.0M after-tax building opportunity cost MUST be included: $18M + $2M + $1M.',
        '3-1: Current Assets = $2.5M − $2.0M = $500k. Total Debt = Notes Payable + LT Debt. Remaining liabilities (AP + Accruals) = $2.5M − $900k − $1.5M.',
      ],
      manualFormula: 'CF_0 = Equip + ΔNOWC + OppCost (ignore sunk costs); NOWC = OpCA − (AP + Accruals)',
      solutionSteps: [
        {
          label: 'Part A (12-1): Relevant Initial Outlay Rules',
          detail: 'Equip ($18M) + ΔNOWC ($2M) + After-tax building opportunity cost ($1M) = $21.00M. Last year’s $20k R&D is a sunk cost and ignored.',
          formulaLatex: '\\text{Outlay}_0 = \\$18\\text{M} + \\$2\\text{M} + \\$1\\text{M} = \\$21.00\\text{M}',
        },
        {
          label: 'Part B (3-1): Balance Sheet Debt & NOWC',
          detail: 'Total Debt = 150k + 750k = $900,000. AP + Accruals = 2.5M − 0.9M − 1.5M = $100,000. NOWC = OpCA ($500k) − OpCL ($100k) = $400,000.',
          formulaLatex: '\\text{NOWC} = \\$500\\text{k} - \\$100\\text{k} = \\$400,000',
        },
      ],
    },
    {
      id: 'tcja_p9',
      title: 'Allied Food Products Lemon Juice Integrated Case (Base vs. 5% Inflation)',
      sourceRef: 'Brigham & Houston 15e, Ch. 12 · Integrated Case 12-23(a–h)',
      difficulty: 'Challenge',
      marks: 20,
      prompt:
        'Allied Food Products evaluates a 4-year lemon juice project (numbers in $ thousands):\n• Equipment = $200k + $40k shipping/install ($240k 3-yr MACRS basis: 33%, 45%, 15%, 7%).\n• Inventory rises $25k and AP rises $5k at t = 0 (recovered at t = 4). Year-4 Salvage = $25k.\n• Base case (no inflation): 100k units @ $2.00 ($200k revenue), cash costs = 60% of sales, T = 40%, WACC = 10%.\n• Inflation case (Table IC 12.2): Revenues & costs inflate 5%/yr (e.g., Year-1 sales = $210k, Year-4 = $243.1k), yielding Project FCFs [$82.1k, $96.1k, $70.0k, $100.1k].\nCompute (a) Initial outlay magnitude |CF_0| ($k), (b) Base Year-2 operating CF ($k), (c) Base NPV @ 10% ($k), (d) Base IRR (%), (e) 5%-Inflation NPV ($k), and (f) 5%-Inflation MIRR (%).',
      parts: [
        { id: 'tcja_p9_a', label: '12-23a: Total Year-0 outlay |CF_0| ($k)', unit: '$', expected: 260.0, tolerance: 0.5, decimals: 1 },
        { id: 'tcja_p9_b', label: '12-23a: Base Year-2 operating CF ($k)', unit: '$', expected: 91.2, tolerance: 0.3, decimals: 1 },
        { id: 'tcja_p9_c', label: '12-23c: Base-case NPV @ 10% ($k)', unit: '$', expected: -4.03, tolerance: 0.25, decimals: 2 },
        { id: 'tcja_p9_d', label: '12-23c: Base-case IRR (%)', unit: '%', expected: 9.28, tolerance: 0.15, decimals: 2 },
        { id: 'tcja_p9_e', label: '12-23h: 5%-Inflation NPV ($k)', unit: '$', expected: 15.02, tolerance: 0.3, decimals: 2 },
        { id: 'tcja_p9_f', label: '12-23h: 5%-Inflation MIRR (%)', unit: '%', expected: 11.56, tolerance: 0.15, decimals: 2 },
      ],
      hints: [
        'Base case: MACRS Depr = [79.2, 108.0, 36.0, 16.8] ($k) → Base EBITDA = $80k → OCF_t = 80(0.6) + 0.4(Depr_t) = [79.68, 91.20, 62.40, 54.72]. At t=4 add ATSV (25×0.6 = $15k) + NOWC ($20k) = $89.72k!',
        'Notice why Base NPV is negative (-$4.03k) while Inflation NPV is positive (+$15.02k): nominal WACC 10% ALREADY builds in 5% inflation, so uninflated revenues created a mismatch trap!',
      ],
      manualFormula: 'OCF_t = EBITDA(1−T) + T·Depr_t; Match nominal WACC with nominal (inflated) CFs!',
      solutionSteps: [
        {
          label: 'a–d. Base Case (Unadjusted Revenues vs. Nominal 10% WACC)',
          detail: 'CF_0 = −$260k. Base CFs = [−260, 79.68, 91.20, 62.40, 89.72] → NPV = −$4.03k, IRR = 9.28% (wrongly rejects!).',
          formulaLatex: '\\text{Base NPV} = -\\$4.03\\text{k}, \\quad \\text{IRR} = 9.28\\%',
        },
        {
          label: 'e–f. Table IC 12.2 Consistent Inflation Model (5%/yr)',
          detail: 'Inflating sales & cash costs 5%/yr gives FCFs [82.1, 96.1, 70.0, 100.1] → NPV = +$15.02k ($15.0k), IRR = 12.60%, MIRR = 11.56% (11.6% — ACCEPT!).',
          formulaLatex: '\\text{Inflated NPV} = +\\$15.02\\text{k}, \\quad \\text{MIRR} = 11.56\\%',
        },
      ],
    },
    {
      id: 'tcja_p10',
      title: 'Replacement Capital Budgeting: Straight-Line Old vs. MACRS New',
      sourceRef: 'Brigham & Houston 15e, Ch. 12 · Problems 12-20 & 12-10 (App. B Verified)',
      difficulty: 'Challenge',
      marks: 20,
      prompt:
        'Part A (12-20 Darlington Equipment): Old machine bought 5 yrs ago for $85k (10-yr SL, $8,500/yr depr, current BV = $42,500) can be sold TODAY for $55,000 (or for $15,000 at Year 5 if kept). New machine costs $170,000, cuts cash costs $40,000/yr for 5 yrs, has $0 Year-5 salvage, and uses 3-yr MACRS [33%, 45%, 15%, 7%]. T = 40%, WACC = 9%. Compute (1) Year-0 net outlay magnitude |CF_0| ($), (2) incremental Year-1 CF ($), (3) incremental Year-5 CF ($), and (4) Replacement NPV ($).\nPart B (12-10 Dauten Toy): Old machine (BV = $2,100, sells today $2,500, Yr-6 SV $500, SL $350/yr) is replaced by $8,000 5-yr MACRS machine [20%, 32%, 19%, 12%, 11%, 6%] (Yr-6 SV $800, ΔSales +$1,000/yr, cost savings +$1,500/yr, ΔNOWC = $1,500, T = 40%, WACC = 11%). Find (1) Year-0 outlay magnitude |CF_0| ($) and (2) Replacement NPV ($).',
      parts: [
        { id: 'tcja_p10_a', label: '12-20a: Darlington Year-0 outlay |CF_0| ($)', unit: '$', expected: 120000, tolerance: 50, decimals: 0 },
        { id: 'tcja_p10_b', label: '12-20b: Darlington incremental Year-1 CF ($)', unit: '$', expected: 43040, tolerance: 50, decimals: 0 },
        { id: 'tcja_p10_c', label: '12-20b: Darlington incremental Year-5 CF ($)', unit: '$', expected: 11600, tolerance: 50, decimals: 0 },
        { id: 'tcja_p10_d', label: '12-20c: Darlington Replacement NPV ($)', unit: '$', expected: 11868.37, tolerance: 35, decimals: 2 },
        { id: 'tcja_p10_e', label: '12-10: Dauten Year-0 outlay |CF_0| ($)', unit: '$', expected: 7160, tolerance: 15, decimals: 0 },
        { id: 'tcja_p10_f', label: '12-10: Dauten Replacement NPV @ 11% ($)', unit: '$', expected: 1908.47, tolerance: 15, decimals: 2 },
      ],
      hints: [
        '12-20 Year 0: −170,000 + 55,000 − 0.40(55,000 − 42,500) = −$120,000! Year 1..5: ΔDepr = New_MACRS − $8,500; Year 5 ALSO loses old machine’s after-tax salvage −$15,000(0.6) = −$9,000!',
        '12-10 Year 0: −8,000 − 1,500(NOWC) + 2,500 − 0.40(2,500 − 2,100) = −$7,160.',
      ],
      manualFormula: 'ΔCF_t = ΔSavings(1−T) + T(Depr_new − Depr_old); Subtract forgone old AT salvage at end!',
      solutionSteps: [
        {
          label: 'Part A (12-20): Darlington Replacement Schedule',
          detail: 'CF_0 = −$120,000. ΔDepr = [47,600; 68,000; 17,000; 3,400; −8,500]. OCF = $24,000 + 0.40(ΔDepr) = [43,040; 51,200; 30,800; 25,360; 20,600]. Less old Yr-5 AT salvage ($9,000) → CF_5 = $11,600. NPV(9%) = $11,868.37 (App. B exact!).',
          formulaLatex: 'CF_{1..5} = [43,040,\\, 51,200,\\, 30,800,\\, 25,360,\\, 11,600] \\implies \\text{NPV} = \\$11,868.37',
        },
        {
          label: 'Part B (12-10): Dauten Toy Replacement',
          detail: 'CF_0 = −$7,160. ΔEBITDA = +$2,500/yr; incremental CFs = [2,000; 2,384; 1,968; 1,744; 1,712; 3,232] → NPV(11%) = $1,908.47 (App. B exact!).',
          formulaLatex: '\\text{NPV}_{12\\text{-}10} = \\$1,908.47',
        },
      ],
    },
    {
      id: 'tcja_p11',
      title: 'Scenario NPV Risk Analysis (12-19) & Tax-Loss Replacement (12-21 Bigbee)',
      sourceRef: 'Brigham & Houston 15e, Ch. 12 · Problems 12-19 & 12-21',
      difficulty: 'Challenge',
      marks: 20,
      prompt:
        'Part A (12-19 Holmes Manufacturing): A $250k machine (3-yr MACRS: 33%, 45%, 15%, 7%) saves $90k/yr pre-tax over a 5-yr operating life, needs $25k NOWC, sells at t = 5 for $23k, T = 40%, WACC = 10%. Scenarios: Worst (p=0.35: $72k sav, $18k SV, $30k NOWC), Base (p=0.35: $90k, $23k, $25k), Best (p=0.30: $108k, $28k, $20k). Compute (1) Base NPV ($), (2) Base IRR (%), (3) Scenario Expected NPV ($), and (4) Scenario SD σ_NPV ($).\nPart B (12-21 Bigbee Bottling): Old machine (BV = $600k, sells TODAY at a loss for $265k, $0 Yr-5 SV, SL $120k/yr) is replaced by $1,175k 5-yr MACRS machine [20%, 32%, 19%, 12%, 11%, 6%] (Yr-5 SV $145k, savings $255k/yr, T = 35%, WACC = 12%). Find (1) Year-0 net outlay |CF_0| ($) and (2) Replacement NPV ($).',
      parts: [
        { id: 'tcja_p11_a', label: '12-19a: Holmes Base-case NPV @ 10% ($)', unit: '$', expected: 37035.13, tolerance: 50, decimals: 2 },
        { id: 'tcja_p11_b', label: '12-19a: Holmes Base-case IRR (%)', unit: '%', expected: 15.30, tolerance: 0.15, decimals: 2 },
        { id: 'tcja_p11_c', label: '12-19c: Holmes Expected NPV E[NPV] ($)', unit: '$', expected: 34800.20, tolerance: 75, decimals: 2 },
        { id: 'tcja_p11_d', label: '12-19c: Holmes Scenario SD σ_NPV ($)', unit: '$', expected: 35967.84, tolerance: 100, decimals: 2 },
        { id: 'tcja_p11_e', label: '12-21a: Bigbee Year-0 outlay |CF_0| ($)', unit: '$', expected: 792750, tolerance: 100, decimals: 0 },
        { id: 'tcja_p11_f', label: '12-21d: Bigbee Replacement NPV @ 12% ($)', unit: '$', expected: 11819.03, tolerance: 75, decimals: 2 },
      ],
      hints: [
        '12-19c: Worst NPV = −$7,663.52, Base = +$37,035.13, Best = +$81,733.79 → weight by [0.35, 0.35, 0.30]!',
        '12-21a: Selling old machine at $265k below $600k BV creates a $335k tax loss → tax refund +0.35($335k) = +$117,250! CF_0 = −1,175,000 + 265,000 + 117,250 = −$792,750!',
      ],
      manualFormula: 'Tax Shield on Loss = T(BV − Sale); E[NPV] = Σ P_i NPV_i',
      solutionSteps: [
        {
          label: 'Part A (12-19): Base MACRS & Multi-Variable Scenario Risk',
          detail: 'Base CFs = [−275k, 87k, 99k, 69k, 61k, 92.8k] → NPV = $37,035.13, IRR = 15.30%. Scenarios: Worst −$7,663.52 (0.35), Base $37,035.13 (0.35), Best $81,733.79 (0.30) → E[NPV] = $34,800.20, σ = $35,967.84.',
          formulaLatex: 'E[\\text{NPV}] = \\$34,800.20, \\qquad \\sigma_{\\text{NPV}} = \\$35,967.84',
        },
        {
          label: 'Part B (12-21): Tax-Loss Credit & Replacement NPV',
          detail: 'CF_0 = −$792,750. Incremental OCFs = [206,000; 255,350; 201,887.5; 173,100; 169,037.5] + Yr-5 AT SV ($118,925) → Total CF_5 = $287,912.50. NPV(12%) = $11,819.03.',
          formulaLatex: 'CF_0 = -\\$792,750 \\implies \\text{NPV}_{12\\%} = \\$11,819.03',
        },
      ],
    },
    {
      id: 'tcja_p12',
      title: 'Laiho Comprehensive Statements (3-19) & DuPont Benchmark Audit (4-24)',
      sourceRef: 'Brigham & Houston 15e, Ch. 3 & 4 · Comprehensive 3-19 & Problem 4-24 (App. B Verified)',
      difficulty: 'Challenge',
      marks: 18,
      prompt:
        'Part A (3-19 Laiho Industries, $ thousands): 2017/2018 balance sheets: Cash [89,725 → 102,850], AR [85,527 → 103,365], Inv [34,982 → 38,444], Net FA [42,436 → 67,165]; AP [23,109 → 30,761], Accruals [22,656 → 30,477], Notes [14,217 → 16,717], LT Debt [63,914 → 76,264], Common Equity [128,774 → 157,605] (no excess cash, 10M shares @ $22). 2018 Sales = $455,150k, EBITDA = 15% of Sales, Depr = 11% of 2018 Net FA, Interest = $8,575k, T = 40%, WACC = 10.5%. Compute (1) 2018 Net Income ($k), (2) 2018 FCF ($k), (3) 2018 EVA ($k), and (4) 2018 MVA ($k).\nPart B (4-24 DuPont): Net sales = $795M, NI = $27M, EBIT = $49.5M, Total Assets = $450M, Equity = $315M, Notes = $29M, LT Debt = $50M, T = 40%. Compute (1) DuPont ROE (%) and (2) ROIC (%).',
      parts: [
        { id: 'tcja_p12_a', label: '3-19a: Laiho 2018 Net Income ($k)', unit: '$', expected: 31385.61, tolerance: 50, decimals: 2 },
        { id: 'tcja_p12_b', label: '3-19c: Laiho 2018 Free Cash Flow ($k)', unit: '$', expected: -7150.39, tolerance: 50, decimals: 2 },
        { id: 'tcja_p12_c', label: '3-19e: Laiho 2018 EVA ($k)', unit: '$', expected: 10219.08, tolerance: 50, decimals: 2 },
        { id: 'tcja_p12_d', label: '3-19f: Laiho 2018 MVA ($k)', unit: '$', expected: 62395, tolerance: 50, decimals: 0 },
        { id: 'tcja_p12_e', label: '4-24b: DuPont ROE (%)', unit: '%', expected: 8.57, tolerance: 0.08, decimals: 2 },
        { id: 'tcja_p12_f', label: '4-24a: Return on Invested Capital ROIC (%)', unit: '%', expected: 7.54, tolerance: 0.06, decimals: 2 },
      ],
      hints: [
        '3-19: EBITDA = 68,272.5k, Depr = 7,388.15k → EBIT = 60,884.35k. NOWC_17 = $164,469k, NOWC_18 = $183,421k (Δ = +$18,952k); ΔNFA = +$24,729k!',
        '3-19e: Invested Capital = Notes ($16,717k) + LT Debt ($76,264k) + Equity ($157,605k) = $250,586k.',
      ],
      manualFormula: 'FCF = EBIT(1−T) − ΔNOWC − ΔNFA; ROIC = EBIT(1−T)/(Notes + LTD + Equity)',
      solutionSteps: [
        {
          label: 'Part A (3-19): Laiho Income, FCF, EVA & MVA',
          detail: 'NI = (60,884.35 − 8,575)(0.6) = $31,385.61k. NOPAT = $36,530.61k − (18,952 + 24,729) = −$7,150.39k FCF. EVA = 36,530.61 − 250,586(0.105) = $10,219.08k. MVA = $220,000k − $157,605k = $62,395k.',
          formulaLatex: '\\text{FCF} = -\\$7,150.39\\text{k}, \\quad \\text{EVA} = \\$10,219.08\\text{k}, \\quad \\text{MVA} = \\$62,395\\text{k}',
        },
        {
          label: 'Part B (4-24): DuPont ROE vs. ROIC',
          detail: 'PM = 27/795 = 3.40%, TATO = 795/450 = 1.77x, EM = 450/315 = 1.4286x → ROE = 8.57% (text rounded 8.6%). ROIC = 49.5(0.6)/(29+50+315) = 29.7/394 = 7.54% (App. B exact!).',
          formulaLatex: '\\text{ROE} = 8.57\\%, \\qquad \\text{ROIC} = 7.54\\%',
        },
      ],
    },
  ],
};
