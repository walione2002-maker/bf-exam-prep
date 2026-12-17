import type { ModuleSectionContent } from '../../types';

export const fcfTcjaData: ModuleSectionContent = {
  id: 'fcf-tcja',
  overview:
    'Corporate Tax, NOWC, FCF & Financial Ratios (Brigham & Houston 15e · Chapters 3 & 4 Foundations) belongs right after TVM because it supplies the essential inputs used throughout Valuation and WACC: the marginal corporate tax rate T (for r_d(1 − T)), why Accounts Payable & Accruals are excluded from WACC weights, NOPAT & Free Cash Flow (for Corporate Valuation in Module 6), and DuPont ROE & EV/EBITDA multiples. (Project MACRS & Replacement Capital Budgeting follow after WACC in Module 7.)',
  learningGoals: [
    'Compute corporate and personal tax liabilities, marginal rates, and average tax rates using 15e progressive tax brackets (Tables 3.6 & 3.8).',
    'Apply 15e corporate tax rules: 100% debt interest deductibility, 70% dividend-received exclusion (12% effective tax at T = 40%), and 2-year carryback / 20-year carryforward Net Operating Losses.',
    'Calculate Net Operating Working Capital (excluding Notes Payable and explicitly marked Excess Cash), NOPAT, Free Cash Flow (Eq. 3.3), ROIC, EVA, and MVA.',
    'Solve Chapter 4 ratio, EV/EBITDA, and DuPont ROE problems (including 15e’s Inventory Turnover = Sales / Inventories convention).',
  ],
  analogy: {
    title: 'Profit on Paper vs. Spendable Cash in the Register (With IRS Rules Attached)',
    headline: 'Before pricing stocks or computing WACC, you must separate accounting profit from Free Cash Flow—and know the tax & working-capital rules.',
    paragraphs: [
      'Your uncle’s pizza shop makes $75,000 in accounting profit, yet spends $50,000 renovating the ovens and $10,000 stocking more mozzarella. Only $15,000 of Free Cash Flow actually remains for investors! Conversely, fast-expanding startups intentionally generate NEGATIVE FCF while building factories whose Return on Invested Capital (ROIC) beats cost of capital.',
      'Under Brigham & Houston 15e’s tax rules, corporate taxes climb through progressive brackets (~40% combined federal + state), debt interest is 100% deductible (unlocking r_d(1 − T) in Module 5 WACC), 70% of intercorporate dividends are excluded, and spontaneous Accounts Payable & Accruals drop out of NOWC—explaining why they are never included in WACC!',
    ],
    takeaway:
      'ALWAYS anchor to three 15e rules: (1) Combined Marginal Tax T = 40% (100% interest deductible; 70% dividend exclusion = 12% eff tax), (2) Exclude Notes Payable (and labeled Excess Cash) from NOWC, and (3) Chapter 4 defines Inventory Turnover = Sales / Inventories!',
  },
  keyFormulas: [
    {
      label: 'NOWC & Free Cash Flow (Ch 3 · Eq. 3.1 to 3.3)',
      latex: '\\text{NOWC} = \\text{Op CA} - (\\text{AP} + \\text{Accruals}), \\qquad \\text{FCF} = \\text{EBIT}(1 - T) - (\\Delta\\text{NOWC} + \\Delta\\text{NFA})',
      note: 'Equivalently FCF = [EBIT(1−T)+Dep] − [CapEx+ΔNOWC]; Depreciation cancels cleanly!',
    },
    {
      label: 'ROIC & EVA Spread Twin (Ch 3 · Eq. 3.4 to 3.6)',
      latex: '\\text{EVA} = (\\text{ROIC} - \\text{WACC}) \\times \\text{Total Capital}, \\qquad \\text{MVA} = (\\text{Shares}\\times P_0) - \\text{Book Equity}',
      note: 'Same as NOPAT − (Capital × WACC); here cost of capital % is given (derived in Mod 5)!',
    },
    {
      label: 'DuPont Identity & 15e Inventory Turnover (Ch 4)',
      latex: '\\text{ROE} = \\underbrace{\\frac{\\text{NI}}{\\text{Sales}}}_{\\text{PM}} \\times \\underbrace{\\frac{\\text{Sales}}{\\text{Assets}}}_{\\text{TAT}} \\times \\underbrace{\\frac{\\text{Assets}}{\\text{Equity}}}_{\\text{EM}}, \\qquad \\text{Inv TO} = \\frac{\\text{Sales}}{\\text{Inventories}}',
      note: 'Notice Sales and Assets cancel into NI / Equity = ROA × EM! Feeds Mod 4/5 g = ROE × b',
    },
    {
      label: 'Enterprise Value Multiple (Ch 4 · Edelman & TripleJ)',
      latex: '\\text{EV} = \\text{MV Equity} + \\text{Total Debt} - \\text{Cash}, \\qquad \\text{EV/EBITDA} = \\frac{\\text{EV}}{\\text{EBITDA}}',
      note: 'Reused directly in Module 6 Corporate Valuation to solve share price from EV!',
    },
  ],
  mentalModelTitle: '15e Ch 3–4 Foundations Bridge (Tax, NOWC, FCF & Ratios)',
  mentalModelPoints: [
    {
      title: '1. Progressive Corporate Taxes, 70% Exclusion & 2-Yr / 20-Yr NOL (Table 3.8)',
      detail:
        '15e uses progressive federal brackets starting at 15% (to $50k), 25%, 34%, 39% ($100k–$335k bubble), 34%, 35%, 38% ($15M–$18.33M), and 35% above $18.333M (~40% with state taxes). Corporations receive 100% interest deductibility, exclude 70% of dividends received (12% effective tax at T = 40%), and carry operating losses back 2 years / forward 20 years.',
    },
    {
      title: '2. Cash & Notes Payable in NOWC + Why AP & Accruals Stay Out of WACC',
      detail:
        'In NOWC = Op CA - (AP + Accruals), NEVER subtract Short-Term Notes Payable (it is investor-supplied debt!). For Cash: Allied & Powell Panther (3-17) treat all cash as operating ("no excess cash"), whereas Arlington (3-14) treats cash as "excess cash" and excludes it. In FCF = OCF - Gross CapEx - ΔNOWC, because Gross CapEx = ΔNFA + Depr, Depreciation cancels cleanly into NOPAT - ΔNFA - ΔNOWC!',
    },
    {
      title: '3. Chapter 4 Ratio Conventions, DuPont ROE & EV/EBITDA',
      detail:
        '15e Chapter 4 defines Inventory Turnover = Sales / Inventories (confirming Problem 4-22 & Allied 4.9x), NOT COGS / Inventories. Mastering DuPont ROE and EV/EBITDA here directly unlocks Sustainable Growth g = ROE × (1 − Payout) in Modules 4–5 and Enterprise Multiples in Module 6.',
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
        {
          symbol: 'T_marg',
          fullForm: 'Marginal Tax Rate',
          meaning: 'Tax percentage paid on the NEXT dollar of taxable income — always used in WACC debt tax shields and new project decisions.',
        },
        {
          symbol: 'T_avg',
          fullForm: 'Average Tax Rate',
          meaning: 'Total tax bill divided by total taxable income (strictly below T_marg under progressive brackets until top flat tier).',
          formula: 'T_avg = Total Tax / Taxable Income',
        },
        {
          symbol: 'Base Tax & Bracket Floor',
          fullForm: 'Cumulative Tax & Income Threshold',
          meaning: 'Total tax already paid on all lower brackets up to Bracket Floor; only dollars above Bracket Floor pay T_marg.',
        },
        {
          symbol: 'r_d(1 − T)',
          fullForm: 'After-Tax Cost of Debt',
          meaning: 'Effective cost of bond interest after deducting interest expense against taxable income at marginal rate T.',
        },
      ],
      deepExplanation: [
        'Under progressive brackets, climbing into a 33% or 39% bracket NEVER causes existing lower dollars of income to be re-taxed at the higher rate; only income above the bracket cutoff is taxed at that marginal percentage.',
        'Because corporate interest expense is 100% deductible against marginal taxable income while dividends are paid after tax, capital budgeting and WACC decisions always use the MARGINAL tax rate (typically 40% federal + state in 15e).',
      ],
      walkthrough: {
        title: 'Married Joint Progressive Tax Calculation (Problem 3-8 · Britton Couple)',
        sourceRef: 'Brigham & Houston 15e · Table 3.6 & Problem 3-8 (App. B Verified)',
        scenario:
          'Susan and Stan Britton are a married couple who file a joint income tax return, where the tax rates are based on the tax tables presented in the chapter. Assume that their taxable income this year was $375,000. Under Table 3.6, income from $233,350 to $416,700 pays a base tax of $52,222.50 plus 33% on the excess over $233,350. (a) What is their federal tax liability? (b) What is their marginal tax rate? (c) What is their average tax rate?',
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
              label: 'Part A1: Corporate Federal Tax on $200,000 (Table 3.8 Bracket)',
              detail: 'The $100,000–$335,000 bracket pays $22,250 base tax plus 39% on income above $100,000. Excess = $200,000 − $100,000 = $100,000 → 0.39 × $100,000 = $39,000. Add base tax.',
              formulaLatex: '\\text{Tax} = \\$22,250 + 0.39(\\$200,000 - \\$100,000) = \\$22,250 + \\$39,000 = \\$61,250',
              result: '$61,250',
            },
            {
              label: 'Part A2: Corporate Average Tax Rate (%)',
              detail: 'Divide total corporate tax ($61,250) by total taxable income ($200,000) = 0.30625 = 30.63% (lower than the 39% marginal bracket rate).',
              formulaLatex: 'T_{\\text{avg}} = \\frac{\\$61,250}{\\$200,000} = 30.625\\% \\approx 30.63\\%',
              result: '30.63%',
            },
            {
              label: 'Part B1: Brittons’ Federal Tax Liability (Table 3.6)',
              detail: 'Excess above $233,350 = $375,000 − $233,350 = $141,650. Marginal tax = 0.33 × $141,650 = $46,744.50. Add base tax $52,222.50.',
              formulaLatex: '\\text{Tax} = \\$52,222.50 + 0.33(\\$375,000 - \\$233,350) = \\$52,222.50 + \\$46,744.50 = \\$98,967',
              result: '$98,967',
            },
            {
              label: 'Part B2: Brittons’ Average Tax Rate (%)',
              detail: 'Divide total tax ($98,967) by taxable income ($375,000) = 0.263912 = 26.39%.',
              formulaLatex: 'T_{\\text{avg}} = \\frac{\\$98,967}{\\$375,000} = 26.39\\%',
              result: '26.39%',
            },
          ],
        },
      },
    },
    {
      id: 'tcja-c2',
      number: '02',
      title: '70% Dividend Exclusion & 2-Yr Carryback / 20-Yr Carryforward Net Operating Loss (NOL) (Sec. 3-5)',
      subtitle: 'Preventing triple taxation on corporate stock holdings and recovering tax refunds.',
      intuition: [
        'When Corporation A owns <20% of Corporation B’s common or preferred stock, 15e Sec. 3-5 specifies that **70% of dividends received is EXCLUDED from taxable income**—only the remaining 30% is taxed! At a 40% combined corporate tax rate, dividends received face an effective tax rate of only (0.30)(40%) = **12%**, letting firms keep 88 cents on the dollar vs. 60 cents on bond interest!',
        'For Net Operating Losses (NOLs), 15e teaches the classic **2-Year Carryback, 20-Year Carryforward** rule: apply a current loss backward up to 2 years first to generate an immediate IRS cash refund of taxes paid in those profitable years, then carry any leftover loss forward up to 20 years (offsetting 100% of future taxable income).',
      ],
      formulaLatex: '\\text{AT Div}_{\\text{corp}} = \\text{Div}(1 - 0.30T), \\qquad \\text{NOL Rule} = \\text{2-Yr Carryback / 20-Yr Carryforward}',
      formulaNote: 'Brigham & Houston 15e Section 3-5 Corporate Dividend Exclusion & NOL Treatment',
      symbolLegend: [
        {
          symbol: 'Div',
          fullForm: 'Intercorporate Dividends Received',
          meaning: 'Preferred or common dividends received by one corporation from an <20%-owned stake in another firm.',
        },
        {
          symbol: '0.30T',
          fullForm: 'Effective Tax Rate on Dividends Received',
          meaning: 'Because 70% of intercorporate dividends is excluded, only 30% is taxed at corporate rate T (= 12% when T = 40%).',
          formula: 'AT Div_corp = Div(1 − 0.30T)',
        },
        {
          symbol: 'AT Div_corp',
          fullForm: 'After-Tax Corporate Dividend Kept',
          meaning: 'Net cash retained by the receiving corporation after the 12% effective tax (vs. 40% tax on bond interest).',
        },
        {
          symbol: 'NOL',
          fullForm: 'Net Operating Loss',
          meaning: 'Negative taxable income in a loss year — under 15e, carried back 2 prior profitable years for an immediate IRS cash refund, then forward up to 20 years.',
        },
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
              label: 'Part A: Combined After-Tax Bond Interest + Corporate Dividend Income',
              detail: 'Bond interest has 0% exclusion → taxed at full 40%: $25,000 × (1 − 0.40) = $15,000. Intercorporate dividends exclude 70% (30% taxable) → effective tax = 0.30 × 40% = 12%: $25,000 × (1 − 0.12) = $22,000. Sum both after-tax amounts.',
              formulaLatex: '\\text{AT Total} = \\$25,000(0.60) + \\$25,000(0.88) = \\$15,000 + \\$22,000 = \\$37,000',
              result: '$37,000',
            },
            {
              label: 'Part B1: Immediate 2-Year NOL Carryback Cash Refund ($M)',
              detail: 'Under 15e’s 2-year carryback rule, carry the −$7.0M Net Operating Loss (NOL) back against Year −2 ($2.0M) and Year −1 ($3.0M) = $5.0M total prior taxable income. At T = 40%, IRS refunds 40% × $5.0M.',
              formulaLatex: '\\text{Refund} = 0.40 \\times (\\$2.0\\text{M} + \\$3.0\\text{M}) = 0.40 \\times \\$5.0\\text{M} = \\$2.00\\text{M}',
              result: '$2.00M',
            },
            {
              label: 'Part B2: Remaining NOL Carried Forward ($M)',
              detail: 'Subtract the $5.0M absorbed by the 2-year carryback from the $7.0M loss → $2.0M carries forward up to 20 years.',
              formulaLatex: '\\text{Carryforward} = \\$7.0\\text{M} - \\$5.0\\text{M} = \\$2.00\\text{M}',
              result: '$2.00M',
            },
          ],
        },
      },
    },
    {
      id: 'tcja-c3',
      number: '03',
      title: 'Net Operating Working Capital (NOWC), GAAP NWC & Operating vs. Excess Cash Rule (Ch 3 Eq. 3.1)',
      subtitle: 'Separating free spontaneous credit (AP & Accruals) from Notes Payable and excess cash.',
      intuition: [
        'Net Operating Working Capital (NOWC = Operating Current Assets - Operating Current Liabilities) differs from accounting Net Working Capital (NWC = CA - CL) in TWO places that decide exam points: (1) Notes Payable (interest-bearing bank loans) is EXCLUDED from Operating Current Liabilities—only Accounts Payable and Accruals count! (2) Check the Cash line wording!',
        'When the problem states "all cash is needed for operations" or "no excess cash" (Allied Food Products, Ch 3 ST-2 Rattner, 3-17 Powell Panther), INCLUDE Cash in NOWC. When it states "all cash is excess cash not needed for operations" (3-14 Arlington), EXCLUDE Cash from NOWC!',
      ],
      formulaLatex: '\\text{NOWC} = \\text{Operating CA} - (\\text{Accounts Payable} + \\text{Accruals})',
      formulaNote: 'Brigham & Houston 15e Equation 3.1 (Exclude short-term Notes Payable & Excess Cash)',
      symbolLegend: [
        {
          symbol: 'NOWC',
          fullForm: 'Net Operating Working Capital',
          meaning: 'Investor-funded short-term operating capital: excludes short-term Notes Payable and any Excess Cash.',
          formula: 'NOWC = Operating CA − (AP + Accruals)',
        },
        {
          symbol: 'Operating CA',
          fullForm: 'Operating Current Assets',
          meaning: 'Accounts Receivable + Inventories + Operating Cash (EXCLUDE Cash if the problem marks it "excess cash"!).',
        },
        {
          symbol: 'AP + Accruals',
          fullForm: 'Spontaneous Operating Current Liabilities',
          meaning: 'Accounts Payable (AP) and Accruals — free vendor/employee credit subtracted inside NOWC. Never include Notes Payable!',
        },
        {
          symbol: 'NWC (GAAP)',
          fullForm: 'Accounting Net Working Capital',
          meaning: 'Total Current Assets minus Total Current Liabilities (includes Notes Payable, unlike NOWC).',
        },
        {
          symbol: 'ΔNOWC',
          fullForm: 'Change in Net Operating Working Capital',
          meaning: 'Year-over-year increase in NOWC (NOWC_t − NOWC_{t−1}), which consumes cash inside Free Cash Flow.',
        },
      ],
      deepExplanation: [
        'Short-term Notes Payable represents investor-supplied debt financing rather than free supplier credit, so subtracting it inside NOWC would contaminate operating cash flow with financing flows.',
        'Always read the problem’s cash assumption carefully: in Allied and Powell Panther (3-17) cash belongs inside operating working capital; in Arlington (3-14) all cash is explicitly surplus nonoperating cash and stays out of NOWC.',
      ],
      walkthrough: {
        title: 'NOWC vs. GAAP NWC (Ch 3 ST-2 · Rattner Robotics)',
        sourceRef: 'Brigham & Houston 15e · Ch 3 ST-2 (App. A Verified)',
        scenario:
          'Last year Rattner Robotics had $5 million in operating income (EBIT). Its depreciation expense was $1 million, its interest expense was $1 million, and its corporate tax rate was 40%. At year-end, it had $14 million in operating current assets, $3 million in accounts payable, $1 million in accruals, $2 million in notes payable, and $15 million in net plant and equipment. Assume Rattner has no excess cash and no preferred stock. Find (b) its net operating working capital (NOWC) and (c) its net working capital (NWC).',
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
            'Problem 3-14(a) (Free Cash Flow): Arlington Corporation’s financial statements (in millions of dollars, or $ exact if unscaled) are provided below. What was net operating working capital (NOWC) for 2017 and 2018, and the change ΔNOWC? Assume that all cash is excess cash; i.e., this cash is not needed for operating purposes.',
          givenTable: {
            headers: ['Account', '2018', '2017'],
            rows: [
              ['Cash and equivalents', '$15,000', '$14,000'],
              ['Accounts receivable', '$35,000', '$30,000'],
              ['Inventories', '$33,320', '$27,000'],
              ['Total current assets', '$83,320', '$71,000'],
              ['Net plant and equipment', '$48,000', '$46,000'],
              ['Accounts payable', '$10,100', '$9,000'],
              ['Accruals', '$8,000', '$6,000'],
              ['Notes payable', '$7,000', '$5,050'],
            ],
          },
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
              label: 'Part a: Arlington 2017 Net Operating Working Capital (NOWC)',
              detail: 'Exclude both Excess Cash ($14,000) and Notes Payable ($5,050). Operating CA = AR ($30,000) + Inventories ($27,000) = $57,000. Operating CL = AP ($9,000) + Accruals ($6,000) = $15,000.',
              formulaLatex: '\\text{NOWC}_{2017} = (\\$30,000 + \\$27,000) - (\\$9,000 + \\$6,000) = \\$57,000 - \\$15,000 = \\$42,000',
              result: '$42,000',
            },
            {
              label: 'Part b: Arlington 2018 Net Operating Working Capital (NOWC)',
              detail: 'Exclude Excess Cash ($15,000) and Notes Payable ($7,000). Operating CA = $35,000 + $33,320 = $68,320. Operating CL = $10,100 + $8,000 = $18,100.',
              formulaLatex: '\\text{NOWC}_{2018} = (\\$35,000 + \\$33,320) - (\\$10,100 + \\$8,000) = \\$68,320 - \\$18,100 = \\$50,220',
              result: '$50,220',
            },
            {
              label: 'Part c: Change in NOWC (ΔNOWC)',
              detail: 'Subtract 2017 NOWC ($42,000) from 2018 NOWC ($50,220).',
              formulaLatex: '\\Delta\\text{NOWC} = \\$50,220 - \\$42,000 = \\$8,220',
              result: '$8,220',
            },
          ],
        },
      },
    },
    {
      id: 'tcja-c4',
      number: '04',
      title: 'NOPAT, Free Cash Flow (FCF, Eq. 3.3), ROIC, EVA & MVA (Sec. 3-4)',
      subtitle: 'Measuring true cash generation and economic value created above WACC.',
      intuition: [
        'Free Cash Flow (FCF) measures after-tax operating cash remaining AFTER funding necessary net fixed assets and NOWC: FCF = EBIT(1 - T) - ΔTotal Net Operating Capital = EBIT(1 - T) - ΔNOWC - ΔNet Fixed Assets. Notice Depreciation cancels out when using ΔNFA because Gross CapEx = ΔNFA + Depr!',
        'Economic Value Added (EVA) checks single-year economic profit after charging investors’ required after-tax cost of capital (WACC, derived in Module 5; given directly as a % in Ch 3 problems) on Total Invested Capital: EVA = EBIT(1 - T) - Capital × WACC. Market Value Added (MVA) measures cumulative stock market wealth above contributed book equity: MVA = (Shares × P_0) - Book Equity.',
      ],
      formulaLatex: '\\text{FCF} = \\text{EBIT}(1 - T) - (\\Delta\\text{NOWC} + \\Delta\\text{NFA}), \\qquad \\text{EVA} = \\text{EBIT}(1 - T) - (\\text{Capital})(\\text{WACC})',
      formulaNote: 'Brigham & Houston 15e Equations 3.2–3.6 (NOPAT, FCF, ROIC, EVA & MVA)',
      symbolLegend: [
        {
          symbol: 'EBIT & T',
          fullForm: 'Earnings Before Interest & Taxes and Tax Rate',
          meaning: 'Operating profit (EBIT) before financing interest, taxed at marginal corporate rate T.',
        },
        {
          symbol: 'NOPAT',
          fullForm: 'Net Operating Profit After Taxes',
          meaning: 'After-tax operating profit the firm would earn with zero debt, isolating core operating performance.',
          formula: 'NOPAT = EBIT(1 − T)',
        },
        {
          symbol: 'ΔNOWC + ΔNFA',
          fullForm: 'Net Investment in Operating Capital',
          meaning: 'Sum of change in Net Operating Working Capital (ΔNOWC) and change in Net Fixed Assets (ΔNFA = Net Plant & Equipment change).',
        },
        {
          symbol: 'FCF',
          fullForm: 'Free Cash Flow',
          meaning: 'Actual operating cash flow available to repay debt, pay dividends, or repurchase stock after funding growth investments.',
          formula: 'FCF = NOPAT − (ΔNOWC + ΔNFA)',
        },
        {
          symbol: 'WACC & Capital',
          fullForm: 'After-Tax Cost of Capital & Total Invested Capital',
          meaning: 'Invested Capital = Notes Payable + Long-Term Debt + Preferred + Common Equity; WACC is the % annual charge on that capital.',
        },
        {
          symbol: 'EVA',
          fullForm: 'Economic Value Added',
          meaning: 'Single-year economic profit above the full dollar cost of all invested capital.',
          formula: 'EVA = NOPAT − (Capital × WACC)',
        },
        {
          symbol: 'MVA',
          fullForm: 'Market Value Added',
          meaning: 'Cumulative shareholder wealth created above book equity contributed: (Shares × Stock Price) − Book Common Equity.',
        },
        {
          symbol: 'ROIC',
          fullForm: 'Return on Invested Capital',
          meaning: 'Operating return percentage (= NOPAT / Total Invested Capital); firm creates value when ROIC > WACC.',
        },
      ],
      deepExplanation: [
        'While Net Income mixes in interest deductions and noncash depreciation, FCF isolates the exact pre-financing operating cash flow available to repay debt, pay dividends, buy back stock, or acquire marketable securities.',
        'Notice why EVA aligns management incentives with stockholders: positive accounting net income can still destroy economic value if NOPAT fails to exceed the dollar capital charge Capital × WACC.',
      ],
      walkthrough: {
        title: 'Operating Cash Flow, FCF, EVA & MVA (Ch 3 ST-2 · Rattner Robotics)',
        sourceRef: 'Brigham & Houston 15e · Ch 3 ST-2 (App. A Verified)',
        scenario:
          'Continuing Ch 3 ST-2 (Rattner Robotics): Rattner had $12 million in net plant and equipment the prior year, and its net operating working capital has remained constant over time ($10M). It had 500,000 common shares ($5M common stock), prior retained earnings of $11.2M, net income of $2.4M, and paid dividends of $1.2M (Ending Common Equity = $17.4M; Total Invested Capital = $25M). If the stock price at year-end is $52 and after-tax cost of capital is 9%, what are (d) FCF, (f) MVA, and (g) EVA?',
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
            'Problem 3-7 (EVA): Barton Industries has operating income for the year of $3,500,000 and a 36% tax rate. Its total invested capital is $20,000,000 and its after-tax percentage cost of capital is 8%. What is the firm’s EVA?\n\nProblem 3-14(b, d, e) (Arlington Corporation): Continuing Problem 3-14 (from section 03 above, where ΔNOWC = $8,220), Arlington’s 2018 Income Statement reports EBIT = $44,000 (Sales $210,000, Operating costs excl. D&A $160,000, D&A $6,000), Interest = $5,350, Taxes (40%) = $15,460, Net income = $23,190; Balance Sheet shows Notes payable = $7,000, Long-term bonds = $20,000, Common equity = $86,220 (4,000 shares), and Net plant & equipment rose from $46,000 to $48,000. Assume its after-tax cost of capital is 10% and stock price at December 31, 2018 was $25. What was Arlington’s (b) 2018 free cash flow, (d) 2018 EVA, and (e) year-end 2018 MVA?',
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
              label: 'Part A (3-7): Barton Industries Economic Value Added (EVA)',
              detail: 'Compute NOPAT = EBIT × (1 − T) = $3,500,000 × (1 − 0.36) = $2,240,000. Compute capital charge = $20,000,000 × 8% = $1,600,000. Subtract capital charge from NOPAT.',
              formulaLatex: '\\text{EVA} = \\$3,500,000(0.64) - \\$20,000,000(0.08) = \\$2,240,000 - \\$1,600,000 = \\$640,000',
              result: '$640,000',
            },
            {
              label: 'Part B1 (3-14b): Arlington 2018 Free Cash Flow (FCF)',
              detail: 'Compute NOPAT = $44,000 × (1 − 0.40) = $26,400. Net Fixed Assets increased by ΔNFA = $48,000 − $46,000 = $2,000, and ΔNOWC = $8,220. Subtract ΔNOWC + ΔNFA = $10,220 from NOPAT.',
              formulaLatex: '\\text{FCF} = \\$44,000(0.60) - (\\$8,220 + \\$2,000) = \\$26,400 - \\$10,220 = \\$16,180',
              result: '$16,180',
            },
            {
              label: 'Part B2 (3-14d): Arlington 2018 Economic Value Added (EVA)',
              detail: 'Total Invested Capital = Notes Payable ($7,000) + Long-Term Bonds ($20,000) + Common Equity ($86,220) = $113,220. Capital charge at 10% = $11,322. Subtract from NOPAT ($26,400).',
              formulaLatex: '\\text{EVA} = \\$26,400 - (\\$113,220 \\times 0.10) = \\$26,400 - \\$11,322 = \\$15,078',
              result: '$15,078',
            },
            {
              label: 'Part B3 (3-14e): Arlington Year-End 2018 Market Value Added (MVA)',
              detail: 'Market Value of Equity = 4,000 shares × $25/share = $100,000. Subtract Book Common Equity ($86,220).',
              formulaLatex: '\\text{MVA} = (4,000 \\times \\$25) - \\$86,220 = \\$100,000 - \\$86,220 = \\$13,780',
              result: '$13,780',
            },
          ],
        },
      },
    },
    {
      id: 'tcja-c5',
      number: '05',
      title: '15e Financial Ratios (Sales/Inv), DuPont ROE & EV/EBITDA Multiples (Ch 4)',
      subtitle: 'Chapter 4 turnover conventions, DuPont ROE decomposition, and Enterprise Value multiples.',
      intuition: [
        'Pay special attention to 15e Chapter 4’s textbook formula for **Inventory Turnover = Sales / Inventories** (e.g., Allied: $3,000 / $615 = 4.9x, and Problem 4-22: Inv = Sales / 5.0 = $90,000)—it uses **Sales**, NOT Cost of Goods Sold!',
        'Master **DuPont ROE = (NI / Sales) × (Sales / TA) × (TA / Equity)** (which feeds sustainable dividend growth g = ROE × b in Modules 4 & 5) and **EV / EBITDA = (Equity MV + Total Debt - Cash) / EBITDA** (which directly powers Enterprise Valuation in Module 6!).',
      ],
      formulaLatex: '\\text{Inv TO}_{15e} = \\frac{\\text{Sales}}{\\text{Inventories}}, \\qquad \\text{ROE} = \\text{PM} \\times \\text{TAT} \\times \\text{EM}, \\qquad \\text{EV} = \\text{MV}_{\\text{Eq}} + \\text{Debt} - \\text{Cash}',
      formulaNote: 'Brigham & Houston 15e Chapter 4 Ratios, DuPont Eq. 4.1 & EV/EBITDA',
      symbolLegend: [
        {
          symbol: 'Inv TO_15e',
          fullForm: 'Inventory Turnover (15e Definition)',
          meaning: '15e Chapter 4 divides Sales (NOT COGS!) by Inventories — watch this in balance-sheet puzzle problems!',
          formula: 'Inv TO = Sales / Inventories',
        },
        {
          symbol: 'ROE',
          fullForm: 'Return on Equity',
          meaning: 'Net Income divided by Common Equity, decomposed by DuPont into Profitability × Efficiency × Leverage.',
          formula: 'ROE = PM × TAT × EM',
        },
        {
          symbol: 'PM, TAT, EM',
          fullForm: 'Profit Margin, Total Assets Turnover & Equity Multiplier',
          meaning: 'PM = NI/Sales; TAT = Sales/Total Assets; EM = Total Assets/Common Equity (PM × TAT = ROA).',
        },
        {
          symbol: 'ROA & BEP',
          fullForm: 'Return on Assets & Basic Earning Power',
          meaning: 'ROA = NI / Total Assets; BEP = EBIT / Total Assets (raw operating earning power before debt & taxes).',
        },
        {
          symbol: 'EV & EBITDA',
          fullForm: 'Enterprise Value & Earnings Before Interest, Taxes, D&A',
          meaning: 'EV = Equity Market Cap (MV_Eq) + Total Debt (Notes + LT Debt) − Cash; EV/EBITDA values the whole operating business.',
        },
        {
          symbol: 'M/B & P/E',
          fullForm: 'Market-to-Book & Price-to-Earnings Ratios',
          meaning: 'M/B = Market Price / Book Value per Share; P/E = Market Price / Earnings Per Share (EPS).',
        },
      ],
      deepExplanation: [
        'Breaking ROE into Profit Margin × Total Assets Turnover × Equity Multiplier reveals whether strong shareholder returns stem from operational profitability, efficient asset velocity, or financial leverage.',
        'Enterprise Value (EV) sums Market Cap + Total Debt and subtracts Cash & Equivalents—measuring what an acquirer pays to buy the operating business debt-free.',
      ],
      walkthrough: {
        title: 'DuPont & Enterprise Value Multiples (Problems 4-3 & 4-4 · Henderson & Edelman)',
        sourceRef: 'Brigham & Houston 15e · Problems 4-3 & 4-4 (App. B Verified)',
        scenario:
          'Problem 4-3 (DuPont Analysis): Henderson’s Hardware has an ROA of 11%, a 6% profit margin, and an ROE of 23%. What is its total assets turnover? What is its equity multiplier?\n\nProblem 4-4 (Market/Book and EV/EBITDA Ratios): Edelman Engines has $17 billion in total assets—of which cash and equivalents total $100 million. Its balance sheet shows $1.7 billion in current liabilities—of which the notes payable balance totals $1 billion. The firm also has $10.2 billion in long-term debt and $5.1 billion in common equity. It has 300 million shares of common stock outstanding, and its stock price is $20 per share. The firm’s EBITDA totals $1.368 billion. Assume the firm’s debt is priced at par, so the market value of its debt equals its book value. What are Edelman’s market/book and its EV/EBITDA ratios?',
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
        trap: 'Using COGS/Inventories instead of Sales/Inventories in Ch 4 problems, or omitting Notes Payable from Total Debt in EV',
        whyWrong: 'In Problem 4-22, dividing COGS by 5x yields the wrong Inventory and Cash lines; in Problem 4-4, Total Debt includes BOTH Notes Payable ($1.0B) and Long-Term Debt ($10.2B)!',
        howToAvoid: 'Write Inv TO = Sales / Inv (15e Ch 4) and Total Debt = Notes Payable + Long-Term Debt!',
      },
      practice: {
        mcq: {
          id: 'tcja_c5_mcq',
          question:
            'In 15e Chapter 4, which statement about Inventory Turnover and the DuPont ROE equation is 100% accurate?',
          options: [
            '15e defines Inventory Turnover = Sales / Inventories (not COGS), and DuPont ROE = Profit Margin × Total Assets Turnover × Equity Multiplier',
            '15e defines Inventory Turnover = COGS / Inventories, and DuPont ROE adds Equity Multiplier to ROA',
            'EV / EBITDA ignores short-term Notes Payable and adds Cash to Total Debt',
            'Return on Assets (ROA) equals Profit Margin divided by Total Assets Turnover',
          ],
          correctIndex: 0,
          explanation:
            '15e Chapter 4 explicitly uses Sales / Inventories (confirming Allied 4.9x & Problem 4-22) and decomposes ROE into PM × TAT × EM.',
        },
        numerical: {
          id: 'tcja_c5_num',
          title: 'Problems 4-8 & 4-14 · DuPont ROE & Capital-Structure Net Income',
          sourceRef: '15e Problems 4-8 & 4-14 (App. B Verified)',
          difficulty: 'Exam Level',
          marks: 8,
          prompt:
            'Problem 4-8 (DuPont and Net Income): Precious Metal Mining has $17 million in sales, its ROE is 17%, and its total assets turnover is 3.2×. Common equity on the firm’s balance sheet is 50% of its total assets. What is its net income?\n\nProblem 4-14 (Return on Equity): Pacific Packaging’s ROE last year was only 5%, but its management has developed a new operating plan that calls for a debt-to-capital ratio of 40%, which will result in annual interest charges of $561,000. The firm has no plans to use preferred stock and total assets equal total invested capital. Management projects an EBIT of $1,258,000 on sales of $17,000,000, and it expects to have a total assets turnover ratio of 2.1. Under these conditions, the tax rate will be 35%. If the changes are made, what will be the company’s return on equity?',
          parts: [
            { id: 'pm_ni', label: 'A. Precious Metal Net Income ($)', unit: '$', expected: 451562.5, tolerance: 50, decimals: 2 },
            { id: 'pac_roe', label: 'B. Pacific Packaging ROE (%)', unit: '%', expected: 9.33, tolerance: 0.05, decimals: 2 },
          ],
          hints: [
            '4-8: Assets = $17M / 3.2 = $5.3125M → Equity = 0.50 × Assets = $2.65625M → NI = 0.17 × Equity.',
            '4-14: Assets = Capital = 17M/2.1 = $8,095,238 → Equity = 0.60 × Capital = $4,857,143; NI = (1,258k - 561k)(0.65).',
          ],
          solutionSteps: [
            {
              label: 'Part A (4-8): Precious Metal Mining Net Income ($)',
              detail: 'Find Total Assets = Sales / Total Assets Turnover = $17,000,000 / 3.2 = $5,312,500. Common Equity is 50% of Total Assets = 0.50 × $5,312,500 = $2,656,250. Multiply Common Equity by ROE (17%) to get Net Income.',
              formulaLatex: '\\text{Equity} = 0.50\\left(\\frac{\\$17,000,000}{3.2}\\right) = \\$2,656,250 \\implies \\text{NI} = 0.17(\\$2,656,250) = \\$451,562.50',
              result: '$451,562.50',
            },
            {
              label: 'Part B (4-14): Pacific Packaging New Return on Equity (ROE %)',
              detail: 'Total Assets = Invested Capital = Sales / TAT = $17,000,000 / 2.1 = $8,095,238.10. With 40% debt and 60% equity, Common Equity = 0.60 × $8,095,238.10 = $4,857,142.86. Compute Net Income = (EBIT − Interest)(1 − T) = ($1,258,000 − $561,000)(1 − 0.35) = $697,000(0.65) = $453,050. Divide NI by Common Equity.',
              formulaLatex: '\\text{ROE} = \\frac{(\\$1,258,000 - \\$561,000)(1 - 0.35)}{0.60(\\$17,000,000 / 2.1)} = \\frac{\\$453,050}{\\$4,857,143} = 9.33\\%',
              result: '9.33%',
            },
          ],
        },
      },
    },
  ],
  comparisonTable: {
    title: 'Brigham & Houston 15e Ch 3–4 Tax, FCF & Ratio Rules Summary',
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
        feature: 'EV / EBITDA Total Debt',
        columns: ['MV Equity + Notes + LT Debt − Cash', 'Forgetting short-term Notes Payable in Total Debt'],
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
      title: 'Trap #2: Misapplying the 70% Dividend Exclusion or Using COGS in Inventory Turnover',
      summary:
        'Using 40% tax on dividend income received, OR dividing COGS by Inventories instead of Sales / Inventories in Ch 4.',
      whyItFails:
        'Corporations exclude 70% of dividends (<20% stake → only 12% eff tax at T = 40%), and 15e Ch 4 defines Inventory Turnover as Sales / Inventories.',
      fixSummary:
        'AT Div = Div × (1 - 0.30T); Inv TO (15e Ch 4) = Sales / Inventories.',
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
          label: 'Step 1: Net Income (NI)',
          detail: 'Subtract Interest ($1.0M) from EBIT ($5.0M) to get Earnings Before Taxes (EBT) = $4.0M. Multiply by (1 − T) = 0.60.',
          formulaLatex: '\\text{NI} = (\\$5.0\\text{M} - \\$1.0\\text{M})(1 - 0.40) = \\$2.40\\text{M}',
          result: '$2.40M',
        },
        {
          label: 'Step 2: Net Operating Working Capital (NOWC) vs. GAAP NWC',
          detail: 'Exclude $2.0M Notes Payable from NOWC: Operating CA ($14.0M) − (AP $3.0M + Accruals $1.0M) = $10.0M. GAAP NWC includes Notes Payable: $14.0M − $6.0M = $8.0M.',
          formulaLatex: '\\text{NOWC} = \\$14.0\\text{M} - (\\$3.0\\text{M} + \\$1.0\\text{M}) = \\$10.0\\text{M}',
          result: 'NOWC = $10.0M',
        },
        {
          label: 'Step 3: Free Cash Flow (FCF)',
          detail: 'NOPAT = EBIT(1 − T) = $5.0M(0.60) = $3.0M. Net Fixed Assets grew by ΔNFA = $15.0M − $12.0M = $3.0M and ΔNOWC = $0. Subtract $3.0M capital investment from $3.0M NOPAT.',
          formulaLatex: '\\text{FCF} = \\$3.0\\text{M} - (\\$0 + \\$3.0\\text{M}) = \\$0',
          result: '$0',
        },
        {
          label: 'Step 4: Ending Equity, Market Value Added (MVA) & Economic Value Added (EVA)',
          detail: 'Ending RE = $11.2M + $2.4M − $1.2M = $12.4M → Book Equity = $5.0M + $12.4M = $17.4M. MVA = (500k × $52) − $17.4M = $26.0M − $17.4M = $8.60M. Total Invested Capital = NOWC ($10M) + NFA ($15M) = $25.0M → EVA = $3.0M − $25.0M(0.09) = $0.75M.',
          formulaLatex: '\\text{MVA} = \\$8.60\\text{M}, \\qquad \\text{EVA} = \\$3.00\\text{M} - \\$2.25\\text{M} = \\$0.75\\text{M}',
          result: 'MVA = $8.60M · EVA = $0.75M',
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
        'Problem 3-17 (Free Cash Flow): Financial information for Powell Panther Corporation is shown in the tables below.\na. What was net operating working capital for 2017 and 2018? Assume the firm has no excess cash.\nPlus calculate 2018 NOPAT and (b) 2018 free cash flow (in $ millions).',
      givenTable: {
        headers: ['Line Item', '2018', '2017'],
        rows: [
          ['Sales', '$1,200.0', '$1,000.0'],
          ['Operating costs excl. depreciation & amortization', '$1,020.0', '$850.0'],
          ['EBITDA', '$180.0', '$150.0'],
          ['Depreciation & amortization', '$30.0', '$25.0'],
          ['EBIT', '$150.0', '$125.0'],
          ['Cash and equivalents', '$12.0', '$10.0'],
          ['Accounts receivable', '$180.0', '$150.0'],
          ['Inventories', '$180.0', '$200.0'],
          ['Net plant and equipment', '$300.0', '$250.0'],
          ['Accounts payable', '$108.0', '$90.0'],
          ['Accruals', '$72.0', '$60.0'],
          ['Notes payable', '$67.0', '$51.5'],
        ],
      },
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
          label: 'Part a: Powell Panther 2017 NOWC (Operating Cash Included)',
          detail: 'Because there is "no excess cash", include Cash ($10.0M) in Operating Current Assets: $10.0M + $150.0M + $200.0M = $360.0M. Exclude Notes Payable ($51.5M) from Operating Current Liabilities: AP ($90.0M) + Accruals ($60.0M) = $150.0M.',
          formulaLatex: '\\text{NOWC}_{2017} = (10.0 + 150.0 + 200.0) - (90.0 + 60.0) = 360.0 - 150.0 = \\$210.0\\text{M}',
          result: '$210.0M',
        },
        {
          label: 'Part b: Powell Panther 2018 NOWC (Operating Cash Included)',
          detail: 'Operating CA = Cash ($12.0M) + AR ($180.0M) + Inv ($180.0M) = $372.0M. Exclude Notes Payable ($67.0M): Operating CL = AP ($108.0M) + Accruals ($72.0M) = $180.0M.',
          formulaLatex: '\\text{NOWC}_{2018} = (12.0 + 180.0 + 180.0) - (108.0 + 72.0) = 372.0 - 180.0 = \\$192.0\\text{M}',
          result: '$192.0M',
        },
        {
          label: 'Part c: Powell Panther 2018 NOPAT (T = 40%)',
          detail: 'Multiply 2018 EBIT ($150.0M) by (1 − T) = (1 − 0.40) = 0.60.',
          formulaLatex: '\\text{NOPAT}_{2018} = \\$150.0\\text{M}(1 - 0.40) = \\$90.0\\text{M}',
          result: '$90.0M',
        },
        {
          label: 'Part d: Powell Panther 2018 Free Cash Flow (FCF)',
          detail: 'Compute ΔNOWC = $192.0M − $210.0M = −$18.0M (cash freed up!) and ΔNFA = $300.0M − $250.0M = +$50.0M. Net Operating Capital change = −$18.0M + $50.0M = +$32.0M. Subtract from NOPAT ($90.0M).',
          formulaLatex: '\\text{FCF}_{2018} = \\$90.0\\text{M} - (-\\$18.0\\text{M} + \\$50.0\\text{M}) = \\$90.0\\text{M} - \\$32.0\\text{M} = \\$58.0\\text{M}',
          result: '$58.0M',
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
        'Ch 4 ST-3 (Ratio Analysis): The following data apply to A.L. Kaiser & Company (millions of dollars): Cash and equivalents = $100.00, Fixed assets = $283.50, Sales = $1,000.00, Net income = $50.00, Current liabilities = $105.50, Notes payable to bank = $20.00, Current ratio = 3.00×, DSO (365-day year) = 40.55 days, ROE = 12.00%. Kaiser has no preferred stock—only common equity, current liabilities, and long-term debt. Find Kaiser’s (1) accounts receivable ($M), (4) ROA (%), and (7) long-term debt ($M).\n\nProblem 4-22 (Balance Sheet Analysis): Complete the balance sheet and sales information using the following financial data: Total assets = $300,000, Total assets turnover = 1.5×, Days sales outstanding (365-day year) = 36.5 days, Inventory turnover ratio = 5×, Fixed assets turnover = 3.0×, Current ratio = 2.0×, Gross profit margin = 25%. Enter Inventories ($) and Cash ($).',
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
          label: 'Part A1 (ST-3): Kaiser Accounts Receivable ($M)',
          detail: 'Apply DSO = AR / (Sales / 365) → AR = DSO × (Sales / 365) = 40.55 × ($1,000.0M / 365) = 40.55 × 2.739726 = $111.1M.',
          formulaLatex: '\\text{AR} = 40.55 \\times \\frac{\\$1,000.0\\text{M}}{365} = \\$111.1\\text{M}',
          result: '$111.1M',
        },
        {
          label: 'Part A2 (ST-3): Kaiser Return on Assets (ROA %)',
          detail: 'Current Assets = Current Ratio × Current Liabilities = 3.00 × $105.50M = $316.50M. Total Assets = Current Assets ($316.50M) + Fixed Assets ($283.50M) = $600.00M. Divide Net Income ($50.00M) by Total Assets.',
          formulaLatex: '\\text{TA} = 3.00(105.50) + 283.50 = \\$600.0\\text{M} \\implies \\text{ROA} = \\frac{\\$50.00\\text{M}}{\\$600.0\\text{M}} = 8.33\\%',
          result: '8.33%',
        },
        {
          label: 'Part A3 (ST-3): Kaiser Long-Term Debt ($M)',
          detail: 'Common Equity = Net Income / ROE = $50.00M / 0.12 = $416.67M. Total Assets ($600.00M) = Current Liabilities ($105.50M) + Long-Term Debt + Common Equity ($416.67M). Subtract CL and Equity from TA.',
          formulaLatex: '\\text{LT Debt} = \\$600.00\\text{M} - \\$105.50\\text{M} - \\$416.67\\text{M} = \\$77.83\\text{M}',
          result: '$77.83M',
        },
        {
          label: 'Part B1 (4-22): Inventories Using 15e Convention (Sales / Inventories)',
          detail: 'First find Sales = TAT × Total Assets = 1.5 × $300,000 = $450,000. Under Brigham & Houston 15e Chapter 4, Inventory Turnover = Sales / Inventories = 5×.',
          formulaLatex: '\\text{Sales} = 1.5(\\$300,000) = \\$450,000 \\implies \\text{Inv} = \\frac{\\$450,000}{5} = \\$90,000',
          result: '$90,000',
        },
        {
          label: 'Part B2 (4-22): Residual Cash Balance ($)',
          detail: 'Fixed Assets = Sales / FA Turnover = $450,000 / 3.0 = $150,000. Accounts Receivable = DSO × (Sales / 365) = 36.5 × ($450,000 / 365) = $45,000. Total Assets ($300,000) = Cash + AR ($45,000) + Inv ($90,000) + FA ($150,000).',
          formulaLatex: '\\text{Cash} = \\$300,000 - \\$45,000 - \\$90,000 - \\$150,000 = \\$15,000',
          result: '$15,000',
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
        'Problem 3-2 (Income Statement): Byron Books Inc. recently reported $13 million of net income. Its EBIT was $20.8 million, and its tax rate was 35%. What was its interest expense?\n\nProblem 3-3 (Income Statement): Patterson Brothers recently reported an EBITDA of $7.5 million and net income of $2.1 million. It had $2.0 million of interest expense, and its corporate tax rate was 30%. What was its charge for depreciation and amortization?\n\nProblem 3-5 (MVA): Harper Industries has $900 million of common equity on its balance sheet, its stock price is $80 per share, and its market value added (MVA) is $50 million. How many common shares are currently outstanding?\n\nProblem 3-6 (MVA): Over the years, Masterson Corporation’s stockholders have provided $34,000,000 of capital when they purchased new issues of stock and allowed management to retain some of the firm’s earnings. The firm now has 2,000,000 shares of common stock outstanding, and the shares sell at a price of $28 per share. How much value has Masterson’s management added to stockholder wealth over the years, that is, what is Masterson’s MVA?\n\nProblem 3-10 (Statement of Stockholders’ Equity): Electronics World Inc. paid out $22.4 million in total common dividends and reported $144.7 million of retained earnings at year-end. The prior year’s retained earnings were $95.5 million. What was the net income? Assume that all dividends declared were actually paid.',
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
          label: 'Part 3-2: Byron Books Interest Expense ($M)',
          detail: 'Work upward from Net Income ($13M) at T = 35%: EBT = NI / (1 − T) = $13M / 0.65 = $20.0M. Since EBT = EBIT − Interest, Interest = $20.8M − $20.0M.',
          formulaLatex: '\\text{EBT} = \\frac{\\$13.0\\text{M}}{1 - 0.35} = \\$20.0\\text{M} \\implies \\text{Int} = \\$20.8\\text{M} - \\$20.0\\text{M} = \\$0.80\\text{M}',
          result: '$0.80M',
        },
        {
          label: 'Part 3-3: Patterson Brothers Depreciation & Amortization ($M)',
          detail: 'Work upward from Net Income ($2.1M) at T = 30%: EBT = $2.1M / (1 − 0.30) = $3.0M. Add Interest ($2.0M) to get EBIT = $3.0M + $2.0M = $5.0M. Subtract EBIT from EBITDA ($7.5M).',
          formulaLatex: '\\text{EBIT} = \\frac{\\$2.1\\text{M}}{0.70} + \\$2.0\\text{M} = \\$5.0\\text{M} \\implies \\text{D\\&A} = \\$7.5\\text{M} - \\$5.0\\text{M} = \\$2.50\\text{M}',
          result: '$2.50M',
        },
        {
          label: 'Part 3-5: Harper Common Shares Outstanding (M)',
          detail: 'Market Value of Equity = Book Equity ($900M) + MVA ($50M) = $950M. Divide Market Cap ($950M) by share price ($80).',
          formulaLatex: '\\text{Shares} = \\frac{\\$900\\text{M} + \\$50\\text{M}}{\\$80} = \\frac{\\$950\\text{M}}{\\$80} = 11.875\\text{M} \\approx 11.88\\text{M}',
          result: '11.88 M sh',
        },
        {
          label: 'Part 3-6: Masterson Market Value Added (MVA $)',
          detail: 'Market Cap = 2,000,000 shares × $28/share = $56,000,000. Subtract total equity capital provided by shareholders ($34,000,000).',
          formulaLatex: '\\text{MVA} = (2,000,000 \\times \\$28) - \\$34,000,000 = \\$56,000,000 - \\$34,000,000 = \\$22,000,000',
          result: '$22,000,000',
        },
        {
          label: 'Part 3-10: Electronics World Net Income ($M)',
          detail: 'Apply Ending RE = Beginning RE + Net Income − Dividends → NI = (Ending RE − Beginning RE) + Dividends = ($144.7M − $95.5M) + $22.4M = $49.2M + $22.4M.',
          formulaLatex: '\\text{NI} = (\\$144.7\\text{M} - \\$95.5\\text{M}) + \\$22.4\\text{M} = \\$71.60\\text{M}',
          result: '$71.60M',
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
        'Problem 3-15 (Income Statement): Edmonds Industries is forecasting Sales = $10,000,000, Operating costs excl. D&A = $5,500,000, EBITDA = $4,500,000, D&A = $1,200,000, EBIT = $3,300,000, Interest = $500,000, Taxes (40%) = $1,120,000, and Net income = $1,680,000. The CEO would like to see higher sales and a forecasted net income of $2,100,000. Assume that operating costs (excluding depreciation and amortization) are 55% of sales and that depreciation and amortization and interest expenses will increase by 6%. The tax rate, which is 40%, will remain the same. What level of sales would generate $2,100,000 in net income?\n\nProblem 3-16 (Financial Statements): Davidson Corporation’s Dec 31, 2018 balance sheet shows Cash and equivalents = $15M, Retained earnings = $1,600M, Common stock (100M shares) = $260M, and Total current liabilities = $620M; its 2018 Income Statement shows Net income = $372M and Common dividends paid = $146M (no common stock was issued during 2018). Find Beginning (2017) Retained Earnings ($M) and (c) at the present time, how large a check could be written without it bouncing ($M)?',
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
          label: 'Part 3-15: Required Sales for $2,100,000 Net Income',
          detail: '1) Target EBT = $2,100,000 / (1 − 0.40) = $3,500,000. 2) Escalate D&A and Interest by 6%: New D&A = $1,200,000(1.06) = $1,272,000; New Interest = $500,000(1.06) = $530,000. 3) Required EBITDA = EBT + D&A + Int = $3,500,000 + $1,272,000 + $530,000 = $5,302,000. 4) Since operating costs = 55% of Sales, EBITDA = 45% of Sales → divide $5,302,000 by 0.45.',
          formulaLatex: '\\text{Sales} = \\frac{\\$3,500,000 + \\$1,272,000 + \\$530,000}{1 - 0.55} = \\frac{\\$5,302,000}{0.45} = \\$11,782,222',
          result: '$11,782,222',
        },
        {
          label: 'Part 3-16a: Beginning 2017 Retained Earnings ($M)',
          detail: 'Use Ending RE = Beginning RE + Net Income − Dividends → Beginning RE = $1,600M − ($372M − $146M) = $1,600M − $226M.',
          formulaLatex: 'RE_{2017} = \\$1,600\\text{M} - (\\$372\\text{M} - \\$146\\text{M}) = \\$1,374\\text{M}',
          result: '$1,374M',
        },
        {
          label: 'Part 3-16c: Maximum Check That Can Be Written Without Bouncing ($M)',
          detail: 'Checks clear against actual Cash & Equivalents ($15M), NOT Retained Earnings ($1,600M is an accumulated accounting equity balance already invested in assets).',
          formulaLatex: '\\text{Cash Available} = \\$15\\text{M}',
          result: '$15M',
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
        'Problem 4-5 (Price/Earnings Ratio): A company has an EPS of $2.40, a book value per share of $21.84, and a market/book ratio of 2.7×. What is its P/E ratio?\n\nProblem 4-6 (DuPont and ROE): A firm has a profit margin of 3% and an equity multiplier of 1.9. Its sales are $150 million, and it has total assets of $60 million. What is its ROE?\n\nProblem 4-7 (ROE and ROIC): Baker Industries’s net income is $24,000, its interest expense is $5,000, and its tax rate is 40%. Its notes payable equals $27,000, long-term debt equals $75,000, and common equity equals $250,000. The firm finances with only debt and common equity, so it has no preferred stock. What are the firm’s ROE and ROIC?',
      parts: [
        { id: 'tcja_p6_a', label: '4-5: Price/Earnings (P/E) ratio', unit: 'x', expected: 24.57, tolerance: 0.05, decimals: 2 },
        { id: 'tcja_p6_b', label: '4-6: DuPont ROE (%)', unit: '%', expected: 14.25, tolerance: 0.05, decimals: 2 },
        { id: 'tcja_p6_c', label: '4-7: Baker ROE (%)', unit: '%', expected: 9.60, tolerance: 0.05, decimals: 2 },
        { id: 'tcja_p6_d', label: '4-7: Baker ROIC (%)', unit: '%', expected: 7.67, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        '4-5: Stock Price P_0 = (M/B) × BVPS = 2.7 × $21.84 = $58.968 → divide by EPS = $2.40.',
        '4-7: EBIT = NI/(1−T) + Int = 24,000/0.60 + 5,000 = $45,000 → NOPAT = 45,000(0.60) = $27,000. Invested Capital = 27k + 75k + 250k = $352,000.',
      ],
      manualFormula: 'ROE = PM × (Sales/Assets) × EM; ROIC = EBIT(1−T) / (Debt + Equity)',
      solutionSteps: [
        {
          label: 'Part 4-5: Price-to-Earnings (P/E) Ratio',
          detail: 'Find share price P_0 = (Market/Book) × BVPS = 2.7 × $21.84 = $58.968. Divide P_0 by EPS ($2.40).',
          formulaLatex: '\\text{P/E} = \\frac{2.7 \\times \\$21.84}{\\$2.40} = \\frac{\\$58.968}{\\$2.40} = 24.57\\times',
          result: '24.57x',
        },
        {
          label: 'Part 4-6: DuPont Return on Equity (ROE %)',
          detail: 'Compute Total Assets Turnover (TAT) = Sales / Total Assets = $150M / $60M = 2.50×. Multiply Profit Margin (3%) × TAT (2.50) × Equity Multiplier (1.90).',
          formulaLatex: '\\text{ROE} = 3.0\\% \\times \\frac{150}{60} \\times 1.9 = 3.0\\% \\times 2.50 \\times 1.90 = 14.25\\%',
          result: '14.25%',
        },
        {
          label: 'Part 4-7 (a): Baker Industries ROE (%)',
          detail: 'Divide Net Income ($24,000) by Common Equity ($250,000).',
          formulaLatex: '\\text{ROE} = \\frac{\\$24,000}{\\$250,000} = 9.60\\%',
          result: '9.60%',
        },
        {
          label: 'Part 4-7 (b): Baker Industries ROIC (%)',
          detail: '1) Work up to EBIT: EBT = $24,000 / (1 − 0.40) = $40,000 → EBIT = $40,000 + $5,000 = $45,000 → NOPAT = $45,000(0.60) = $27,000. 2) Total Invested Capital = Notes Payable ($27,000) + Long-Term Debt ($75,000) + Common Equity ($250,000) = $352,000. Divide NOPAT by Total Invested Capital.',
          formulaLatex: '\\text{ROIC} = \\frac{\\$27,000}{\\$27,000 + \\$75,000 + \\$250,000} = \\frac{\\$27,000}{\\$352,000} = 7.67\\%',
          result: '7.67%',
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
        'Problem 4-9 (BEP, ROE, and ROIC): Broward Manufacturing recently reported Net income = $615,000, ROA = 10%, Interest expense = $202,950, and Accounts payable and accruals = $950,000. Broward’s tax rate is 30%, it finances with only debt and common equity (no preferred stock), 40% of total invested capital is debt, and 60% is common equity. Calculate its BEP (%) and ROE (%).\n\nProblem 4-10 (M/B, Share Price, and EV/EBITDA): Stockholders’ equity = $6.5 billion, P/E = 9, common shares outstanding = 180 million, M/B = 2.0, market value of total debt = $7 billion, cash and equivalents = $250 million, and EBITDA = $2 billion. What is the stock price per share and EV/EBITDA?\n\nProblem 4-15 (ROE and Quick Ratio): Lloyd Inc. has sales of $200,000, net income of $15,000, and the balance sheet below. The new owner thinks inventories are excessive and can be lowered until the current ratio equals 2.5× without affecting sales or net income. If inventories are sold and not replaced, and the funds generated are used to reduce common equity (repurchased at book value), by how much will ROE increase (% pts) and what will the new quick ratio be?',
      givenTable: {
        headers: ['Assets', 'Amount', 'Liabilities & Equity', 'Amount'],
        rows: [
          ['Cash', '$10,000', 'Accounts payable', '$30,000'],
          ['Receivables', '$50,000', 'Notes payable to bank', '$20,000'],
          ['Inventories', '$150,000', 'Long-term debt', '$50,000'],
          ['Net fixed assets', '$90,000', 'Common equity', '$200,000'],
        ],
      },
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
          label: 'Part 4-9a: Broward Basic Earning Power (BEP %)',
          detail: 'Total Assets = Net Income / ROA = $615,000 / 0.10 = $6,150,000. Find EBIT: EBT = $615,000 / (1 − 0.30) = $878,571.43 → EBIT = $878,571.43 + $202,950 = $1,081,521.43. Divide EBIT by Total Assets.',
          formulaLatex: '\\text{BEP} = \\frac{\\$1,081,521.43}{\\$6,150,000} = 17.59\\%',
          result: '17.59%',
        },
        {
          label: 'Part 4-9b: Broward Return on Equity (ROE %)',
          detail: 'Total Invested Capital = Total Assets ($6,150,000) − Spontaneous AP & Accruals ($950,000) = $5,200,000. Common Equity is 60% of Invested Capital = 0.60 × $5,200,000 = $3,120,000. Divide NI ($615,000) by Equity.',
          formulaLatex: '\\text{ROE} = \\frac{\\$615,000}{0.60(\\$6,150,000 - \\$950,000)} = \\frac{\\$615,000}{\\$3,120,000} = 19.71\\%',
          result: '19.71%',
        },
        {
          label: 'Part 4-10a: Intrinsic/Market Share Price (P_0)',
          detail: 'Market Cap = M/B × Book Equity = 2.0 × $6.5B = $13.0B. Divide $13,000M by 180M common shares.',
          formulaLatex: 'P_0 = \\frac{2.0 \\times \\$6,500\\text{M}}{180\\text{M}} = \\frac{\\$13,000\\text{M}}{180\\text{M}} = \\$72.22',
          result: '$72.22',
        },
        {
          label: 'Part 4-10b: EV / EBITDA Multiple',
          detail: 'Enterprise Value (EV) = Market Cap ($13.0B) + Total Debt ($7.0B) − Cash ($0.25B) = $19.75B. Divide EV by EBITDA ($2.0B).',
          formulaLatex: '\\text{EV/EBITDA} = \\frac{\\$13.0\\text{B} + \\$7.0\\text{B} - \\$0.25\\text{B}}{\\$2.0\\text{B}} = \\frac{\\$19.75\\text{B}}{\\$2.0\\text{B}} = 9.875\\times \\approx 9.88\\times',
          result: '9.88x',
        },
        {
          label: 'Part 4-15a: Lloyd Change in ROE (% pts) After Inventory Cut & Buyback',
          detail: 'Old ROE = $15,000 / $200,000 = 7.50%. Current Liabilities = AP ($30k) + Notes ($20k) = $50,000. Target Current Assets for 2.5× Current Ratio = 2.5 × $50,000 = $125,000 (down from $210,000 → cash freed by cutting Inventory = $85,000). Use $85,000 to repurchase equity: New Equity = $200,000 − $85,000 = $115,000 → New ROE = $15,000 / $115,000 = 13.04%. Difference = 13.04% − 7.50%.',
          formulaLatex: '\\Delta\\text{ROE} = 13.04\\% - 7.50\\% = +5.54\\%\\text{ pts}',
          result: '+5.54% pts',
        },
        {
          label: 'Part 4-15b: Lloyd New Quick Ratio',
          detail: 'Inventory dropped by $85,000 (from $150,000 to $65,000), while Cash ($10k), AR ($50k), and CL ($50k) are unchanged. Quick Ratio = (Cash + AR) / CL = ($10,000 + $50,000) / $50,000.',
          formulaLatex: '\\text{Quick Ratio} = \\frac{\\$10,000 + \\$50,000}{\\$50,000} = 1.20\\times',
          result: '1.20x',
        },
      ],
    },
    {
      id: 'tcja_p8',
      title: 'Problem 3-1 · Dallas & Associates Balance Sheet Debt & NOWC',
      sourceRef: 'Brigham & Houston 15e, Ch. 3 · Problem 3-1',
      difficulty: 'Core',
      marks: 9,
      prompt:
        'Problem 3-1 (Balance Sheet): The assets of Dallas & Associates consist entirely of current assets and net plant and equipment, and the firm has no excess cash. The firm has total assets of $2.5 million and net plant and equipment equals $2 million. It has notes payable of $150,000, long-term debt of $750,000, and total common equity of $1.5 million. The firm does have accounts payable and accruals on its balance sheet, and no preferred stock. Find (a) total debt ($), (e) accounts payable and accruals ($), and (g) net operating working capital ($).',
      parts: [
        { id: 'tcja_p8_b', label: '3-1a: Dallas Total Debt ($)', unit: '$', expected: 900000, tolerance: 500, decimals: 0 },
        { id: 'tcja_p8_c', label: '3-1e: Accounts Payable + Accruals ($)', unit: '$', expected: 100000, tolerance: 500, decimals: 0 },
        { id: 'tcja_p8_d', label: '3-1g: Net Operating Working Capital ($)', unit: '$', expected: 400000, tolerance: 500, decimals: 0 },
      ],
      hints: [
        'Current Assets = $2.5M − $2.0M = $500k. Total Debt = Notes Payable + LT Debt.',
        'Remaining liabilities (AP + Accruals) = $2.5M − $900k − $1.5M.',
      ],
      manualFormula: 'Total Debt = Notes + LT Debt; NOWC = OpCA − (AP + Accruals)',
      solutionSteps: [
        {
          label: 'Part 3-1a: Dallas Total Debt ($)',
          detail: 'Total Debt sums interest-bearing short-term Notes Payable ($150,000) and Long-Term Debt ($750,000).',
          formulaLatex: '\\text{Total Debt} = \\$150,000 + \\$750,000 = \\$900,000',
          result: '$900,000',
        },
        {
          label: 'Part 3-1e: Accounts Payable + Accruals ($)',
          detail: 'Total Liabilities & Equity equals Total Assets ($2,500,000). Subtract Total Debt ($900,000) and Common Equity ($1,500,000) to get spontaneous AP + Accruals.',
          formulaLatex: '\\text{AP + Accruals} = \\$2,500,000 - \\$900,000 - \\$1,500,000 = \\$100,000',
          result: '$100,000',
        },
        {
          label: 'Part 3-1g: Net Operating Working Capital (NOWC $)',
          detail: 'Operating Current Assets = Total Assets ($2,500,000) − Net Plant ($2,000,000) = $500,000 (all cash is operating). Subtract spontaneous AP + Accruals ($100,000), excluding Notes Payable.',
          formulaLatex: '\\text{NOWC} = \\$500,000 - \\$100,000 = \\$400,000',
          result: '$400,000',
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
        'Problem 3-19 (Comprehensive): Laiho Industries’s 2017 and 2018 balance sheets (in $ thousands) are shown in the table below. Sales for 2018 were $455,150,000, EBITDA was 15% of sales, D&A was 11% of 2018 net fixed assets, interest was $8,575,000, corporate tax rate = 40%, after-tax cost of capital = 10.5%, stock price = $22/share, 10 million shares outstanding, and assume no excess cash. Find 2018 (a) Net Income ($k), (c) Free Cash Flow ($k), (e) EVA ($k), and (f) MVA ($k).\n\nProblem 4-24 (DuPont Analysis): From the firm’s Dec 31, 2018 statements ($M): Net sales = $795.0M, Net income = $27.0M, EBIT = $49.5M, Total assets = $450.0M, Total stockholders’ equity = $315.0M, Notes payable = $29.0M, Long-term debt = $50.0M, and T = 40%. Compute (b) DuPont ROE (%) and (a) Return on Invested Capital (ROIC %).',
      givenTable: {
        headers: ['Account', '2018 ($k)', '2017 ($k)'],
        rows: [
          ['Cash', '$102,850', '$89,725'],
          ['Accounts receivable', '$103,365', '$85,527'],
          ['Inventories', '$38,444', '$34,982'],
          ['Net fixed assets', '$67,165', '$42,436'],
          ['Accounts payable', '$30,761', '$23,109'],
          ['Accruals', '$30,477', '$22,656'],
          ['Notes payable', '$16,717', '$14,217'],
          ['Long-term debt', '$76,264', '$63,914'],
          ['Total common equity', '$157,605', '$128,774'],
        ],
      },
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
          label: 'Part 3-19a: Laiho 2018 Net Income ($k)',
          detail: 'EBITDA = 15% × $455,150k = $68,272.50k. D&A = 11% × $67,165k = $7,388.15k → EBIT = $68,272.50k − $7,388.15k = $60,884.35k. Subtract Interest ($8,575k) → EBT = $52,309.35k. Multiply by (1 − 0.40) = 0.60.',
          formulaLatex: '\\text{NI} = (\\$60,884.35\\text{k} - \\$8,575\\text{k})(0.60) = \\$52,309.35\\text{k}(0.60) = \\$31,385.61\\text{k}',
          result: '$31,385.61k',
        },
        {
          label: 'Part 3-19c: Laiho 2018 Free Cash Flow ($k)',
          detail: 'NOPAT = EBIT(1 − T) = $60,884.35k(0.60) = $36,530.61k. With no excess cash, NOWC_17 = (89,725+85,527+34,982) − (23,109+22,656) = $164,469k; NOWC_18 = (102,850+103,365+38,444) − (30,761+30,477) = $183,421k → ΔNOWC = +$18,952k. ΔNFA = $67,165k − $42,436k = +$24,729k. Subtract ΔNOWC + ΔNFA ($43,681k) from NOPAT.',
          formulaLatex: '\\text{FCF} = \\$36,530.61\\text{k} - (\\$18,952\\text{k} + \\$24,729\\text{k}) = -\\$7,150.39\\text{k}',
          result: '-$7,150.39k',
        },
        {
          label: 'Part 3-19e: Laiho 2018 Economic Value Added (EVA $k)',
          detail: 'Total Invested Capital = Notes ($16,717k) + LT Debt ($76,264k) + Equity ($157,605k) = $250,586k. Capital charge = $250,586k × 10.5% = $26,311.53k. Subtract from NOPAT ($36,530.61k).',
          formulaLatex: '\\text{EVA} = \\$36,530.61\\text{k} - \\$250,586\\text{k}(0.105) = \\$36,530.61\\text{k} - \\$26,311.53\\text{k} = \\$10,219.08\\text{k}',
          result: '$10,219.08k',
        },
        {
          label: 'Part 3-19f: Laiho 2018 Market Value Added (MVA $k)',
          detail: 'Market Value of Equity = 10,000k shares × $22 = $220,000k. Subtract 2018 Book Equity ($157,605k).',
          formulaLatex: '\\text{MVA} = \\$220,000\\text{k} - \\$157,605\\text{k} = \\$62,395\\text{k}',
          result: '$62,395k',
        },
        {
          label: 'Part 4-24b: DuPont Return on Equity (ROE %)',
          detail: 'Profit Margin = $27.0M / $795.0M = 3.3962%; TAT = $795.0M / $450.0M = 1.7667×; EM = $450.0M / $315.0M = 1.4286×. Multiply PM × TAT × EM (= 27.0 / 315.0).',
          formulaLatex: '\\text{ROE} = 3.3962\\% \\times 1.7667 \\times 1.4286 = \\frac{\\$27.0\\text{M}}{\\$315.0\\text{M}} = 8.57\\%',
          result: '8.57%',
        },
        {
          label: 'Part 4-24a: Return on Invested Capital (ROIC %)',
          detail: 'Compute NOPAT = EBIT(1 − T) = $49.5M(0.60) = $29.7M. Total Invested Capital = Notes ($29.0M) + LT Debt ($50.0M) + Equity ($315.0M) = $394.0M. Divide NOPAT by Total Invested Capital.',
          formulaLatex: '\\text{ROIC} = \\frac{\\$49.5\\text{M}(0.60)}{\\$29.0\\text{M} + \\$50.0\\text{M} + \\$315.0\\text{M}} = \\frac{\\$29.7\\text{M}}{\\$394.0\\text{M}} = 7.54\\%',
          result: '7.54%',
        },
      ],
    },
  ],
};
