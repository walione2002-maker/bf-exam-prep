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
