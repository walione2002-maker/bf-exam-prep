import type { ModuleSectionContent } from '../../types';

export const fcfTcjaData: ModuleSectionContent = {
  id: 'fcf-tcja',
  overview:
    '2017 TCJA Tax, Free Cash Flow & Ratio Rules (Brigham & Ehrhardt 16e Ch 2, Ch 3 & Appendix 11A) provides the foundational accounting & tax rules embedded inside Stock Valuation (Ch 7), WACC (Ch 9), and Capital Budgeting (Ch 10–11). Master flat 21% corporate tax, 30% EBITDA/EBIT interest limits, 80% NOL carryforward, 50% dividend exclusion, 100% bonus depreciation, NOWC, FCF, and Inventory Turnover.',
  learningGoals: [
    'Apply 2017 Tax Cuts and Jobs Act (TCJA) rules: flat 21% corporate tax rate, 30% EBITDA (2018–2021) / 30% EBIT (2022+) interest deduction cap, 80% indefinite NOL carryforward (no carryback), 50% intercorporate dividend exclusion (≤20% ownership), and 100% bonus depreciation.',
    'Compute Net Operating Working Capital (NOWC = Operating Current Assets - Operating Current Liabilities) excluding Short-Term Investments and Notes Payable.',
    'Calculate NOPAT, Total Net Operating Capital, Free Cash Flow (FCF = NOPAT - Net Investment in Operating Capital), and ROIC.',
    'Reconcile Inventory Turnover conventions (16e Eq. 3-10 COGS / Inventories vs. Sales / Inventories convention) and DuPont ROE decomposition.',
  ],
  analogy: {
    title: 'Separating Operating Cash Engine from Financing Decisions',
    headline: 'NOWC and FCF strip out non-operating T-bills and bank loans so you measure pure business cash generation.',
    paragraphs: [
      'When analyzing a manufacturing firm, cash sitting in spare marketable securities (Short-Term Investments) is NOT needed to run the factory, and short-term bank loans (Notes Payable) are financing decisions—NOT operating supplier credit.',
      'By removing Short-Term Investments from Operating Current Assets and removing Notes Payable from Operating Current Liabilities, NOWC isolates the exact working capital funded by investors, feeding directly into Free Cash Flow and Chapter 7 corporate valuation.',
    ],
    takeaway:
      'Operating Current Assets = Cash + AR + Inventories (NO Short-Term Investments). Operating Current Liabilities = Accounts Payable + Accruals (NO Notes Payable).',
  },
  keyFormulas: [
    {
      label: 'Net Operating Working Capital & Operating Capital',
      latex: '\\text{NOWC} = (\\text{Cash} + \\text{AR} + \\text{Inv}) - (\\text{AP} + \\text{Accruals}) \\qquad \\text{OpCap} = \\text{NOWC} + \\text{Net Fixed Assets}',
      note: 'Excludes Short-Term Investments & Notes Payable',
    },
    {
      label: 'NOPAT, Free Cash Flow & ROIC',
      latex: '\\text{NOPAT} = \\text{EBIT}(1 - T) \\qquad \\text{FCF} = \\text{NOPAT} - (\\text{OpCap}_t - \\text{OpCap}_{t-1}) \\qquad \\text{ROIC} = \\frac{\\text{NOPAT}}{\\text{OpCap}}',
      note: 'Core drivers of corporate entity value V_op',
    },
    {
      label: '2017 TCJA Corporate Tax & Intercorporate Dividends',
      latex: '\\text{Tax} = 0.21 \\times \\text{Taxable Income} \\qquad \\text{Tax on Dividends} = \\text{Div}(1 - 0.50)(0.21) = 0.105 \\times \\text{Div}',
      note: '50% exclusion for ≤20% ownership → 10.5% effective tax rate',
    },
    {
      label: 'DuPont ROE Identity',
      latex: '\\text{ROE} = \\underbrace{\\frac{\\text{NI}}{\\text{Sales}}}_{\\text{Profit Margin}} \\times \\underbrace{\\frac{\\text{Sales}}{\\text{Total Assets}}}_{\\text{Asset Turnover}} \\times \\underbrace{\\frac{\\text{Total Assets}}{\\text{Common Equity}}}_{\\text{Equity Multiplier}}',
      note: 'Links profitability, efficiency, and leverage',
    },
  ],
  mentalModelTitle: '2017 TCJA Statutory Rules & Working Capital Mechanics',
  mentalModelPoints: [
    {
      title: '1. 2017 TCJA Flat 21% Corporate Tax & 30% Interest Cap',
      detail:
        'TCJA replaced the old 35% top progressive bracket with a flat 21% federal corporate tax rate (eliminating the corporate AMT). For 2018–2021, deductible interest was capped at 30% of EBITDA; starting 2022+, it tightens to 30% of EBIT, with excess interest carried forward indefinitely (small firms <$25M avg revenue exempt).',
      formulaLatex: '\\text{Max Deductible Interest} = 0.30 \\times \\text{EBITDA}_{2018-21} \\;\\text{or}\\; 0.30 \\times \\text{EBIT}_{2022+}',
    },
    {
      title: '2. 80% Indefinite Loss Carryforward (No Carryback)',
      detail:
        'Prior to TCJA, losses could be carried back 2 years for refunds. TCJA eliminated carrybacks and allows prior Net Operating Losses (NOLs) to carry forward indefinitely, offsetting up to 80% of current-year taxable income.',
      formulaLatex: '\\text{Allowed NOL Offset}_t = \\min(\\text{Unused Prior NOL},\\; 0.80 \\times \\text{Unadjusted Taxable Income}_t)',
    },
    {
      title: '3. 50% Intercorporate Dividend Exclusion & 100% Bonus Depreciation',
      detail:
        'Corporations owning ≤20% of another firm exclude 50% of dividends received, paying 21% on the remaining 50% (10.5% effective tax rate). Under TCJA 100% bonus depreciation (Appendix 11A), qualifying equipment placed in service can be expensed 100% in Year 1 (rather than multi-year MACRS schedules) before phase-down rules.',
      formulaLatex: '\\text{Effective Dividend Tax Rate} = (1 - 0.50)(21\\%) = 10.5\\%',
    },
    {
      title: '4. Inventory Turnover Convention Watchout (Ch 3 & Ch 12)',
      detail:
        'In Brigham & Ehrhardt 16e Chapter 3 (Eq. 3-10), Inventory Turnover is defined as COGS / Inventories ($4,100/$1,000 = 4.1× for MicroDrive) because inventory is valued at cost. However, note that many financial databases and Brigham & Houston / Chapter 12 ST-2 problems use Sales / Inventories. Always check whether your instructor or exam specifies COGS or Sales!',
      formulaLatex: '\\text{Inv Turnover}_{\\text{16e Ch3}} = \\frac{\\text{COGS}}{\\text{Inventories}} \\quad \\Big| \\quad \\text{Inv Turnover}_{\\text{alt}} = \\frac{\\text{Sales}}{\\text{Inventories}}',
    },
  ],
  conceptSections: [
    {
      id: 'tcja-c1',
      number: '01',
      title: '2017 TCJA Corporate Tax Rate (Flat 21%) & 30% Interest Cap',
      subtitle: 'Understanding how the 2017 Tax Cuts and Jobs Act flattened corporate brackets and capped leverage tax shields.',
      intuition: [
        'Prior to 2018, U.S. corporate income taxes used complex progressive brackets climbing all the way to 35% plus a confusing Alternative Minimum Tax (AMT). The December 2017 Tax Cuts and Jobs Act (TCJA) swept both away, replacing them with ONE clean, flat 21% federal corporate tax rate on every dollar of corporate taxable income—whether the company earns $50,000 or $50 billion!',
        'Wait: why do some problems in Chapters 7, 9, and 10 still mention 25%? Because corporations also pay state corporate income taxes! When a textbook problem uses 25%, it combines 21% federal TCJA + ~4% state tax. Whenever an exam specifies pure federal TCJA tax (or leaves it blank under 16e tax rules), apply the flat 21% rate cleanly.',
        'TCJA also ended unlimited interest deductibility for large heavily indebted firms (avg revenues > $25M): from 2018–2021, annual interest deductions are capped at 30% of EBITDA; from 2022 onward, that cap tightens to 30% of EBIT! Any excess nondeductible interest isn’t lost forever—it carries forward to future years.',
      ],
      formulaLatex: '\\text{Tax} = 0.21 \\times \\text{Taxable Income} \\qquad \\text{Max Deductible Interest} = \\begin{cases} 0.30 \\times \\text{EBITDA} & (2018\\text{–}2021) \\\\ 0.30 \\times \\text{EBIT} & (2022+) \\end{cases}',
      formulaNote: 'Dividends PAID by a corporation are NEVER tax-deductible; ONLY allowed interest expense reduces taxable income',
      symbolLegend: [
        { symbol: '21% Flat', meaning: 'TCJA federal corporate tax rate (repealed 35% top bracket and corporate AMT)' },
        { symbol: '30% Limit', meaning: 'Interest deduction cap (excess carries forward to future tax years)' },
        { symbol: 'Dividends Paid', meaning: 'Distribution from after-tax Net Income—zero tax deduction for the payer!' },
      ],
      deepExplanation: [
        'Keep income-statement tax order crystal clear: Operating Income (EBIT) minus Allowed Interest Expense plus Taxable Investment Income (including 50% of dividends received) equals Taxable Income. Multiply Taxable Income by 21% (or stated federal+state rate) to find Taxes, leaving Net Income. ONLY THEN are common/preferred dividends paid out—never subtract dividends paid before computing taxes!',
        'Notice the 30% interest limit impact from Section 2-9b: if a firm earns $160M EBITDA (with $40M depreciation → $120M EBIT) and owes $80M interest in 2020, only 30% × $160M = $48M interest is deductible that year—leaving $32M carried forward! Starting 2022+, the 30% limit drops to 30% × $120M EBIT = $36M!',
      ],
      walkthrough: {
        title: 'Computing Corporate Tax With Dividends Received vs. Dividends Paid',
        sourceRef: 'Brigham & Ehrhardt 16e · Prob 2-10',
        scenario: 'Talley Corporation earned $365,000 operating income (EBIT), incurred $50,000 interest charges (fully below 30% cap), received $15,000 in dividends from a 5%-owned firm, and paid $25,000 in dividends to its own stockholders. Find Taxable Income, Federal Tax (21%), and Net Income.',
        steps: [
          {
            label: 'Step 1: Subtract Interest & Exclude 50% of Dividends Received (Ignore Dividends Paid!)',
            detail: 'Taxable dividends = 50% × $15,000 = $7,500. Do NOT deduct the $25,000 dividends paid.',
            formulaLatex: '\\text{Taxable Income} = \\$365,000 - \\$50,000 + \\$7,500 = \\$322,500',
          },
          {
            label: 'Step 2: Apply Flat 21% Tax & Restore Exempt Dividend Income for Net Income',
            detail: 'Tax = 0.21($322,500) = $67,725. True Net Income includes ALL $15,000 cash dividends received: ($365k - $50k + $15k) - $67,725 = $262,275.',
            formulaLatex: '\\text{Tax} = \\$67,725, \\qquad \\text{Net Income} = \\$330,000 - \\$67,725 = \\$262,275',
          },
        ],
        finalAnswer: 'Taxable Income = $322,500 · Tax = $67,725 · Net Income = $262,275',
      },
      commonMistake: {
        trap: 'Deducting "Dividends Paid" before computing corporate taxes, OR taxing 100% of corporate dividends received',
        whyWrong: 'Only interest (up to 30% EBITDA/EBIT) is tax-deductible; dividends paid are after-tax distributions, and intercorporate dividends enjoy a 50% exclusion.',
        howToAvoid: 'Draw a bold line below Net Income: "Dividends Paid go BELOW the Net Income line!"',
      },
      practice: {
        mcq: {
          id: 'tcja_c1_mcq',
          question: 'Under the 2017 Tax Cuts and Jobs Act (TCJA), how did corporate interest deductibility and loss carrybacks change?',
          options: [
            'Interest became 100% non-deductible while losses carry back 5 years',
            'Interest deductibility was capped at 30% of EBITDA (2018–21) and 30% of EBIT (2022+), while corporate tax loss carrybacks were eliminated',
            'The top corporate tax bracket was lowered only from 35% to 28%, keeping AMT intact',
            'Preferred dividends became tax-deductible like debt interest',
          ],
          correctIndex: 1,
          explanation: 'TCJA lowered corporate tax to a flat 21%, repealed corporate AMT, eliminated loss carrybacks, capped NOLs at 80% indefinitely, and capped interest at 30% EBITDA / 30% EBIT.',
        },
        numerical: {
          id: 'tcja_c1_num',
          title: 'TCJA Interest Cap & Talley-Style Tax Calculation',
          sourceRef: '16e Sec 2-9b & Prob 2-10',
          difficulty: 'Core',
          marks: 6,
          prompt: 'Part A (Sec 2-9b): A firm reports EBITDA = $200M (Depreciation = $50M, so EBIT = $150M) and owes $80M interest in 2023 (post-2022 30% EBIT rule). Compute (a) maximum deductible interest ($M), and (b) disallowed interest carried forward ($M).\nPart B (Prob 2-10): Using Talley’s exact numbers ($365,000 EBIT, $50,000 interest, $15,000 dividends received, $25,000 dividends paid), compute Talley’s federal tax bill at 21% ($).',
          parts: [
            { id: 'maxint', label: 'A1. Max deductible interest in 2023 ($M)', unit: '$', expected: 45, tolerance: 0.5, decimals: 1 },
            { id: 'carry', label: 'A2. Disallowed interest carried forward ($M)', unit: '$', expected: 35, tolerance: 0.5, decimals: 1 },
            { id: 'tax', label: 'B. Talley federal tax at 21% ($)', unit: '$', expected: 67725, tolerance: 10, decimals: 0 },
          ],
          hints: [
            'From 2022 onward, interest limit = 30% × EBIT (NOT EBITDA!). 30% × $150M = $45M.',
            'Talley Taxable Income = 365,000 - 50,000 + 0.50(15,000) = $322,500.',
          ],
          solutionSteps: [
            {
              label: 'Part A: 2023 30% EBIT Cap',
              detail: 'Max deduction = 0.30 × $150M = $45M → Excess = $80M - $45M = $35M.',
              formulaLatex: '\\text{Allowed} = \\$45.0\\text{M}, \\quad \\text{Carryforward} = \\$35.0\\text{M}',
            },
            {
              label: 'Part B: Talley Flat 21% Corporate Tax',
              detail: 'Exclude 50% of $15k dividends; ignore $25k dividends paid.',
              formulaLatex: '\\text{Tax} = 0.21 \\times (\\$365,000 - \\$50,000 + \\$7,500) = 0.21(\\$322,500) = \\$67,725',
            },
          ],
        },
      },
    },
    {
      id: 'tcja-c2',
      number: '02',
      title: '80% Indefinite NOL Carryforward & 50% Dividend Exclusion (10.5%)',
      subtitle: 'Smoothing multi-year corporate losses and comparing municipal bonds vs. corporate bonds vs. preferred stock after tax.',
      intuition: [
        'Two smart corporate tax provisions constantly tested in Business Finance finals are Loss Carryforwards and Intercorporate Dividends. First, why do tax codes avoid punishing cyclical startups that lose $500k in Year 0 and earn profits in Years 1–3? Because TCJA lets prior Net Operating Losses (NOLs) carry forward INDEFINITELY to offset future profits—but caps each year’s offset at 80% of that year’s taxable income (and allows ZERO carrybacks)! So a profitable firm recovering from past losses must still pay tax on at least 20% of current profit until its old NOL pool runs dry.',
        'Second, why would a corporation exclude 50% of dividends it receives from owning <20% of another company? Because those dividends were ALREADY taxed once at the paying corporation’s 21% rate! Taxing them in full a second (or third!) time would create punishing triple taxation. Excluding 50% leaves only half taxed at 21%, creating a tiny 10.5% effective tax rate on intercorporate dividends!',
        'Compare investment choices for a corporation sitting on cash: Municipal bonds yield 5.0% tax-free (0% federal tax); AT&T bonds yield 6.6% taxed at full 21% (= 5.214% after tax); AT&T preferred stock yields 6.0% taxed at just 10.5% (= 5.370% after tax)! After taxes, the preferred stock actually beats BOTH the municipal bond and the higher-yielding corporate bond!',
      ],
      formulaLatex: '\\text{Allowed NOL Offset}_t = \\min(\\text{Unused NOL},\\; 0.80 \\times \\text{Pre-NOL Profit}_t) \\qquad r_{\\text{AT, Div}} = r_{\\text{pre}}(1 - 0.50 \\times 0.21) = 0.895\\, r_{\\text{pre}}',
      formulaNote: '50% dividend exclusion applies for <20% ownership under 2017 TCJA → (1 - 0.50)(0.21) = 10.5% effective tax',
      symbolLegend: [
        { symbol: '80% Cap', meaning: 'Max fraction of current year’s unadjusted profit that prior NOLs can shelter' },
        { symbol: '10.5% Rate', meaning: 'Effective TCJA tax on corporate dividends received (50% taxable × 21%)' },
        { symbol: '0% Muni Tax', meaning: 'State & local municipal bond interest is exempt from federal income tax' },
      ],
      deepExplanation: [
        'Watch the multi-year NOL carryforward mechanics cleanly (Problem 2-19): if unused prior NOL is $500k and Year 1 profit is $100k, the 80% cap allows offsetting AT MOST 80% × $100k = $80k—leaving $20k taxable in Year 1 ($4.2k tax) and reducing the unused NOL pool to $500k - $80k = $420k! Notice Appendix B 2-19 used an older wording/key check, so always track both columns cleanly: (1) 80% × current profit vs. (2) remaining NOL pool!',
        'Also remember interest vs. preferred tax arbitrage warning (Footnote 16 in Ch 2): without IRS restrictions, a firm could borrow at 6% (4.74% after 21% tax deduction) and buy 6% preferred stock (5.37% after 10.5% tax) to print risk-free after-tax money—so the tax code prohibits debt-financed dividend exclusion arbitrage.',
      ],
      walkthrough: {
        title: 'Apex Corp. Multi-Year 80% NOL Carryforward Schedule',
        sourceRef: 'Brigham & Ehrhardt 16e · Sec 2-9c & Table 2-1',
        scenario: 'Apex Corp. enters 2019 with a $120M cumulative NOL carryforward and earns $100M pre-tax operating income in both 2019 and 2020. Find Apex’s tax bill in 2019 and 2020 at 21%.',
        steps: [
          {
            label: 'Step 1: 2019 Tax & Remaining NOL Carryforward',
            detail: 'Max allowed offset = 80% × $100M = $80M. Unused NOL drops from $120M to $40M.',
            formulaLatex: '\\text{Taxable}_{2019} = 100 - 80 = \\$20\\text{M} \\implies \\text{Tax}_{2019} = 0.21(20) = \\$4.20\\text{M}',
          },
          {
            label: 'Step 2: 2020 Tax (Pool Exhausted)',
            detail: '80% limit would allow $80M, yet only $40M unused NOL remains—use all $40M.',
            formulaLatex: '\\text{Taxable}_{2020} = 100 - 40 = \\$60\\text{M} \\implies \\text{Tax}_{2020} = 0.21(60) = \\$12.60\\text{M}',
          },
        ],
        finalAnswer: '2019 Tax = $4.20M ($40M NOL left) · 2020 Tax = $12.60M ($0 NOL left)',
      },
      commonMistake: {
        trap: 'Treating 50% dividend exclusion as a 50% TAX RATE instead of a 50% EXCLUSION from the 21% tax',
        whyWrong: '50% exempt means 50% is TAXABLE—so the tax is 21% of the remaining 50%, giving 10.5% tax (keeping 89.5% after tax), NOT 50% tax!',
        howToAvoid: 'Write Taxable Portion = (1 - 0.50) = 50% first, then multiply by 0.21 tax rate = 0.105!',
      },
      practice: {
        mcq: {
          id: 'tcja_c2_mcq',
          question: 'A corporation owns 10% of another company’s stock and receives $1,000,000 in dividends under 2017 TCJA rules. What effective federal tax rate does it pay on those dividends?',
          options: [
            '21.0% ($210,000 tax)',
            '50.0% ($500,000 tax)',
            '10.5% ($105,000 tax), because 50% is excluded and the remaining 50% is taxed at 21%',
            '0.0% ($0 tax), because all corporate dividends are 100% exempt',
          ],
          correctIndex: 2,
          explanation: 'Excluding 50% leaves $500,000 taxable; 21% × $500,000 = $105,000, an effective rate of exactly 10.5%.',
        },
        numerical: {
          id: 'tcja_c2_num',
          title: 'Problem 2-12 · Shrieves Corp. After-Tax Marketable Security Comparison',
          sourceRef: '16e Problem 2-12',
          difficulty: 'Core',
          marks: 6,
          prompt: 'Shrieves Corporation (21% federal tax rate) plans to invest $10,000 of excess cash and compares three marketable securities:\n1. AT&T corporate bonds yielding 6.6% (fully taxable at 21%)\n2. AT&T preferred stock yielding 6.0% (50% dividend exclusion)\n3. State of Florida municipal bonds yielding 5.0% (0% federal tax)\nCompute the after-tax yield (%) on all three investments.',
          parts: [
            { id: 'att_b', label: '1. AT&T corporate bond after-tax yield (%)', unit: '%', expected: 5.214, tolerance: 0.02, decimals: 3 },
            { id: 'att_p', label: '2. AT&T preferred stock after-tax yield (%)', unit: '%', expected: 5.37, tolerance: 0.02, decimals: 3 },
            { id: 'muni', label: '3. Florida municipal bond after-tax yield (%)', unit: '%', expected: 5.0, tolerance: 0.02, decimals: 3 },
          ],
          hints: [
            'Corporate bond after-tax yield = 6.6% × (1 - 0.21).',
            'Corporate preferred stock effective tax = 10.5% → after-tax yield = 6.0% × (1 - 0.105).',
          ],
          solutionSteps: [
            {
              label: 'Compute Three After-Tax Yields at 21% Corporate Rate',
              detail: 'Notice that even though corporate bonds carry the highest pre-tax yield (6.6%), AT&T preferred stock wins after taxes at 5.370%!',
              formulaLatex: 'r_{\\text{bond}} = 6.6\\%(1 - 0.21) = 5.214\\%, \\quad r_{\\text{pref}} = 6.0\\%(1 - 0.105) = 5.370\\%, \\quad r_{\\text{muni}} = 5.000\\%',
            },
          ],
        },
      },
    },
    {
      id: 'tcja-c3',
      number: '03',
      title: 'NOWC & Total Net Operating Capital (Excluding Nonoperating Accounts)',
      subtitle: 'Isolating the exact working capital & operating assets funded by investors—the engine inside Free Cash Flow.',
      intuition: [
        'Accounting balance sheets group all short-term items together as Current Assets and Current Liabilities. Finance draws a sharper line: which short-term accounts are ACTUALLY required to run daily operations (and aren’t funded automatically by suppliers)?',
        'On the Asset side, you need cash in the register, accounts receivable owed by customers, and raw-material inventories—so Operating Current Assets = Cash + AR + Inventories. Cash parked in spare T-bills (Short-Term Investments) is NOT needed to run the factory, so leave it OUT!',
        'On the Liability side, suppliers give you 30-day free trade credit (Accounts Payable) and employees wait two weeks for paychecks (Accruals)—reducing the cash you need to borrow from banks or stockholders! Meanwhile, Notes Payable is an interest-bearing bank loan (financing!), so leave Notes Payable OUT! Subtracting Operating Current Liabilities (AP + Accruals) from Operating Current Assets yields Net Operating Working Capital (NOWC).',
      ],
      formulaLatex: '\\text{NOWC} = (\\text{Cash} + \\text{AR} + \\text{Inventories}) - (\\text{AP} + \\text{Accruals}) \\qquad \\text{OpCap} = \\text{NOWC} + \\text{Net Fixed Assets}',
      formulaNote: 'Always EXCLUDE Short-Term Investments from Current Assets AND EXCLUDE Notes Payable from Current Liabilities!',
      symbolLegend: [
        { symbol: 'NOWC', meaning: 'Working capital actively acquired with investor-supplied capital' },
        { symbol: 'ST Inv', meaning: 'Nonoperating marketable securities (excluded from NOWC; added back to Equity/Entity value in Ch 7)' },
        { symbol: 'Notes Payable', meaning: 'Short-term bank borrowing (financing claim excluded from NOWC; included in WACC & Debt)' },
        { symbol: 'OpCap', meaning: 'Total Net Operating Capital invested in the business (= NOWC + Net PP&E)' },
      ],
      deepExplanation: [
        'Look at how cleanly Chapters 2, 7, and 9 fit together: every dollar you exclude from NOWC doesn’t disappear—it simply lands in its proper investor/nonoperating bucket! Short-Term Investments sit outside operations and get ADDED to V_op in Chapter 7 Corporate Valuation. Notes Payable sit on the financing side and get counted as Debt subtracted in Ch 7 (and weighted in Ch 9 WACC if permanent)!',
        'Whenever computing Free Cash Flow next, you’ll need the Year-over-Year change ΔOpCap = OpCap_t - OpCap_{t-1}. Check BOTH years carefully so you don’t forget to exclude Notes Payable in the prior year too!',
      ],
      walkthrough: {
        title: 'Calculating MicroDrive’s 2019 NOWC & Total Net Operating Capital',
        sourceRef: 'Brigham & Ehrhardt 16e · Figure 2-1 & Sec 2-5',
        scenario: 'MicroDrive’s 2019 balance sheet lists Cash = $100M, Short-Term Investments = $10M, AR = $500M, Inventories = $1,000M, Net PP&E = $2,000M, AP = $200M, Notes Payable = $150M, and Accruals = $400M. Find NOWC and Total Net Operating Capital.',
        steps: [
          {
            label: 'Step 1: Filter Operating Current Assets & Operating Current Liabilities',
            detail: 'Drop $10M ST Inv → Op CA = 100 + 500 + 1,000 = $1,600M. Drop $150M Notes Payable → Op CL = 200 + 400 = $600M.',
            formulaLatex: '\\text{NOWC} = \\$1,600\\text{M} - \\$600\\text{M} = \\$1,000\\text{M}',
          },
          {
            label: 'Step 2: Add Net Plant & Equipment for Total Net Operating Capital',
            detail: 'Add $2,000M Net PP&E to $1,000M NOWC.',
            formulaLatex: '\\text{OpCap}_{2019} = \\$1,000\\text{M} + \\$2,000\\text{M} = \\$3,000\\text{M}',
          },
        ],
        finalAnswer: 'NOWC = $1,000M · Total Net Operating Capital = $3,000M',
      },
      commonMistake: {
        trap: 'Computing Total Current Assets ($1,610M) - Total Current Liabilities ($750M) = $860M as NOWC',
        whyWrong: 'That accounting shortcut (Net Working Capital) leaves $10M ST Investments in and $150M Notes Payable out in the wrong direction, distorting NOWC by $140M!',
        howToAvoid: 'Cross out "Short-Term Investments" and "Notes Payable" on the exam balance sheet BEFORE adding anything up!',
      },
      practice: {
        mcq: {
          id: 'tcja_c3_mcq',
          question: 'Why are Notes Payable EXCLUDED when computing Operating Current Liabilities inside Net Operating Working Capital (NOWC)?',
          options: [
            'Because Notes Payable are never repaid within 1 year',
            'Because Notes Payable represent interest-bearing bank financing rather than spontaneous supplier/wage credit from operations',
            'Because Notes Payable are already taxed as dividends',
            'Because Notes Payable sit inside Net Fixed Assets',
          ],
          correctIndex: 1,
          explanation: 'Suppliers (AP) and workers (Accruals) fund operations spontaneously. Bank Notes Payable are deliberate financing decisions accounted for alongside long-term debt.',
        },
        numerical: {
          id: 'tcja_c3_num',
          title: 'Problems 2-16 & 2-17 · Mimi’s Gymnastics NOWC & Athenian Capital Investment',
          sourceRef: '16e Problems 2-16 & 2-17',
          difficulty: 'Core',
          marks: 6,
          prompt: 'Part A (2-16): Mimi’s Gymnastics reports 2020 Cash $90M, Short-Term Investments $110M, Accounts Receivable $1,200M, Inventories $900M, Accounts Payable $600M, Accruals $200M, and Notes Payable $180M. Calculate 2020 NOWC ($M).\nPart B (2-17): Athenian Venues reports 2020 NOWC = $13M, 2020 Net Plant & Equipment = $51M, and 2019 Total Net Operating Capital = $50M. Find Athenian’s 2020 Net Investment in Operating Capital ($M).',
          parts: [
            { id: 'nowc', label: 'A. Mimi’s 2020 NOWC ($M)', unit: '$', expected: 1390, tolerance: 2, decimals: 0 },
            { id: 'netinv', label: 'B. Athenian 2020 Net Inv in OpCap ($M)', unit: '$', expected: 14, tolerance: 0.5, decimals: 0 },
          ],
          hints: [
            'Mimi’s Op CA = 90 + 1,200 + 900 = $2,190M (exclude $110M ST Inv!). Op CL = 600 + 200 = $800M (exclude $180M Notes Payable!).',
            'Athenian 2020 OpCap = $13M + $51M = $64M. Subtract 2019 OpCap ($50M).',
          ],
          solutionSteps: [
            {
              label: 'Part A: Mimi’s NOWC (Strip ST Inv & Notes Payable)',
              detail: 'Operating CA = $2,190M; Operating CL = $800M.',
              formulaLatex: '\\text{NOWC} = \\$2,190\\text{M} - \\$800\\text{M} = \\$1,390\\text{M}',
            },
            {
              label: 'Part B: Net Investment in Operating Capital',
              detail: '2020 OpCap = 13 + 51 = $64M. Net Investment = $64M - $50M = $14M.',
              formulaLatex: '\\Delta \\text{OpCap} = \\$64\\text{M} - \\$50\\text{M} = \\$14\\text{M}',
            },
          ],
        },
      },
    },
    {
      id: 'tcja-c4',
      number: '04',
      title: 'NOPAT, Free Cash Flow (FCF) & Return on Invested Capital (ROIC)',
      subtitle: 'Measuring how much true cash operations generate after funding growth—and whether growth creates value (ROIC > WACC).',
      intuition: [
        'Accounting Net Income mixes operating performance with financing choices—a heavily indebted firm reports lower Net Income simply because it pays huge bank interest, even if its factories hum smoothly! NOPAT (Net Operating Profit After Taxes = EBIT × (1 - T)) strips out interest completely, revealing how much after-tax profit the business would earn if financed 100% by equity.',
        'Yet even NOPAT isn’t spendable cash! A booming manufacturer like MicroDrive might report $300M NOPAT while spending $510M expanding warehouses, inventory, and machinery to support surging orders—meaning Free Cash Flow is actually -$210M! Free Cash Flow (FCF = NOPAT - Net Investment in Operating Capital) measures the EXACT cash left over to pay interest, repay debt, pay dividends, buy back stock, or buy T-bills.',
        'Watch the vital profitability test: ROIC = NOPAT / Total Net Operating Capital. Whenever ROIC exceeds WACC (say 13.25% ROIC vs. 11.50% WACC), even NEGATIVE temporary FCF creates huge long-term wealth; whenever ROIC falls BELOW WACC (MicroDrive 2019: 10.00% < 11.50%), pouring more capital into negative FCF destroys value!',
      ],
      formulaLatex: '\\text{NOPAT} = \\text{EBIT}(1 - T) \\qquad \\text{FCF} = \\text{NOPAT} - (\\text{OpCap}_t - \\text{OpCap}_{t-1}) \\qquad \\text{ROIC} = \\frac{\\text{NOPAT}}{\\text{OpCap}_t}',
      formulaNote: 'Equivalently, FCF = (NOPAT + Depreciation) - Gross Fixed Asset CapEx - ΔNOWC (both formulas give the exact same number!)',
      symbolLegend: [
        { symbol: 'NOPAT', meaning: 'After-tax operating profit independent of capital structure (EBIT × (1 - T))' },
        { symbol: 'ΔOpCap', meaning: 'Net new investment in working capital + net fixed assets (OpCap_t - OpCap_{t-1})' },
        { symbol: 'FCF', meaning: 'Cash available for distribution to ALL investors (5 uses: AT interest, debt reduction, dividends, buybacks, ST Inv)' },
        { symbol: 'ROIC', meaning: 'Return on Invested Capital (benchmark directly against WACC!)' },
      ],
      deepExplanation: [
        'Notice why Depreciation doesn’t appear inside FCF = NOPAT - ΔOpCap even though you add Depreciation back in operating cash flow: Net Fixed Assets ALREADY declined by Depreciation! When you expand ΔOpCap = (ΔNOWC) + (Gross CapEx - Depreciation), that "-(-Depreciation)" cancels "+Depreciation" inside operating cash flow—saving you work and preventing sign errors!',
        'Also know the Five Exact Uses of Positive FCF (Section 2-6b): (1) Pay after-tax interest r(1-T) to bondholders, (2) Pay down debt principal (or subtract net debt raised), (3) Pay dividends, (4) Repurchase shares (or subtract equity issued), and (5) Purchase nonoperating short-term investments!',
      ],
      walkthrough: {
        title: 'MicroDrive 2019 Negative FCF & Value Destruction Check',
        sourceRef: 'Brigham & Ehrhardt 16e · Fig 2-5 & Eq. 2-10',
        scenario: 'In 2019, MicroDrive generated EBIT = $400M (25% tax rate), saw Total Net Operating Capital climb from $2,490M (2018) to $3,000M (2019), and had WACC = 11.50%. Compute NOPAT, FCF, and ROIC.',
        steps: [
          {
            label: 'Step 1: Compute NOPAT & Net Investment in Operating Capital',
            detail: 'NOPAT = $400M(1 - 0.25) = $300M. Net investment = $3,000M - $2,490M = $510M.',
            formulaLatex: '\\text{NOPAT} = \\$300\\text{M}, \\qquad \\Delta \\text{OpCap} = \\$510\\text{M}',
          },
          {
            label: 'Step 2: Free Cash Flow & ROIC vs. WACC',
            detail: 'FCF = $300M - $510M = -$210M. ROIC = $300M / $3,000M = 10.00% < 11.50% WACC (explaining MicroDrive’s falling stock price!).',
            formulaLatex: '\\text{FCF} = -\\$210\\text{M}, \\qquad \\text{ROIC} = \\frac{300}{3,000} = 10.00\\% < 11.50\\%',
          },
        ],
        finalAnswer: 'NOPAT = $300M · FCF = -$210M · ROIC = 10.00% (Below 11.50% WACC)',
      },
      commonMistake: {
        trap: 'Adding Net Investment to NOPAT or using Net Income instead of EBIT(1 - T) for NOPAT',
        whyWrong: 'Growing operating capital USES cash (so ΔOpCap must be SUBTRACTED from NOPAT), and Net Income already deducted interest expense.',
        howToAvoid: 'Write FCF = NOPAT - (Ending OpCap - Beginning OpCap) directly so positive capital growth clearly subtracts from cash!',
      },
      practice: {
        mcq: {
          id: 'tcja_c4_mcq',
          question: 'Which statement correctly evaluates a high-growth company reporting negative Free Cash Flow (FCF = -$50M) while expanding rapidly?',
          options: [
            'Negative FCF ALWAYS proves the firm is poorly managed and close to bankruptcy',
            'Negative FCF occurs whenever reinvestment in Operating Capital exceeds NOPAT—if ROIC > WACC, that negative FCF actually builds long-term value',
            'Negative FCF means EBIT is negative',
            'Depreciation must be subtracted from NOPAT to get FCF',
          ],
          correctIndex: 1,
          explanation: 'Fast-growing profitable companies (like Fabrinet in Ch 2) invest heavily in working capital and plants, causing temporary negative FCF while creating huge value whenever ROIC > WACC!',
        },
        numerical: {
          id: 'tcja_c4_num',
          title: 'Problems 2-15 & 7-1 (Corrected Growth) · NOPAT & FCF Pipeline',
          sourceRef: '16e Problem 2-15 & Sec 7-3',
          difficulty: 'Core',
          marks: 6,
          prompt: 'Part A (2-15): Elliott Game Theory Consulting reports Sales = $800,000, Operating Costs (excl. depreciation) = $520,000, Depreciation = $200,000 (wait—check EBIT = $80,000 at 25% tax → Operating Costs excl. depr = $520k & Depr = $200k gives EBIT = $80,000!). Compute Elliott’s NOPAT ($).\nPart B (Value Drivers): If a firm generates Sales_2 = $945M with Operating Profitability OP = NOPAT/Sales = 10% and Capital Requirement CR = OpCap/Sales = 80% (after OpCap_1 = $720M in Year 1), compute Year 2 NOPAT ($M), Year 2 OpCap ($M), and Year 2 Free Cash Flow ($M).',
          parts: [
            { id: 'nopatA', label: 'A. Elliott NOPAT at 25% tax ($)', unit: '$', expected: 60000, tolerance: 100, decimals: 0 },
            { id: 'nopatB', label: 'B1. Year 2 NOPAT ($M)', unit: '$', expected: 94.5, tolerance: 0.2, decimals: 1 },
            { id: 'opcapB', label: 'B2. Year 2 OpCap ($M)', unit: '$', expected: 756.0, tolerance: 0.5, decimals: 1 },
            { id: 'fcfB', label: 'B3. Year 2 Free Cash Flow ($M)', unit: '$', expected: 58.5, tolerance: 0.2, decimals: 1 },
          ],
          hints: [
            'Elliott EBIT = $800,000 - $520,000 - $200,000 = $80,000 → NOPAT = 80,000 × (1 - 0.25).',
            'Year 2 NOPAT = 10% × $945M; Year 2 OpCap = 80% × $945M; FCF_2 = NOPAT_2 - (OpCap_2 - $720M).',
          ],
          solutionSteps: [
            {
              label: 'Part A: Elliott NOPAT',
              detail: 'Subtract operating costs and depreciation from sales for EBIT = $80,000, then multiply by (1 - 0.25).',
              formulaLatex: '\\text{NOPAT} = \\$80,000(0.75) = \\$60,000',
            },
            {
              label: 'Part B: Value Drivers Bridge to FCF',
              detail: 'NOPAT_2 = 0.10($945M) = $94.50M; OpCap_2 = 0.80($945M) = $756.00M; ΔOpCap = 756 - 720 = $36.00M.',
              formulaLatex: '\\text{FCF}_2 = \\$94.50\\text{M} - \\$36.00\\text{M} = \\$58.50\\text{M}',
            },
          ],
        },
      },
    },
    {
      id: 'tcja-c5',
      number: '05',
      title: '100% Bonus Depreciation (App. 11A), Inventory Turnover Conventions & DuPont',
      subtitle: 'Reconciling TCJA immediate equipment expensing, COGS vs. Sales Inventory Turnover, and DuPont ROE decomposition.',
      intuition: [
        'Three practical Chapter 3 & Appendix 11A rules frequently pop up inside comprehensive finance finals: First, under the 2017 TCJA 100% Bonus Depreciation provision (Appendix 11A), eligible machinery/equipment placed in service can be written off 100% immediately in Year 1 rather than spread across 3-, 5-, or 7-year MACRS percentages—front-loading depreciation tax savings and boosting early project NPV!',
        'Second, watch a famous notation nuance on Inventory Turnover! Because inventory sits on the balance sheet valued AT COST (not retail selling price), Brigham & Ehrhardt 16e Chapter 3 (Eq. 3-10) defines Inventory Turnover as COGS / Inventories ($4,100M / $1,000M = 4.1× for MicroDrive). However, many analysts, financial databases, and Chapter 12 Self-Test ST-2 use Sales / Inventories ($5,000M / $1,000M = 5.0×)! Check which convention your prompt specifies—using COGS unless Sales/Inv is explicitly given or stated!',
        'Third, the DuPont Equation fractures Return on Equity (ROE) into three managerial levers: Profit Margin (NI / Sales = cost control) × Total Assets Turnover (Sales / Assets = capital efficiency) × Equity Multiplier (Assets / Equity = financial leverage = 1 / [1 - L/A]). Increasing any lever raises ROE—though pumping up Equity Multiplier adds bankruptcy risk.',
      ],
      formulaLatex: '\\text{ROE} = \\underbrace{\\frac{\\text{NI}}{\\text{Sales}}}_{\\text{PM}} \\times \\underbrace{\\frac{\\text{Sales}}{\\text{Assets}}}_{\\text{TAT}} \\times \\underbrace{\\frac{\\text{Assets}}{\\text{Equity}}}_{\\text{EM}} \\qquad \\text{InvTO}_{\\text{16e Ch3}} = \\frac{\\text{COGS}}{\\text{Inv}} \\quad\\Big|\\quad \\text{InvTO}_{\\text{Ch12}} = \\frac{\\text{Sales}}{\\text{Inv}}',
      formulaNote: 'Note: Asset/Equity = Total Assets / Common Equity; ROA × Equity Multiplier = ROE whenever there is no preferred stock',
      symbolLegend: [
        { symbol: '100% Bonus', meaning: 'TCJA immediate Year-1 100% expensing of qualified business equipment (App. 11A)' },
        { symbol: 'ROA × EM', meaning: 'Notice (NI/Sales) × (Sales/Assets) collapses neatly into NI / Assets = ROA!' },
        { symbol: 'EM', meaning: 'Equity Multiplier = Total Assets / Common Equity = 1 / (1 - Total Liabilities/Assets)' },
      ],
      deepExplanation: [
        'Practice sliding gracefully between DuPont terms: if a question gives ROA = 12%, Profit Margin = 5%, and ROE = 20% (like Problem 3-6), remember two instant identities: (1) ROA = PM × Total Assets Turnover → 12% = 5% × TAT → TAT = 2.40×; and (2) ROE = ROA × Equity Multiplier → 20% = 12% × EM → EM = 1.67×!',
        'And for Ch 3 Working Capital Ratios, verify DSO too: DSO = Accounts Receivable / (Annual Sales / 365) (note 16e uses a 365-day year!).',
      ],
      walkthrough: {
        title: 'Reconciling COGS vs. Sales Inventory Turnover & DSO (Ch 3 Self-Test)',
        sourceRef: 'Brigham & Ehrhardt 16e · Ch 3 Self-Test (p. 116)',
        scenario: 'A firm has $200M annual sales, $180M COGS, $40M Inventory, and $60M Accounts Receivable. Compute Inventory Turnover (under both 16e Eq. 3-10 and Sales convention) and DSO (365-day year).',
        steps: [
          {
            label: 'Step 1: Compute Both Inventory Turnover Conventions',
            detail: '16e Ch 3 uses COGS ($180M / $40M = 4.50×); alternative Sales convention uses ($200M / $40M = 5.00×).',
            formulaLatex: '\\text{InvTO}_{\\text{COGS}} = \\frac{180}{40} = 4.50\\times, \\qquad \\text{InvTO}_{\\text{Sales}} = \\frac{200}{40} = 5.00\\times',
          },
          {
            label: 'Step 2: Compute Days Sales Outstanding (365-Day Basis)',
            detail: 'Divide AR by daily sales ($200M / 365 = $0.5479M/day).',
            formulaLatex: '\\text{DSO} = \\frac{\\$60\\text{M}}{\\$200\\text{M}/365} = 109.5\\text{ days}',
          },
        ],
        finalAnswer: 'COGS InvTO = 4.50× (Sales InvTO = 5.00×) · DSO = 109.5 days',
      },
      commonMistake: {
        trap: 'Confusing Debt-to-Assets (Interest-bearing Debt / TA) with Total Liabilities-to-Assets when solving Equity Multiplier',
        whyWrong: 'In DuPont, Total Assets = Total Liabilities + Common Equity (assuming $0 preferred), so EM = 1 / [1 - (Total Liabilities / Assets)]—NEVER 1 / (1 - Interest Debt/TA) when Accounts Payable/Accruals exist!',
        howToAvoid: 'Use Total Liabilities / Assets (not narrow debt ratio) inside EM = 1 / (1 - TL/TA), OR compute Assets / Common Equity directly!',
      },
      practice: {
        mcq: {
          id: 'tcja_c5_mcq',
          question: 'Why does Brigham & Ehrhardt 16e Chapter 3 (Eq. 3-10) define Inventory Turnover as COGS / Inventories whereas some financial databases use Sales / Inventories?',
          options: [
            'Because balance sheet inventory is recorded AT COST (matching COGS), though market databases sometimes swap in Sales when COGS isn’t standardized',
            'Because inventory always sells at zero profit margin',
            'Because TCJA requires inventory to be depreciated 100% in Year 1',
            'Because Sales never include accounts receivable',
          ],
          correctIndex: 0,
          explanation: 'Matching cost-valued Inventory against COGS puts numerator and denominator in consistent cost dollars (Ch 3 Eq. 3-10), while Sales/Inventories (used in Ch 12 ST-2 and many instructors’ sheets) uses top-line revenue.',
        },
        numerical: {
          id: 'tcja_c5_num',
          title: 'Problems 3-6 & Ch 3 ST · DuPont Decomposition & Inventory Turnover',
          sourceRef: '16e Problem 3-6 & Ch 3 Self-Test',
          difficulty: 'Core',
          marks: 6,
          prompt: 'Part A (3-6): Gardial & Son has ROA = 12%, Profit Margin = 5%, and ROE = 20% (zero preferred stock). Compute (a) Total Assets Turnover (×), and (b) Equity Multiplier (×).\nPart B (Ch 3 Self-Test): A firm has Sales = $200M, COGS = $180M, Inventory = $40M, and AR = $60M. Compute its 16e Ch 3 COGS-based Inventory Turnover (×) AND its alternative Sales-based Inventory Turnover (×).',
          parts: [
            { id: 'tat', label: 'A1. Gardial Total Assets Turnover (×)', unit: 'x', expected: 2.4, tolerance: 0.05, decimals: 2 },
            { id: 'em', label: 'A2. Gardial Equity Multiplier (×)', unit: 'x', expected: 1.67, tolerance: 0.03, decimals: 2 },
            { id: 'inv_c', label: 'B1. Inventory Turnover (16e COGS / Inv) (×)', unit: 'x', expected: 4.5, tolerance: 0.05, decimals: 2 },
            { id: 'inv_s', label: 'B2. Inventory Turnover (Sales / Inv) (×)', unit: 'x', expected: 5.0, tolerance: 0.05, decimals: 2 },
          ],
          hints: [
            'ROA = Profit Margin × Total Assets Turnover → 12% = 5% × TAT.',
            'ROE = ROA × Equity Multiplier → 20% = 12% × EM.',
          ],
          solutionSteps: [
            {
              label: 'Part A: DuPont Identities',
              detail: 'TAT = 12% / 5% = 2.40×; EM = 20% / 12% = 1.6667 ≈ 1.67×.',
              formulaLatex: 'TAT = \\frac{12\\%}{5\\%} = 2.40\\times, \\quad EM = \\frac{20\\%}{12\\%} = 1.67\\times',
            },
            {
              label: 'Part B: Dual Inventory Turnover Conventions',
              detail: 'COGS-based = $180M / $40M = 4.50×; Sales-based = $200M / $40M = 5.00×.',
              formulaLatex: '\\text{COGS/Inv} = 4.50\\times, \\quad \\text{Sales/Inv} = 5.00\\times',
            },
          ],
        },
      },
    },
  ],
  comparisonTable: {
    title: '2017 TCJA Corporate Tax Rules Summary (16e Ch 2 & 11A)',
    headers: ['Tax Provision', 'Pre-2018 Rule', '2017 TCJA Rule (16e)'],
    rows: [
      {
        feature: 'Corporate Tax Rate',
        columns: ['Progressive up to 35%', 'Flat 21% on all taxable income (AMT repealed)'],
      },
      {
        feature: 'Interest Deductibility',
        columns: ['100% deductible', 'Capped at 30% EBITDA (2018–21) / 30% EBIT (2022+)'],
      },
      {
        feature: 'Operating Losses (NOL)',
        columns: ['2-yr carryback, 20-yr carryforward (100%)', 'NO carryback; indefinite carryforward up to 80% of taxable income'],
      },
      {
        feature: 'Dividends Received (≤20%)',
        columns: ['70% exclusion (10.5% @ 35%)', '50% exclusion (10.5% effective rate @ 21%)'],
      },
      {
        feature: 'Bonus Depreciation',
        columns: ['50% first-year bonus', '100% immediate expensing on eligible property (App. 11A)'],
      },
    ],
  },
  traps: [
    {
      id: 'tcja-trap-nowc',
      title: 'Trap #1: Putting Short-Term Investments or Notes Payable Inside NOWC',
      summary:
        'Using Total Current Assets - Total Current Liabilities to compute NOWC.',
      whyItFails:
        'Total Current Assets includes nonoperating Short-Term Investments; Total Current Liabilities includes investor-supplied Notes Payable. Mixing them corrupts Free Cash Flow!',
      fixSummary:
        'NOWC = (Cash + AR + Inventories) - (Accounts Payable + Accruals). Exclude Short-Term Investments & Notes Payable.',
    },
    {
      id: 'tcja-trap-nol-100',
      title: 'Trap #2: Offsetting 100% of Current Taxable Income With Prior NOLs',
      summary:
        'Using $100M of a $120M prior NOL to wipe out $100M of Year-1 profit completely to $0 tax.',
      whyItFails:
        'Under TCJA, NOLs can offset at most 80% of current taxable income ($80M max), leaving $20M taxable ($4.2M tax) and $40M NOL carried forward.',
      fixSummary:
        'Cap annual NOL offset at 80% × current unadjusted taxable income.',
    },
  ],
  examples: [
    {
      id: 'tcja-ex-1',
      title: 'Apex Corp. 80% Loss Carryforward & 30% Interest Limit',
      sourceRef: 'Brigham & Ehrhardt 16e · Sec 2-9b & Table 2-1',
      description:
        'Apex lost $120M in prior years and earned $100M unadjusted profit in both 2019 and 2020. Also evaluate a firm with $160M EBITDA and $80M interest expense pre-2022.',
      givenData: ['Cumulative prior NOL = $120M', '2019 & 2020 profit = $100M/yr', 'TCJA flat tax = 21%'],
      steps: [
        {
          label: 'Step 1: 2019 Tax with 80% NOL Cap',
          detail: 'Max allowed offset = 80% × $100M = $80M. Remaining unused NOL = $120M - $80M = $40M.',
          formulaLatex: '\\text{Taxable}_{2019} = 100 - 80 = \\$20\\text{M} \\implies \\text{Tax} = 0.21(20) = \\$4.2\\text{M}',
        },
        {
          label: 'Step 2: 2020 Tax with Remaining $40M NOL',
          detail: '80% limit is $80M, but only $40M NOL remains. Offset $40M → taxable income $60M.',
          formulaLatex: '\\text{Tax}_{2020} = 0.21(100 - 40) = \\$12.6\\text{M}',
        },
        {
          label: 'Step 3: 30% EBITDA Interest Cap',
          detail: 'With $160M EBITDA and $80M interest, deductible interest = 30%(160) = $48M; $32M unused interest carries forward.',
          formulaLatex: '\\text{Allowed Int} = 0.30(\\$160\\text{M}) = \\$48\\text{M}, \\quad \\text{Carryforward} = \\$32\\text{M}',
        },
      ],
      finalAnswer: '2019 Tax = $4.2M · 2020 Tax = $12.6M · Interest Cap = $48M',
    },
  ],
  practiceProblems: [
    {
      id: 'tcja_p1',
      title: 'Problem 2-18 · NOPAT, NOWC, Operating Capital, FCF & ROIC',
      sourceRef: '16e Problem 2-18 (Ch 2 MicroDrive-style)',
      difficulty: 'Exam Level',
      marks: 12,
      prompt:
        'A firm reports 2020 EBIT = $945M at a 20% effective tax rate (or check: NOPAT = $756M). Its 2019 and 2020 Balance Sheets show:\n2019: Cash $100M, AR $1,000M, Inv $2,400M, ST Inv $50M, AP $300M, Accruals $200M, Notes Payable $150M, Net Fixed Assets $3,500M.\n2020: Cash $120M, AR $1,100M, Inv $2,680M, ST Inv $60M, AP $350M, Accruals $250M, Notes Payable $180M, Net Fixed Assets $3,850M.\nCompute (a) 2020 NOPAT ($M), (b) 2019 NOWC ($M), (c) 2020 NOWC ($M), (d) 2020 Total Operating Capital ($M), (e) 2020 FCF ($M), and (f) 2020 ROIC (%).',
      parts: [
        { id: 'nopat', label: 'a. 2020 NOPAT ($M)', unit: '$', expected: 756, tolerance: 1, decimals: 0 },
        { id: 'nowc19', label: 'b. 2019 NOWC ($M)', unit: '$', expected: 3000, tolerance: 2, decimals: 0 },
        { id: 'nowc20', label: 'c. 2020 NOWC ($M)', unit: '$', expected: 3300, tolerance: 2, decimals: 0 },
        { id: 'opcap20', label: 'd. 2020 Total Operating Capital ($M)', unit: '$', expected: 7150, tolerance: 2, decimals: 0 },
        { id: 'fcf20', label: 'e. 2020 Free Cash Flow ($M)', unit: '$', expected: 106, tolerance: 2, decimals: 0 },
        { id: 'roic20', label: 'f. 2020 ROIC (%)', unit: '%', expected: 10.57, tolerance: 0.08, decimals: 2 },
      ],
      hints: [
        'Exclude ST Inv ($50M / $60M) and Notes Payable ($150M / $180M) from NOWC!',
        '2019 OpCap = 3,000 + 3,500 = $6,500M; 2020 OpCap = 3,300 + 3,850 = $7,150M → Net Investment = $650M.',
      ],
      solutionSteps: [
        {
          label: 'a–d. NOPAT, NOWC & Total Operating Capital',
          detail: 'NOPAT = 945(0.80) = $756M. NOWC_19 = (100+1000+2400)-(300+200) = $3,000M; NOWC_20 = (120+1100+2680)-(350+250) = $3,300M.',
          formulaLatex: '\\text{OpCap}_{19} = \\$6,500\\text{M}, \\quad \\text{OpCap}_{20} = \\$3,300 + \\$3,850 = \\$7,150\\text{M}',
        },
        {
          label: 'e–f. Free Cash Flow & ROIC',
          detail: 'FCF = $756M - ($7,150M - $6,500M) = $106M. ROIC = $756M / $7,150M = 10.57%.',
          formulaLatex: '\\text{FCF} = 756 - 650 = \\$106\\text{M}, \\quad \\text{ROIC} = \\frac{756}{7,150} = 10.57\\%',
        },
      ],
    },
    {
      id: 'tcja_p2',
      title: 'Problem 2-11 · 50% Intercorporate Dividend Exclusion (21% TCJA Tax)',
      sourceRef: '16e Problem 2-11',
      difficulty: 'Core',
      marks: 6,
      prompt:
        'A corporation has $10,000,000 of taxable operating income plus $1,000,000 in dividends received from another firm (owning <20% of its shares). Under the 2017 TCJA flat 21% corporate tax rate and 50% dividend exclusion:\nCompute (a) Total Taxable Income ($), (b) Tax on the $1,000,000 dividends alone ($), and (c) Total corporate tax bill ($ in millions).',
      parts: [
        { id: 'ti', label: 'a. Total taxable income ($ millions)', unit: '$', expected: 10.5, tolerance: 0.05, decimals: 2 },
        { id: 'divtax', label: 'b. Tax on dividends alone ($)', unit: '$', expected: 105000, tolerance: 100, decimals: 0 },
        { id: 'tottax', label: 'c. Total corporate tax ($ millions)', unit: '$', expected: 2.205, tolerance: 0.01, decimals: 3 },
      ],
      hints: [
        '50% of $1,000,000 = $500,000 is excluded; only $500,000 is added to taxable income.',
        '21% of $500,000 = $105,000 (10.5% effective tax rate on dividends).',
      ],
      solutionSteps: [
        {
          label: 'Step 1: Taxable Dividends & Total Taxable Income',
          detail: 'Taxable portion of dividends = $1,000,000 × (1 - 0.50) = $500,000.',
          formulaLatex: '\\text{Taxable Income} = \\$10.0\\text{M} + \\$0.5\\text{M} = \\$10.50\\text{M}',
        },
        {
          label: 'Step 2: Apply 21% Flat TCJA Tax',
          detail: 'Dividend tax = 0.21 × $500,000 = $105,000. Total tax = 0.21 × $10.50M = $2.205M.',
          formulaLatex: '\\text{Div Tax} = \\$105,000, \\quad \\text{Total Tax} = \\$2.205\\text{M}',
        },
      ],
    },
    {
      id: 'tcja_p3',
      title: 'Problem 2-19 & DuPont Check · 80% NOL Carryforward & DuPont ROE',
      sourceRef: '16e Problem 2-19 + Ch 3 DuPont',
      difficulty: 'Exam Level',
      marks: 8,
      prompt:
        'Part A (2-19): A firm has $500,000 cumulative prior operating losses (NOL) and generates pre-tax operating income of $125,000 in Year 1 and $375,000 in Year 2. Under the 80% TCJA limit, how much NOL remains unused after Year 1 ($), and what is adjusted taxable income in Year 2 ($)?\nPart B: A firm has Net Profit Margin = 4.0%, Total Assets Turnover = 2.0×, and Debt/Assets = 40% (no preferred stock). Compute its DuPont ROE (%).',
      parts: [
        { id: 'rem1', label: 'A1. Remaining unused NOL after Year 1 ($)', unit: '$', expected: 400000, tolerance: 500, decimals: 0 },
        { id: 'ti2', label: 'A2. Adjusted taxable income in Year 2 ($)', unit: '$', expected: 75000, tolerance: 500, decimals: 0 },
        { id: 'roe', label: 'B. DuPont ROE (%)', unit: '%', expected: 13.33, tolerance: 0.1, decimals: 2 },
      ],
      hints: [
        'Year 1 max NOL offset = 80% × $125,000 = $100,000 → $500,000 - $100,000 = $400,000 remaining.',
        'Year 2 max NOL offset = 80% × $375,000 = $300,000 → taxable income = $375,000 - $300,000 = $75,000.',
        'Equity Multiplier = TA / Equity = 1 / (1 - D/A) = 1 / 0.60 = 1.6667.',
      ],
      solutionSteps: [
        {
          label: 'Part A: 80% Carryforward Cap Across 2 Years',
          detail: 'Yr 1 offset = 0.80($125k) = $100k → $400k NOL left. Yr 2 offset = min($400k, 0.80 × $375k) = $300k → $75k taxable ($100k NOL left).',
          formulaLatex: '\\text{Taxable}_{Y2} = \\$375,000 - \\$300,000 = \\$75,000',
        },
        {
          label: 'Part B: DuPont ROE',
          detail: 'Equity Multiplier = 1 / (1 - 0.40) = 1.6667.',
          formulaLatex: 'ROE = 4.0\\% \\times 2.0 \\times \\frac{1}{0.60} = 13.33\\%',
        },
      ],
    },
  ],
};
