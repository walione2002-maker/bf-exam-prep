import type { ModuleSectionContent } from '../../types';

export const capitalBudgetingData: ModuleSectionContent = {
  id: 'capital-budgeting',
  overview:
    'The Basics of Capital Budgeting (Syllabus Ch 11 · Brigham & Ehrhardt 16e Ch 10) evaluates long-term corporate investments using six metrics: NPV, IRR, MIRR, Profitability Index (PI), Regular Payback, and Discounted Payback. Master NPV profiles, crossover rates, ranking conflicts, nonnormal multiple IRRs, and unequal-life Replacement Chain vs. EAA.',
  learningGoals: [
    'Compute NPV, IRR, MIRR, Profitability Index (PI), Payback Period, and Discounted Payback Period for any project cash flow stream.',
    'Explain why NPV and IRR always agree on independent projects (normal cash flows) yet can conflict on mutually exclusive projects when WACC is below the Crossover Rate.',
    'Resolve multiple IRRs on nonnormal cash flows (two or more sign changes) using NPV and MIRR.',
    'Evaluate mutually exclusive projects with unequal lives using both Replacement Chain (common life) and Equivalent Annual Annuity (EAA), plus optimal Economic Life.',
  ],
  analogy: {
    title: 'Buying a Cash Machine — Total Profit vs. Percentage Speed',
    headline: 'A 50% return on a $10 lemonade stand yields $5; a 20% return on a $1,000 café yields $200.',
    paragraphs: [
      'When two projects are INDEPENDENT (you can do both), accept every project that adds positive dollar wealth (NPV > 0, which matches IRR > WACC and PI > 1).',
      'When two projects are MUTUALLY EXCLUSIVE (you can pick only ONE—like building a café OR a lemonade stand on the same corner), IRR measures percentage speed while NPV measures ACTUAL DOLLAR WEALTH created for shareholders. Always pick the higher NPV!',
    ],
    takeaway:
      'NPV assumes intermediate cash flows are reinvested at the realistic cost of capital (WACC). IRR assumes reinvestment at the project’s own high IRR—which biases IRR toward short-term or small projects.',
  },
  keyFormulas: [
    {
      label: 'Net Present Value & Profitability Index',
      latex: '\\text{NPV} = \\sum_{t=0}^N \\frac{CF_t}{(1 + r)^t} \\qquad \\text{PI} = \\frac{\\sum_{t=1}^N \\frac{CF_t}{(1+r)^t}}{|CF_0|} = 1 + \\frac{\\text{NPV}}{|CF_0|}',
      note: 'Accept if NPV > 0 (PI > 1.0); pick highest NPV if mutually exclusive',
    },
    {
      label: 'Internal Rate of Return (IRR)',
      latex: '\\sum_{t=0}^N \\frac{CF_t}{(1 + \\text{IRR})^t} = 0',
      note: 'Discount rate forcing NPV = 0; can yield multiple roots for nonnormal CFs',
    },
    {
      label: 'Modified Internal Rate of Return (MIRR)',
      latex: '\\sum_{t=0}^N \\frac{COF_t}{(1+r)^t} = \\frac{\\sum_{t=0}^N CIF_t(1+r)^{N-t}}{(1 + \\text{MIRR})^N}',
      note: 'Reinvests inflows at WACC (r); always produces a unique single rate!',
    },
    {
      label: 'Payback & Equivalent Annual Annuity (EAA)',
      latex: '\\text{Payback} = \\text{Years before recovery} + \\frac{\\text{Unrecovered Cost}}{\\text{CF in recovery yr}} \\qquad \\text{EAA} = \\frac{\\text{NPV}}{PVIFA_{r, N}}',
      note: 'EAA annualizes unequal-life project NPVs for fair comparison',
    },
  ],
  mentalModelTitle: 'Decision Rules, Crossover Conflicts & Unequal Lives',
  mentalModelPoints: [
    {
      title: '1. Independent vs. Mutually Exclusive Rule',
      detail:
        'For independent projects with normal cash flows, NPV > 0 ⇔ IRR > WACC ⇔ MIRR > WACC ⇔ PI > 1.0 (they NEVER disagree!). For mutually exclusive projects, ALWAYS select the project with the highest positive NPV.',
    },
    {
      title: '2. Why NPV Profiles Cross (Timing & Scale Conflicts)',
      detail:
        'Long-term projects (big back-loaded cash flows) have steeper NPV profiles than short-term projects. At the Crossover Rate (IRR of incremental cash flows ΔCF = CF_A - CF_B), both projects have equal NPV. To the LEFT of the crossover rate (WACC < Crossover), NPV and IRR rank the projects OPPOSITELY!',
      formulaLatex: '\\text{Crossover Rate} = \\text{IRR}(CF_A - CF_B)',
    },
    {
      title: '3. MIRR Fixes Both Reinvestment Bias & Multiple IRRs',
      detail:
        'MIRR compounds all positive inflows forward to Year N at WACC (Terminal Value), discounts all negative outflows back to t = 0 at WACC (PV of Costs), and solves (TV / PV_Costs)^(1/N) - 1. For equal-scale, equal-life projects, MIRR ALWAYS agrees with NPV!',
      formulaLatex: '\\text{MIRR} = \\left(\\frac{TV_{\\text{inflows}}}{PV_{\\text{outflows}}}\\right)^{1/N} - 1',
    },
    {
      title: '4. Nonnormal Cash Flows & Multiple IRRs',
      detail:
        'Descartes’ Rule of Signs: each sign change in cash flows can produce another positive real IRR (e.g., strip mine or pavilion teardown: - + - produces TWO IRRs). Never rely on IRR for nonnormal cash flows—use NPV and MIRR.',
    },
    {
      title: '5. Unequal Lives (Replacement Chain vs. EAA) & Economic Life',
      detail:
        'If repeatable mutually exclusive projects have unequal lives (e.g., 5 yrs vs 10 yrs), repeat the shorter project to a common horizon (Replacement Chain) OR compute each project’s Equivalent Annual Annuity (EAA = NPV / PVIFA). Also check early termination salvage values to find optimal Economic Life (the horizon maximizing NPV).',
      formulaLatex: '\\text{NPV}_{\\text{extended}} = \\text{NPV}_1 + \\frac{\\text{NPV}_1}{(1+r)^k}',
    },
  ],
  comparisonTable: {
    title: 'All 6 Capital Budgeting Methods Side-by-Side (GPC Projects S & L @ 10% WACC)',
    headers: ['Metric', 'Project S (Short)', 'Project L (Long)', 'Exam Rule / Insight'],
    rows: [
      {
        feature: 'NPV (10%)',
        columns: ['$804.38', '$1,000.57', 'GOLD STANDARD → Choose Project L'],
      },
      {
        feature: 'IRR',
        columns: ['14.7%', '13.5%', 'Conflicts below 11.7% crossover rate!'],
      },
      {
        feature: 'MIRR (10%)',
        columns: ['12.1%', '12.7%', 'Matches NPV ranking (equal scale & life)'],
      },
      {
        feature: 'Profitability Index',
        columns: ['1.08', '1.10', 'Fails on scale differences; good for capital rationing'],
      },
      {
        feature: 'Regular Payback',
        columns: ['2.21 yrs', '3.42 yrs', 'Ignores TVM & post-payback cash flows'],
      },
      {
        feature: 'Discounted Payback',
        columns: ['3.21 yrs', '3.83 yrs', 'Includes TVM, still ignores post-payback CFs'],
      },
    ],
  },
  traps: [
    {
      id: 'cb-trap-irr-conflict',
      title: 'Trap #1: Picking the Higher IRR Over the Higher NPV on Mutually Exclusive Projects',
      summary:
        'Choosing Project S (IRR 14.7%, NPV $804) instead of Project L (IRR 13.5%, NPV $1,001) at 10% WACC.',
      whyItFails:
        'IRR implicitly assumes S’s early cash flows reinvest at 14.7%, whereas the firm only reinvests at WACC = 10%. Picking S leaves $196 of shareholder wealth on the table.',
      fixSummary:
        'Whenever projects are mutually exclusive, ALWAYS choose the project with the highest positive NPV.',
    },
    {
      id: 'cb-trap-mirr-t0',
      title: 'Trap #2: Forgetting Negative Future Cash Flows When Computing MIRR',
      summary:
        'Leaving a Year-2 decommissioning outflow inside Terminal Value instead of discounting all negative cash flows to PV of Costs.',
      whyItFails:
        'Brigham & Ehrhardt Eq. 10-3 requires discounting ALL negative cash flows (COF_t) back to t = 0 at WACC and compounding ONLY positive inflows (CIF_t) forward to Year N.',
      fixSummary:
        'Separate signs cleanly: negative cash flows → PV_outflows at WACC; positive cash flows → TV_inflows at WACC.',
    },
    {
      id: 'cb-trap-unequal-raw-npv',
      title: 'Trap #3: Comparing Raw NPVs of Repeatable Unequal-Life Machines Without Replacement Chain / EAA',
      summary:
        'Picking a 10-year machine ($9.26M NPV) over a 5-year machine ($6.42M NPV per 5-yr cycle) without repeating the 5-year cycle.',
      whyItFails:
        'Two consecutive 5-year cycles generate $6.42M + $6.42M/(1.12)^5 = $12.76M extended NPV, beating the 10-year machine by $3.50M!',
      fixSummary:
        'Use Replacement Chain (common life) or EAA whenever mutually exclusive repeatable projects have different lives.',
    },
  ],
  examples: [
    {
      id: 'cb-ex-1',
      title: 'Nonnormal Cash Flows & Multiple IRRs (Strip Mine / Pavilion)',
      sourceRef: 'Brigham & Ehrhardt 16e · Problem 10-19 & Mini Case j',
      description:
        'Project P costs $0.8M at t = 0, generates +$5.0M at t = 1, and requires -$5.0M teardown cost at t = 2. WACC = 10%. Find NPV, both IRRs, and MIRR.',
      givenData: ['CF_0 = -$0.8M, CF_1 = +$5.0M, CF_2 = -$5.0M', 'WACC = 10%'],
      steps: [
        {
          label: 'Step 1: Compute NPV at 10%',
          detail: 'Discount all cash flows at 10%. Since NPV < 0, REJECT.',
          formulaLatex: '\\text{NPV} = -0.8 + \\frac{5.0}{1.10} - \\frac{5.0}{1.10^2} = -0.8 + 4.5455 - 4.1322 = -\\$0.3868\\text{M}',
        },
        {
          label: 'Step 2: Solve Quadratic for Both IRRs',
          detail: 'Solve -0.8(1+r)^2 + 5.0(1+r) - 5.0 = 0 → (1+r) = 1.25 or 5.0.',
          formulaLatex: '\\text{IRR}_1 = 25.0\\%, \\qquad \\text{IRR}_2 = 400.0\\%',
        },
        {
          label: 'Step 3: Resolve Ambiguity with MIRR (10%)',
          detail: 'PV of outflows = 0.8 + 5.0/1.10^2 = $4.9322M; TV of inflows = 5.0(1.10) = $5.50M.',
          formulaLatex: '\\text{MIRR} = \\left(\\frac{5.50}{4.9322}\\right)^{1/2} - 1 = 5.60\\% < 10\\% \\implies \\text{REJECT}',
        },
      ],
      finalAnswer: 'NPV = -$0.387M (Reject) · Multiple IRRs = 25% & 400% · MIRR = 5.60%',
    },
    {
      id: 'cb-ex-2',
      title: 'Unequal Lives: Replacement Chain & EAA (Shao Airlines)',
      sourceRef: 'Brigham & Ehrhardt 16e · Problem 10-16',
      description:
        'Shao Airlines compares Plane A (5-yr life, cost $100M, CF = $30M/yr) vs. Plane B (10-yr life, cost $132M, CF = $25M/yr) for a 10-year route at WACC = 12%.',
      givenData: ['Plane A: 5 yrs, -$100M, +$30M/yr', 'Plane B: 10 yrs, -$132M, +$25M/yr', 'WACC = 12%'],
      steps: [
        {
          label: 'Step 1: Single-Cycle NPVs',
          detail: 'PVIFA(12%, 5) = 3.604776; PVIFA(12%, 10) = 5.650223.',
          formulaLatex: '\\text{NPV}_A(5\\text{ yr}) = -100 + 30(3.60478) = \\$8.143\\text{M}; \\quad \\text{NPV}_B(10\\text{ yr}) = -132 + 25(5.65022) = \\$9.256\\text{M}',
        },
        {
          label: 'Step 2: Replacement Chain (Repeat Plane A at Year 5)',
          detail: 'Add PV of second 5-year cycle discounted back from Year 5.',
          formulaLatex: '\\text{Extended NPV}_A = 8.143 + \\frac{8.143}{1.12^5} = 8.143 + 4.621 = \\$12.76\\text{M} > \\$9.26\\text{M}',
        },
        {
          label: 'Step 3: Equivalent Annual Annuity (EAA) Check',
          detail: 'Divide single-cycle NPV by each plane’s respective PVIFA.',
          formulaLatex: '\\text{EAA}_A = \\frac{8.143}{3.60478} = \\$2.26\\text{M/yr}, \\quad \\text{EAA}_B = \\frac{9.256}{5.65022} = \\$1.64\\text{M/yr}',
        },
      ],
      finalAnswer: 'Choose Plane A: Extended NPV = $12.76M (EAA = $2.26M) vs. Plane B $9.26M ($1.64M)',
    },
  ],
  practiceProblems: [
    {
      id: 'cb_p1',
      title: 'Problem ST-1 · Hittle Company Full 6-Metric Evaluation',
      sourceRef: '16e Ch 10 ST-1',
      difficulty: 'Exam Level',
      marks: 14,
      prompt:
        'Each project costs $10,000 at t = 0, and WACC = 12%. Project X cash flows (Years 1–4): [$6,500, $3,000, $3,000, $1,000]. Project Y cash flows (Years 1–4): [$3,500, $3,500, $3,500, $3,500].\nCalculate Project X’s (a) Regular Payback (yrs), (b) NPV ($), (c) IRR (%), (d) MIRR (%), (e) PI, plus (f) the Crossover Rate (%) between X and Y.',
      parts: [
        { id: 'pbx', label: 'a. Project X regular payback (years)', unit: 'yrs', expected: 2.17, tolerance: 0.03, decimals: 2 },
        { id: 'npvx', label: 'b. Project X NPV at 12% ($)', unit: '$', expected: 966.01, tolerance: 1.0, decimals: 2 },
        { id: 'irrx', label: 'c. Project X IRR (%)', unit: '%', expected: 18.0, tolerance: 0.2, decimals: 2 },
        { id: 'mirrx', label: 'd. Project X MIRR at 12% (%)', unit: '%', expected: 14.61, tolerance: 0.1, decimals: 2 },
        { id: 'pix', label: 'e. Project X Profitability Index', unit: 'ratio', expected: 1.097, tolerance: 0.01, decimals: 3 },
        { id: 'cross', label: 'f. Crossover rate between X & Y (%)', unit: '%', expected: 6.2, tolerance: 0.2, decimals: 2 },
      ],
      hints: [
        'For Project X payback: after 2 years, $6,500 + $3,000 = $9,500 recovered → $500 left out of Year 3’s $3,000 = 2 + 500/3000.',
        'For Crossover rate: compute IRR of (CF_X - CF_Y) = [0, +3000, -500, -500, -2500].',
      ],
      solutionSteps: [
        {
          label: 'Payback & NPV (Project X)',
          detail: 'Unrecovered after Yr 2 = $500 → 2 + 500/3,000 = 2.17 yrs. NPV_X = -10000 + 6500/1.12 + 3000/1.12^2 + 3000/1.12^3 + 1000/1.12^4 = $966.01.',
          formulaLatex: 'NPV_X = \\$966.01, \\quad PI_X = \\frac{10,966.01}{10,000} = 1.097',
        },
        {
          label: 'IRR, MIRR & Crossover Rate',
          detail: 'TV_X = 6500(1.12)^3 + 3000(1.12)^2 + 3000(1.12) + 1000 = $17,255.23 → MIRR = (17,255.23/10,000)^(1/4) - 1 = 14.61%.',
          formulaLatex: 'IRR_X = 18.0\\%, \\quad MIRR_X = 14.61\\%, \\quad \\text{Crossover} = 6.2\\%',
        },
      ],
    },
    {
      id: 'cb_p2',
      title: 'Problem 10-21 · Scale/Timing Conflict, Discounted Payback & Crossover',
      sourceRef: '16e Problem 10-21',
      difficulty: 'Challenge',
      marks: 14,
      prompt:
        'Each project requires $25M upfront (t = 0) at WACC = 10%. Cash flows (Years 1–4, in $M): Project A = [5, 10, 15, 20]; Project B = [20, 10, 8, 6].\nFind (a) Project A Regular Payback (yrs), (b) Project A Discounted Payback at 10% (yrs), (c) NPV_A at 10% ($M), (d) NPV_B at 10% ($M), (e) Crossover Rate (%), and (f) MIRR_A at 10% (%).',
      parts: [
        { id: 'pba', label: 'a. Project A regular payback (yrs)', unit: 'yrs', expected: 2.67, tolerance: 0.03, decimals: 2 },
        { id: 'dpba', label: 'b. Project A discounted payback (yrs)', unit: 'yrs', expected: 3.07, tolerance: 0.04, decimals: 2 },
        { id: 'npva', label: 'c. NPV_A at 10% ($M)', unit: '$', expected: 12.74, tolerance: 0.1, decimals: 2 },
        { id: 'npvb', label: 'd. NPV_B at 10% ($M)', unit: '$', expected: 11.55, tolerance: 0.1, decimals: 2 },
        { id: 'cross', label: 'e. Crossover rate (%)', unit: '%', expected: 13.53, tolerance: 0.15, decimals: 2 },
        { id: 'mirra', label: 'f. MIRR_A at 10% (%)', unit: '%', expected: 21.93, tolerance: 0.1, decimals: 2 },
      ],
      hints: [
        'Discounted CFs for A at 10%: Yr1 = 4.545, Yr2 = 8.264, Yr3 = 11.270 (cumul = 24.080), Yr4 = 13.660 → 3 + (25 - 24.080)/13.660 = 3.07 yrs.',
        'At 10% (< 13.53% crossover), NPV_A ($12.74M) > NPV_B ($11.55M) even though IRR_B (36.15%) > IRR_A (27.27%)!',
      ],
      solutionSteps: [
        {
          label: 'Paybacks & NPVs at 10%',
          detail: 'Regular PB_A = 2 + 10/15 = 2.67 yrs. Discounted CFs sum to $24.08M after Yr 3 → DPB_A = 3 + 0.92/13.66 = 3.07 yrs.',
          formulaLatex: 'NPV_A = \\$12.74\\text{M}, \\quad NPV_B = \\$11.55\\text{M}',
        },
        {
          label: 'Crossover Rate & MIRR_A',
          detail: 'IRR(A - B) = IRR([0, -15, 0, +7, +14]) = 13.53%. TV_A = 5(1.1)^3 + 10(1.1)^2 + 15(1.1) + 20 = $55.255M.',
          formulaLatex: 'MIRR_A = \\left(\\frac{55.255}{25}\\right)^{1/4} - 1 = 21.93\\%',
        },
      ],
    },
    {
      id: 'cb_p3',
      title: 'Problem 10-18 · Filkins Fabric Unequal-Life Replacement Chain & EAA',
      sourceRef: '16e Problem 10-18',
      difficulty: 'Exam Level',
      marks: 10,
      prompt:
        'Filkins Fabric compares Machine 190-3 (cost $190,000, 3-yr life, CF = $87,000/yr) vs. Machine 360-6 (cost $360,000, 6-yr life, CF = $98,300/yr). WACC = 14%. Assume machine prices remain constant.\nCompute (a) Extended 6-yr NPV of 190-3 ($), (b) NPV of 360-6 ($), (c) EAA of 190-3 ($), and (d) EAA of 360-6 ($).',
      parts: [
        { id: 'ext190', label: 'a. Extended 6-yr NPV of 190-3 ($)', unit: '$', expected: 20070, tolerance: 25, decimals: 0 },
        { id: 'npv360', label: 'b. NPV of 360-6 ($)', unit: '$', expected: 22256, tolerance: 25, decimals: 0 },
        { id: 'eaa190', label: 'c. EAA of 190-3 ($)', unit: '$', expected: 5161.02, tolerance: 5, decimals: 2 },
        { id: 'eaa360', label: 'd. EAA of 360-6 ($)', unit: '$', expected: 5723.3, tolerance: 5, decimals: 2 },
      ],
      hints: [
        'Single-cycle NPV of 190-3: -190,000 + 87,000 × PVIFA(14%, 3) = $11,981.36.',
        'Extended 6-yr NPV of 190-3 = 11,981.36 + 11,981.36 / (1.14)^3.',
      ],
      solutionSteps: [
        {
          label: 'Replacement Chain (6-Year Common Life)',
          detail: '190-3 single-cycle NPV = $11,981.36. Repeating at Year 3 adds $11,981.36 / 1.14^3 = $8,087.07 → Total = $20,068.43 (~$20,070).',
          formulaLatex: 'NPV_{360-6} = -360,000 + 98,300\\left[\\frac{1-1.14^{-6}}{0.14}\\right] = \\$22,256',
        },
        {
          label: 'Equivalent Annual Annuity (EAA)',
          detail: 'PVIFA(14%, 3) = 2.321632; PVIFA(14%, 6) = 3.888668.',
          formulaLatex: 'EAA_{190-3} = \\frac{11,981.36}{2.321632} = \\$5,161.02, \\quad EAA_{360-6} = \\frac{22,256}{3.888668} = \\$5,723.30',
        },
      ],
    },
  ],
};
