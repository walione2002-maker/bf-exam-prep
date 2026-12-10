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
  conceptSections: [
    {
      id: 'cb-c1',
      number: '01',
      title: 'Net Present Value (NPV) & Profitability Index (PI)',
      subtitle: 'Measuring exact dollar wealth created for shareholders—and relative bang-for-the-buck per dollar invested.',
      intuition: [
        'Every company’s fundamental goal is maximizing intrinsic shareholder wealth—NOT chasing flashy percentages. Net Present Value (NPV) answers a concrete dollar question: "If I subtract today’s upfront cost from the present value of all future after-tax cash inflows discounted at WACC, how many EXTRA dollars of pure wealth does this project add to the firm right now?"',
        'Why is WACC the exact hurdle rate? Suppose WACC = 10% and a $40,000 project returns future inflows whose Present Value at 10% is $42,409.77. Paying investors their required 10% takes $40,000 worth of PV—leaving $2,409.77 of surplus value belonging 100% to existing stockholders! So NPV > 0 immediately increases firm value by +NPV.',
        'Profitability Index (PI) simply turns that same PV comparison into a ratio: PV of Future Cash Flows / Initial Cost (= 1 + NPV / |CF_0|). A PI of 1.06 means each $1.00 invested produces $1.06 in present value. It agrees with NPV on accept/reject (PI > 1 ⇔ NPV > 0) and helps rank projects under strict capital rationing, though NPV remains king for picking among mutually exclusive choices of different sizes.',
      ],
      formulaLatex: '\\text{NPV} = CF_0 + \\sum_{t=1}^N \\frac{CF_t}{(1 + r)^t} \\qquad \\text{PI} = \\frac{\\sum_{t=1}^N \\frac{CF_t}{(1+r)^t}}{|CF_0|} = 1 + \\frac{\\text{NPV}}{|CF_0|}',
      formulaNote: 'Accept independent projects whenever NPV > $0 (equivalently, PI > 1.0); for mutually exclusive, pick HIGHEST positive NPV',
      symbolLegend: [
        { symbol: 'CF_0', meaning: 'Initial investment outlay at t = 0 (entered negative, e.g., -$40,000)' },
        { symbol: 'r', meaning: 'Project’s risk-adjusted cost of capital (WACC)' },
        { symbol: 'PI', meaning: 'Present value generated per $1.00 of initial cost' },
      ],
      deepExplanation: [
        'Notice why NPV relies on the most realistic reinvestment assumption in finance: NPV implicitly assumes intermediate cash inflows earned in Year 1, Year 2, etc. are reinvested at the firm’s cost of capital (WACC)—meaning the marginal rate available in competitive capital markets!',
        'Watch out for a scale error on PI vs. NPV: Project Small costs $10 and pays $15 PV (PI = 1.50, NPV = +$5); Project Big costs $1,000 and pays $1,200 PV (PI = 1.20, NPV = +$200). If mutually exclusive, PI blindly prefers Project Small even though Project Big creates $195 MORE wealth for shareholders! Never pick PI over NPV for mutually exclusive projects.',
      ],
      walkthrough: {
        title: 'Computing NPV & PI on an Independent Project (Ch 10 Prob 10-8 Truck)',
        sourceRef: 'Brigham & Ehrhardt 16e · Prob 10-8',
        scenario: 'Edelman Engineering considers a truck costing $17,100 at t = 0 that produces $5,100/year after-tax cash flows for 5 years at WACC = 14%. Find NPV and PI.',
        steps: [
          {
            label: 'Step 1: Compute PV of 5-Year $5,100 Annuity at 14%',
            detail: 'PVIFA(14%, 5) = [1 - 1.14^(-5)] / 0.14 = 3.433081. Multiply by $5,100 = $17,508.71.',
            formulaLatex: 'PV(\\text{Inflows}) = \\$5,100(3.433081) = \\$17,508.71',
          },
          {
            label: 'Step 2: Subtract Cost for NPV & Divide for PI',
            detail: 'NPV = $17,508.71 - $17,100 = +$408.71 (≈ $409). PI = $17,508.71 / $17,100 = 1.024.',
            formulaLatex: '\\text{NPV} = \\$409 > 0\\; (\\text{Accept!}), \\qquad \\text{PI} = \\frac{17,508.71}{17,100} = 1.024',
          },
        ],
        finalAnswer: 'NPV = +$409 · PI = 1.024 → Accept',
        manualFormula: 'NPV = −17,100 + 5,100 × [1 − 1.14^(-5)] / 0.14 = −17,100 + 17,508.71 = $408.71',
      },
      commonMistake: {
        trap: 'Including CF_0 INSIDE the future-cash-flow numerator of PI, OR choosing higher PI over higher NPV on mutually exclusive scale differences',
        whyWrong: 'Dividing NPV (rather than PV_Future) by |CF_0| gives 0.06 instead of 1.06; and scale bias causes PI to pick smaller profitable projects over larger wealthier ones.',
        howToAvoid: 'Use PI = 1 + (NPV / |CF_0|), and whenever projects are mutually exclusive, ALWAYS default to highest positive NPV.',
      },
      practice: {
        mcq: {
          id: 'cb_c1_mcq',
          question: 'Suppose Management evaluates two MUTUALLY EXCLUSIVE projects of different initial cost: Project Micro ($1,000 cost, NPV = $500, PI = 1.50) vs. Project Macro ($10,000 cost, NPV = $2,500, PI = 1.25). Under no capital rationing, which maximizes shareholder wealth?',
          options: [
            'Project Micro, because its PI of 1.50 gives higher return per dollar',
            'Project Macro, because in mutually exclusive choices the project with higher positive dollar NPV ($2,500 vs. $500) directly adds more firm value',
            'Both should be accepted because both have PI > 1.0',
            'Neither, unless both have PI above 1.40',
          ],
          correctIndex: 1,
          explanation: 'Mutually exclusive means ONLY ONE can be chosen. NPV measures exact net dollar wealth created (+$2,500 vs +$500), whereas PI ignores scale!',
        },
        numerical: {
          id: 'cb_c1_num',
          title: 'Problems 10-1 & 10-4 · Project NPV & Profitability Index',
          sourceRef: '16e Problems 10-1 & 10-4',
          difficulty: 'Core',
          marks: 6,
          prompt: 'A project has an initial cost of $40,000 at t = 0, expected net cash inflows of $9,000 per year for 7 years, and a cost of capital of 11%. Compute (a) the project’s NPV ($), and (b) its Profitability Index (PI).',
          parts: [
            { id: 'npv', label: 'a. Project NPV at 11% ($)', unit: '$', expected: 2409.77, tolerance: 2.0, decimals: 2 },
            { id: 'pi', label: 'b. Profitability Index (PI)', unit: 'ratio', expected: 1.06, tolerance: 0.005, decimals: 3 },
          ],
          hints: [
            'PVIFA(11%, 7) = [1 - 1.11^(-7)] / 0.11 = 4.712196. Multiply by $9,000 to get PV of inflows = $42,409.77.',
            'PI = PV(inflows) / Cost = $42,409.77 / $40,000 (or 1 + 2,409.77 / 40,000).',
          ],
          manualFormula: 'NPV = −40,000 + 9,000 × [1 − 1.11^(-7)] / 0.11 = −40,000 + 42,409.77 = $2,409.77',
          solutionSteps: [
            {
              label: 'a. Discount 7-Year $9,000 Annuity at 11%',
              detail: 'PV of future inflows = $9,000 × 4.712196 = $42,409.77.',
              formulaLatex: '\\text{NPV} = -\\$40,000 + \\$42,409.77 = \\$2,409.77',
            },
            {
              label: 'b. Profitability Index',
              detail: 'Divide $42,409.77 PV of inflows by $40,000 cost.',
              formulaLatex: '\\text{PI} = \\frac{\\$42,409.77}{\\$40,000} = 1.060',
            },
          ],
        },
      },
    },
    {
      id: 'cb-c2',
      number: '02',
      title: 'Internal Rate of Return (IRR) & The Reinvestment Rate Fallacy',
      subtitle: 'Understanding the exact breakeven rate where NPV = 0—and why IRR’s embedded reinvestment assumption is flawed.',
      intuition: [
        'Executives love talking in percentages rather than dollars: "What percent return does this factory yield?" That percentage break-even rate is the Internal Rate of Return (IRR)—the exact discount rate that forces NPV to hit zero! Notice its mathematical parallel to bonds: IRR on a corporate project is the exact same math as Yield to Maturity (YTM) on a bond!',
        'For any standalone (independent) project with normal cash flows (one initial outflow followed by all inflows), IRR gives the exact same accept/reject answer as NPV: whenever IRR > WACC, NPV > 0!',
        'Where does IRR stumble? Hidden inside the IRR math is an extreme assumption: IRR mathematically assumes all intermediate cash inflows paid in Years 1, 2, ... can be reinvested at the project’s OWN high IRR (say 25% or 36%)! In contrast, NPV realistically assumes cash inflows earn only the firm’s cost of capital WACC (say 10%–12%). Because NPV’s reinvestment assumption is grounded in market reality, ALWAYS pick higher NPV over higher IRR if two mutually exclusive choices disagree!',
      ],
      formulaLatex: '\\sum_{t=0}^N \\frac{CF_t}{(1 + \\text{IRR})^t} = 0 \\qquad \\text{Independent Normal Rule: } \\text{IRR} > \\text{WACC} \\iff \\text{NPV} > 0',
      formulaNote: 'Important independence fact: IRR depends ONLY on project cash flows (it does NOT change when WACC changes!)',
      symbolLegend: [
        { symbol: 'IRR', meaning: 'Exact discount rate forcing a project’s Net Present Value to $0.00' },
        { symbol: 'Reinvestment Bias', meaning: 'IRR assumes intermediate CFs earn IRR; NPV assumes they earn WACC' },
      ],
      deepExplanation: [
        'Notice Question 10-4’s classic exam insight: "Would changes in the cost of capital WACC ever cause a change in the IRR ranking of two projects?" NO! Look closely at the IRR equation: WACC never even enters the IRR calculation! Rising WACC moves you along the horizontal axis of an NPV profile, changing NPV rankings—yet both projects’ horizontal-axis intercepts (their IRRs) remain frozen in place.',
        'Also watch tie-breakers like Problem 10-9 (Davis Forklifts): what if two mutually exclusive options have the EXACT SAME 18% IRR, yet one costs $22,000 (electric forklift) and the other costs $17,500 (gas forklift)? Both yield 18% on different amounts of capital—only NPV exposes that the larger electric forklift earns $804 more dollar wealth ($3,861 vs $3,057) above the 12% cost of capital!',
      ],
      walkthrough: {
        title: 'Resolving Tied IRRs via NPV (Davis Forklifts Prob 10-9)',
        sourceRef: 'Brigham & Ehrhardt 16e · Prob 10-9',
        scenario: 'Davis compares a Gas Forklift (-$17,500, +$5,000/yr for 6 yrs) vs. an Electric Forklift (-$22,000, +$6,290/yr for 6 yrs) at 12% WACC. Compare IRR and NPV.',
        steps: [
          {
            label: 'Step 1: Verify Both Have Identical ~18% IRR',
            detail: 'PVIFA(IRR, 6) = 17,500/5,000 = 3.50 and 22,000/6,290 = 3.4976 → both solve to IRR = 18.0%!',
            formulaLatex: '\\text{IRR}_G \\approx 18.0\\%, \\qquad \\text{IRR}_E \\approx 18.0\\%',
          },
          {
            label: 'Step 2: Break Tie With NPV at 12% WACC',
            detail: 'PVIFA(12%, 6) = 4.111407. Electric earns $3,861 vs. Gas $3,057.',
            formulaLatex: '\\text{NPV}_E = -22,000 + 6,290(4.1114) = \\$3,861 > \\text{NPV}_G = \\$3,057',
          },
        ],
        finalAnswer: 'IRRs tie at 18% · Pick Electric Forklift ($3,861 > $3,057 NPV)',
        manualFormula: 'Set PVIFA(r, 6) = 17,500/5,000 = 3.50 → test 18%: [1 − 1.18^(-6)]/0.18 = 3.4976 ≈ 3.50 → IRR ≈ 18.00%',
      },
      commonMistake: {
        trap: 'Claiming a higher WACC lowers a project’s IRR, OR picking small high-IRR projects over larger higher-NPV projects',
        whyWrong: 'IRR is purely intrinsic to the cash flows—raising WACC lowers NPV, NEVER IRR!',
        howToAvoid: 'Remember: WACC is the hurdle bar you compare IRR against, not an input inside the IRR formula.',
      },
      practice: {
        mcq: {
          id: 'cb_c2_mcq',
          question: 'Suppose the Federal Reserve raises interest rates, increasing a company’s WACC from 9% to 13%. How does this change a normal project’s NPV and IRR?',
          options: [
            'Both NPV and IRR decrease',
            'NPV decreases, while the project’s IRR remains completely unchanged',
            'IRR decreases to stay above WACC while NPV stays constant',
            'NPV increases because intermediate inflows compound faster',
          ],
          correctIndex: 1,
          explanation: 'WACC is the discount rate in NPV, so higher WACC cuts NPV. IRR depends ONLY on the project’s own CF_0..CF_N cash flows—it never moves when WACC shifts!',
        },
        numerical: {
          id: 'cb_c2_num',
          title: 'Problems 10-2 & 10-9 · Project IRR & Tied-IRR Resolution',
          sourceRef: '16e Problems 10-2 & 10-9',
          difficulty: 'Core',
          marks: 6,
          prompt: 'Part A (10-2): Using Problem 10-1’s cash flows (-$40,000 initial cost followed by $9,000/yr for 7 years), compute the project’s IRR (%).\nPart B (10-9): For Davis Industries’ Electric Forklift (cost $22,000, inflows $6,290/yr for 6 years, WACC = 12%), compute its NPV ($) demonstrating why it beats the Gas Forklift ($3,057 NPV) despite both having an 18% IRR.',
          parts: [
            { id: 'irr102', label: 'a. Project 10-2 IRR (%)', unit: '%', expected: 12.84, tolerance: 0.1, decimals: 2 },
            { id: 'npvE', label: 'b. Electric Forklift NPV at 12% ($)', unit: '$', expected: 3861, tolerance: 10, decimals: 0 },
          ],
          hints: [
            'Part A: Set 40,000 = 9,000 × PVIFA(IRR, 7) → PVIFA = 4.4444; test r = 12% (4.5638) & r = 13% (4.4226) and interpolate.',
            'Part B: -22,000 + 6,290 × [1 - 1.12^(-6)] / 0.12.',
          ],
          manualFormula: 'PVIFA(IRR,7) = 40,000/9,000 = 4.4444 → 12% (4.5638) & 13% (4.4226) → 12% + (0.1194/0.1412)% = 12.84%',
          solutionSteps: [
            {
              label: 'a. Compute IRR of 7-Year $9,000 Annuity',
              detail: 'PVIFA(I, 7) = 40,000 / 9,000 = 4.4444 → I = 12.84%.',
              formulaLatex: '\\text{IRR} = 12.84\\%\\; (> 11\\%\\text{ WACC})',
            },
            {
              label: 'b. Compute Electric Forklift NPV',
              detail: 'PVIFA(12%, 6) = 4.111407 → 6,290 × 4.111407 = $25,860.75.',
              formulaLatex: '\\text{NPV}_E = -22,000 + 25,860.75 = \\$3,861',
            },
          ],
        },
      },
    },
    {
      id: 'cb-c3',
      number: '03',
      title: 'NPV Profiles, Crossover Rate (ΔCF) & Mutually Exclusive Conflicts',
      subtitle: 'Understanding why short- vs. long-term projects cross, how to compute the exact Crossover Rate, and when NPV ≠ IRR.',
      intuition: [
        'Plot a project’s NPV on the vertical y-axis against varying discount rates (0%, 5%, 10%, 15%...) on the horizontal x-axis: that downward-sloping curve is called an NPV Profile. Where the curve hits the horizontal x-axis (NPV = $0), you are looking right at the project’s IRR!',
        'Now compare two mutually exclusive curves on the SAME chart: a Long-Term Project L (big cash flows in distant Years 4–7) versus a Short-Term Project S (fast early cash flows in Year 1). Because distant cash flows contain massive (1 + r)^t exponents in their denominators, Project L’s NPV plunges MUCH MORE STEEPLY when rates rise than Project S’s!',
        'Notice the magic intersection point where both curves cross at the EXACT SAME NPV—the Crossover Rate! Algebraically, Crossover Rate = IRR of the difference stream (CF_A - CF_B). To the LEFT of the crossover rate (WACC < Crossover), Project L sits HIGHER in NPV even while Project S has a HIGHER IRR intercept on the x-axis—producing the classic mutually exclusive NPV-vs-IRR ranking conflict! Whenever WACC is LEFT of the crossover rate, ALWAYS obey NPV.',
      ],
      formulaLatex: '\\Delta CF_t = CF_{A,t} - CF_{B,t} \\qquad \\text{Crossover Rate} = \\text{IRR}(\\Delta CF) \\;\\text{ where }\\; \\text{NPV}_A = \\text{NPV}_B',
      formulaNote: 'Conflict between NPV and IRR occurs ONLY when projects are mutually exclusive AND WACC < Crossover Rate (two profiles cross)',
      symbolLegend: [
        { symbol: 'Steeper Profile', meaning: 'Project with larger distant cash flows (long-term) or larger overall scale' },
        { symbol: 'Crossover Rate', meaning: 'Discount rate making NPV_A = NPV_B (computed as IRR of incremental cash flows)' },
        { symbol: 'Conflict Zone', meaning: 'Region WACC < Crossover Rate where higher-IRR project has LOWER NPV' },
      ],
      deepExplanation: [
        'Two exact causes produce a mutually exclusive crossing between NPV profiles: (1) TIMING differences (one project pays early while the other pays big later), and (2) SCALE/SIZE differences (both cost different upfront dollars, e.g., $15M vs $50M in Pinkerton Prob 10-15). Whenever two projects are mutually exclusive and have either timing or scale differences, check the Crossover Rate!',
        'Notice how cleanly incremental cash-flow analysis resolves Pinkerton-style conflicts too: subtract Project Small from Project Large (Project Δ = Large - Small). If WACC < IRR(Δ), picking Large beats picking Small!',
      ],
      walkthrough: {
        title: 'Solving Crossover Rate & Conflict Region (Hittle Ch 10 ST-1)',
        sourceRef: 'Brigham & Ehrhardt 16e · Ch 10 ST-1',
        scenario: 'Both X and Y cost $10,000. X pays [6,500, 3,000, 3,000, 1,000]; Y pays [3,500, 3,500, 3,500, 3,500]. Verify why NPV and IRR agree at WACC = 12% yet conflict at WACC = 5%.',
        steps: [
          {
            label: 'Step 1: Compute Incremental Cash Flows ΔCF = CF_X - CF_Y',
            detail: 'At t = 0: -10k - (-10k) = 0; t = 1: +3,000; t = 2: -500; t = 3: -500; t = 4: -2,500.',
            formulaLatex: '\\Delta CF = [0,\\; +3,000,\\; -500,\\; -500,\\; -2,500]',
          },
          {
            label: 'Step 2: Compute IRR of ΔCF = Crossover Rate = 6.2%',
            detail: 'At WACC = 12% (> 6.2%), X wins on BOTH NPV ($966 > $631) and IRR (18.0% > 15.0%). At WACC = 5% (< 6.2%), Y has higher NPV (~$2,411 vs $2,326) while X still has higher IRR (18% > 15%)—choose Y!',
            formulaLatex: '\\text{Crossover} = \\text{IRR}(\\Delta CF) = 6.2\\%',
          },
        ],
        finalAnswer: 'Crossover Rate = 6.2% · Conflict for any WACC < 6.2%',
        manualFormula: 'Test NPV_Δ at 6% (−$14.85) & 7% (+$51.63) → interpolate 6% + [14.85/(14.85+51.63)]×1% = 6.22% (~6.2%)',
      },
      commonMistake: {
        trap: 'Thinking NPV and IRR conflict whenever two projects are mutually exclusive (even if WACC > Crossover Rate)',
        whyWrong: 'Above the crossover rate (to the RIGHT on the profile chart), the higher-IRR project ALSO has the higher NPV—so BOTH methods agree completely!',
        howToAvoid: 'Compute the Crossover Rate IRR(CF_A - CF_B) first; conflict occurs ONLY when WACC sits STRICTLY BELOW the crossover rate!',
      },
      practice: {
        mcq: {
          id: 'cb_c3_mcq',
          question: 'When analyzing two mutually exclusive normal projects (one short-term, one long-term), under what exact condition do NPV and IRR rank them in OPPOSITE order?',
          options: [
            'Whenever the cost of capital WACC is strictly GREATER than the crossover rate',
            'Whenever the cost of capital WACC is strictly LESS than the crossover rate',
            'Only when both projects have identical IRRs',
            'Whenever the projects are independent rather than mutually exclusive',
          ],
          correctIndex: 1,
          explanation: 'Below (to the left of) the crossover rate, the steep long-term project climbs to a higher NPV even though its x-axis intercept (IRR) lies to the left of the short-term project’s IRR.',
        },
        numerical: {
          id: 'cb_c3_num',
          title: 'Problem 10-13 · Cummings Products Regime Switch & Crossover Rate',
          sourceRef: '16e Problem 10-13',
          difficulty: 'Challenge',
          marks: 10,
          prompt: 'Cummings Products compares two mutually exclusive projects:\nProject A: [-400, -528, -219, -150, +1,100, +820, +990, -325]\nProject B: [-650, +210, +210, +210, +210, +210, +210, +210]\nCompute (a) NPV_A at 10% ($), (b) NPV_A at 17% ($), and (c) the exact Crossover Rate (%) separating when A wins vs. when B wins.',
          parts: [
            { id: 'npva10', label: 'a. Project A NPV at 10% ($)', unit: '$', expected: 478.83, tolerance: 1.0, decimals: 2 },
            { id: 'npva17', label: 'b. Project A NPV at 17% ($)', unit: '$', expected: 133.76, tolerance: 1.0, decimals: 2 },
            { id: 'cross', label: 'c. Crossover rate between A and B (%)', unit: '%', expected: 14.76, tolerance: 0.15, decimals: 2 },
          ],
          hints: [
            'Notice Project B has NPV_B(10%) = $372.37 (A wins at 10%) and NPV_B(17%) = $173.70 (B wins at 17%)—confirming they cross between 10% and 17%!',
            'Compute ΔCF = CF_A - CF_B = [250, -738, -429, -360, +890, +610, +780, -535] and find its IRR!',
          ],
          manualFormula: 'NPV_Δ(14%) = +$14.86 & NPV_Δ(15%) = −$4.60 → interpolate 14% + [14.86/(14.86+4.60)]×1% = 14.76%',
          solutionSteps: [
            {
              label: 'a & b. Evaluate NPV_A at 10% vs. 17%',
              detail: 'Back-loaded Project A drops steeply from $478.83 at 10% to $133.76 at 17% (falling behind B’s $173.70).',
              formulaLatex: '\\text{NPV}_A(10\\%) = \\$478.83, \\qquad \\text{NPV}_A(17\\%) = \\$133.76',
            },
            {
              label: 'c. Incremental Cash-Flow IRR (Manual Interpolation)',
              detail: 'ΔCF = CF_A − CF_B = [250, -738, -429, -360, +890, +610, +780, -535]. Test 14% (+$14.86) and 15% (-$4.60) → 14% + [14.86 / (14.86 + 4.60)] × 1% = 14.76%.',
              formulaLatex: '\\text{Crossover} \\approx 14\\% + \\frac{14.86}{14.86 + 4.60}(1\\%) = 14.76\\%',
            },
          ],
        },
      },
    },
    {
      id: 'cb-c4',
      number: '04',
      title: 'Modified IRR (MIRR) & Nonnormal Cash Flows (Multiple IRRs)',
      subtitle: 'Fixing both the flawed reinvestment assumption AND Descartes’ multi-sign-change IRR breakdown.',
      intuition: [
        'Remember why IRR misled us? First, IRR implicitly assumed cash inflows reinvest at IRR instead of WACC. Second, whenever a project has a big negative outflow AFTER positive inflows—like closing a strip mine or tearing down a temporary pavilion at Year 2 (cash flow signs `- + -`)—the polynomial equation crosses zero TWICE! Which IRR is "true": 9% or 420%? Neither works reliably!',
        'The Modified Internal Rate of Return (MIRR) fixes BOTH headaches in three clean steps: (1) Pull every NEGATIVE cash flow backward to t = 0 at WACC (call that PV_Costs); (2) Push every POSITIVE inflow forward to the final Year N at WACC (call that Terminal Value TV_Inflows); (3) Find the single growth rate connecting PV_Costs today to TV_Inflows at Year N!',
        'Because PV_Costs is strictly negative at t = 0 and TV_Inflows is strictly positive at t = N (only ONE sign change!), MIRR ALWAYS produces a unique percentage rate—never multiple IRRs—AND uses the realistic WACC reinvestment assumption! For projects of equal scale and equal life, MIRR ALWAYS ranks identically to NPV.',
      ],
      formulaLatex: '\\text{PV}_{\\text{Outflows}} = \\sum_{t=0}^N \\frac{|COF_t|}{(1+r)^t} \\qquad TV_{\\text{Inflows}} = \\sum_{t=0}^N CIF_t(1+r)^{N-t} \\qquad \\text{MIRR} = \\left(\\frac{TV_{\\text{Inflows}}}{\\text{PV}_{\\text{Outflows}}}\\right)^{1/N} - 1',
      formulaNote: 'Separate outflows vs. inflows cleanly by sign first; compound ONLY positives forward and discount ONLY negatives back!',
      symbolLegend: [
        { symbol: 'COF_t', meaning: 'Any NEGATIVE cash outflow at period t (e.g., Year 0 cost + Year 2 cleanup)' },
        { symbol: 'CIF_t', meaning: 'Any POSITIVE cash inflow at period t' },
        { symbol: 'TV_Inflows', meaning: 'Terminal Value at Year N assuming inflows earn WACC (r)' },
        { symbol: 'MIRR', meaning: 'Unique percentage return satisfying PV_Outflows(1 + MIRR)^N = TV_Inflows' },
      ],
      deepExplanation: [
        'Double-check Descartes’ Rule of Signs for nonnormal cash flows: one sign change (`- + + +`) → at most ONE positive real IRR. Two sign changes (`- + -`, like a strip mine or environmental cleanup) → up to TWO positive real IRRs! Note that when `- + -` occurs, NPV actually creates an inverted U-shape: negative at low r (because the distant negative teardown cost isn’t discounted away enough!), POSITIVE in the middle between the two IRRs, and negative again above IRR_2!',
        'Never leave a mid-life negative cash flow inside Terminal Value when calculating MIRR! Brigham & Ehrhardt Equation 10-3 discounts ALL negative outflows COF_t back to t = 0 (though textbooks occasionally mention combining net outflows if needed, Equation 10-3 is the standard exam definition tested in 10-19).',
      ],
      walkthrough: {
        title: 'Resolving Nonnormal Multiple IRRs via MIRR & NPV (Ch 10 Mini Case)',
        sourceRef: 'Brigham & Ehrhardt 16e · Ch 10 Mini Case j',
        scenario: 'Project P costs -$0.8M at t = 0, pays +$5.0M at t = 1, and costs -$5.0M teardown at t = 2. WACC = 10%. Show why its IRRs (25% & 400%) confuse decisions, while NPV & MIRR agree cleanly.',
        steps: [
          {
            label: 'Step 1: Compute PV of Outflows (t = 0 and t = 2) at 10%',
            detail: 'Discount -$5.0M back 2 years: 5.0 / 1.10^2 = $4.1322M; add $0.8M.',
            formulaLatex: '\\text{PV}_{\\text{Outflows}} = 0.80 + \\frac{5.00}{1.10^2} = \\$4.9322\\text{M}',
          },
          {
            label: 'Step 2: Compute Terminal Value of Inflows (+$5.0M at t = 1 → t = 2) & Solve MIRR',
            detail: 'Compound +$5.0M forward 1 year at 10% = $5.50M.',
            formulaLatex: '\\text{MIRR} = \\left(\\frac{5.50}{4.9322}\\right)^{1/2} - 1 = 5.60\\%\\; (< 10\\%\\text{ WACC}, \\text{ matches NPV}=-\\$0.39\\text{M})',
          },
        ],
        finalAnswer: 'IRRs = 25% & 400% (contradictory!) · NPV = -$0.39M, MIRR = 5.60% (Clear REJECT)',
      },
      commonMistake: {
        trap: 'Including a negative future cash outflow inside Terminal Value instead of discounting it to PV of Outflows',
        whyWrong: 'Mixing negative outflows with inflows inside TV can make TV negative or alter the exact MIRR rate compared to Brigham Eq. 10-3.',
        howToAvoid: 'Put ALL negative numbers in one column (discount to t = 0 at WACC) and ALL positive numbers in a second column (compound to Year N at WACC)!',
      },
      practice: {
        mcq: {
          id: 'cb_c4_mcq',
          question: 'A strip-mining project has cash flows [-$4.4M, +$27.7M, -$25.0M] (two sign changes: - then + then -). What makes MIRR superior to IRR for evaluating this project?',
          options: [
            'MIRR compounds outflows at the internal IRR to boost returns',
            'MIRR yields ONE unique return regardless of sign changes AND aligns with NPV using WACC reinvestment',
            'MIRR ignores Year 2 environmental cleanup costs',
            'MIRR can evaluate mutually exclusive projects of vastly different initial scales better than NPV',
          ],
          correctIndex: 1,
          explanation: 'Putting all negative cash flows in PV_Costs and all positive cash flows in Terminal Value leaves only ONE sign change—guaranteeing a unique MIRR that agrees with NPV’s accept/reject signal!',
        },
        numerical: {
          id: 'cb_c4_num',
          title: 'Problem 10-19 · Ulmer Uranium Nonnormal Cash Flows & MIRR',
          sourceRef: '16e Problem 10-19',
          difficulty: 'Challenge',
          marks: 8,
          prompt: 'Ulmer Uranium evaluates a strip mine with cash flows: CF_0 = -$4.4M, CF_1 = +$27.7M, and CF_2 = -$25.0M land restoration.\nCompute (a) MIRR (%) if cost of capital is 8%, (b) MIRR (%) if cost of capital is 14%, and (c) NPV ($M) at 14%.',
          parts: [
            { id: 'mirr8', label: 'a. MIRR at 8% WACC (%)', unit: '%', expected: 7.61, tolerance: 0.08, decimals: 2 },
            { id: 'mirr14', label: 'b. MIRR at 14% WACC (%)', unit: '%', expected: 15.58, tolerance: 0.08, decimals: 2 },
            { id: 'npv14', label: 'c. NPV at 14% WACC ($M)', unit: '$', expected: 0.66, tolerance: 0.05, decimals: 2 },
          ],
          hints: [
            'Discount BOTH CF_0 (-4.4) and CF_2 (-25.0) to t = 0 for PV_Outflows! Compound CF_1 (+27.7) forward 1 year to t = 2 for TV!',
            'At 8%: PV_Out = 4.4 + 25/(1.08)^2 = $25.833M; TV = 27.7(1.08) = $29.916M → MIRR = (29.916/25.833)^(0.5) - 1 = 7.61% (< 8%, Reject!).',
          ],
          solutionSteps: [
            {
              label: 'a. MIRR at 8% WACC (MIRR < 8% → Reject)',
              detail: 'PV_Costs = 4.4 + 25/1.08^2 = $25.833M; TV = 27.7(1.08) = $29.916M.',
              formulaLatex: '\\text{MIRR}(8\\%) = \\left(\\frac{29.916}{25.833}\\right)^{1/2} - 1 = 7.61\\%',
            },
            {
              label: 'b & c. MIRR & NPV at 14% WACC (Accept in Inverted-U Zone!)',
              detail: 'Between the two IRRs (9.19% and 420.35%), discounting the -25M teardown at 14% shrinks its PV enough that NPV = +$0.66M and MIRR = 15.58% > 14%!',
              formulaLatex: '\\text{MIRR}(14\\%) = \\left(\\frac{27.7(1.14)}{4.4 + 25/1.14^2}\\right)^{1/2} - 1 = 15.58\\%, \\quad \\text{NPV}(14\\%) = +\\$0.66\\text{M}',
            },
          ],
        },
      },
    },
    {
      id: 'cb-c5',
      number: '05',
      title: 'Regular Payback & Discounted Payback Periods',
      subtitle: 'Tracking how many years it takes to recover your initial outlay—and the three flaws preventing Payback from replacing NPV.',
      intuition: [
        'Managers in cash-strapped firms naturally ask: "How fast do I get my original money back?" Regular Payback answers in raw unadjusted years: keep adding cash inflows Year 1, Year 2, ... until your cumulative cash recovery crosses zero, then interpolate the fractional final year.',
        'Notice Regular Payback’s three glaring blind spots: (1) It ignores the Time Value of Money completely (treating $1 in Year 4 identically to $1 in Year 1!); (2) It ignores ALL cash flows arriving AFTER payback (a project paying $10M in Year 5 gets zero credit if payback hits at Year 4!); and (3) It lacks an objective cutoff threshold.',
        'Discounted Payback fixes Flaw #1 by discounting each year’s cash flow at WACC BEFORE computing cumulative recovery—which tells you how long until the project actually breaks even in NPV terms (so any project with a finite Discounted Payback has NPV > 0!). Yet Discounted Payback STILL suffers from Flaw #2 by ignoring post-recovery windfalls!',
      ],
      formulaLatex: '\\text{Payback} = (\\text{Years before full recovery}) + \\frac{\\text{Unrecovered Cost at Start of Recovery Yr}}{\\text{CF During Recovery Yr}}',
      formulaNote: 'For Discounted Payback, simply apply the exact same formula to Discounted Cash Flows CF_t / (1 + WACC)^t',
      symbolLegend: [
        { symbol: 'Unrecovered Cost', meaning: 'Remaining positive dollar deficit just before the crossover year' },
        { symbol: 'DPB > PB', meaning: 'Discounted Payback is ALWAYS strictly longer than Regular Payback whenever WACC > 0' },
      ],
      deepExplanation: [
        'Why do CFOs still report Payback and Discounted Payback alongside NPV? Payback acts as a quick gauge of LIQUIDITY (how long cash is tied up) and RISK (later uncertain cash flows don’t matter if capital is already recovered quickly). Use Payback as a secondary check, NEVER as your primary decision rule over NPV!',
        'Arithmetic trick for level annuities (same CF every year, like +$9,000/yr on -$40,000 cost): Regular Payback is simply Initial Cost / Annual CF = $40,000 / $9,000 = 4.444 years! For uneven cash flows, ALWAYS build the small 4-column table: Year | CF_t | Discounted CF_t | Cumulative DCF.',
      ],
      walkthrough: {
        title: 'Building Regular vs. Discounted Payback on Project L ($1,000 Cost, WACC = 10%)',
        sourceRef: 'Brigham & Ehrhardt 16e · Sec 10-6/10-7 Prototype',
        scenario: 'A project costs -$1,000 and pays [$100, $300, $400, $675] over Years 1–4 at 10% WACC. Compute both Regular Payback and Discounted Payback.',
        steps: [
          {
            label: 'Step 1: Regular Payback (Undiscounted)',
            detail: 'Cumulative nominal CFs: Yr1 = -900, Yr2 = -600, Yr3 = -200, Yr4 = +475. Recovers in Year 4 with $200 remaining out of $675.',
            formulaLatex: '\\text{Payback} = 3 + \\frac{200}{675} = 3.30\\text{ years}',
          },
          {
            label: 'Step 2: Discounted Payback (at 10%)',
            detail: 'Discounted CFs: Yr1 = $90.91 (-909.09), Yr2 = $247.93 (-661.16), Yr3 = $300.53 (-360.63), Yr4 = $461.10 (+100.47). Recovers in Year 4 with $360.63 remaining out of $461.10.',
            formulaLatex: '\\text{Discounted PB} = 3 + \\frac{360.63}{461.10} = 3.78\\text{ years}',
          },
        ],
        finalAnswer: 'Regular PB = 3.30 yrs · Discounted PB = 3.78 yrs',
      },
      commonMistake: {
        trap: 'Subtracting full-year cash flow improperly or assuming Discounted Payback fixes post-payback cash flows',
        whyWrong: 'Both Regular and Discounted Payback completely blind themselves to massive cash flows arriving AFTER recovery year.',
        howToAvoid: 'Remember: Payback breaks Flaws 1, 2, 3; Discounted Payback fixes #1 (TVM) ONLY—it still fails Flaws 2 & 3!',
      },
      practice: {
        mcq: {
          id: 'cb_c5_mcq',
          question: 'Which statement accurately describes the Discounted Payback Period compared to Regular Payback?',
          options: [
            'Discounted Payback considers ALL project cash flows through final Year N',
            'Discounted Payback accounts for Time Value of Money, yet STILL ignores cash flows occurring after the payback year',
            'Discounted Payback is always shorter than Regular Payback when WACC > 0%',
            'A project with a finite Discounted Payback can still have a negative NPV',
          ],
          correctIndex: 1,
          explanation: 'Discounted Payback discounts CFs at WACC (so finite DPB guarantees NPV > 0!), making it longer than Regular PB, yet it still completely ignores inflows arriving after breakeven.',
        },
        numerical: {
          id: 'cb_c5_num',
          title: 'Problems 10-5 & 10-6 · Regular & Discounted Payback',
          sourceRef: '16e Problems 10-5 & 10-6',
          difficulty: 'Core',
          marks: 6,
          prompt: 'Revisit Problem 10-1: Initial outlay -$40,000 followed by $9,000/yr for 7 years at WACC = 11%.\nCompute (a) the Regular Payback Period (years), and (b) the Discounted Payback Period at 11% (years).',
          parts: [
            { id: 'pb', label: 'a. Regular Payback Period (yrs)', unit: 'yrs', expected: 4.44, tolerance: 0.03, decimals: 2 },
            { id: 'dpb', label: 'b. Discounted Payback Period at 11% (yrs)', unit: 'yrs', expected: 6.44, tolerance: 0.04, decimals: 2 },
          ],
          hints: [
            'Regular Payback: After 4 years, 4 × $9,000 = $36,000 recovered → $4,000 left out of Yr 5’s $9,000.',
            'Discounted Payback at 11%: Sum PV of $9,000 for 6 years = 9,000 × 4.230538 = $38,074.84 → $1,925.16 left out of Yr 7’s discounted inflow ($9,000 / 1.11^7 = $4,334.93).',
          ],
          solutionSteps: [
            {
              label: 'a. Regular Payback',
              detail: 'After 4 years, $4,000 remains unrecovered.',
              formulaLatex: '\\text{PB} = 4 + \\frac{4,000}{9,000} = 4.44\\text{ years}',
            },
            {
              label: 'b. Discounted Payback at 11%',
              detail: 'Cumul PV after 6 yrs = $38,074.84; deficit = $1,925.16; Yr 7 PV CF = $9,000 / 1.11^7 = $4,334.93.',
              formulaLatex: '\\text{DPB} = 6 + \\frac{1,925.16}{4,334.93} = 6.44\\text{ years}',
            },
          ],
        },
      },
    },
    {
      id: 'cb-c6',
      number: '06',
      title: 'Unequal Lives (Replacement Chain & EAA) & Optimal Economic Life',
      subtitle: 'Putting repeatable 4-year vs. 8-year machines on equal footing—and knowing when early salvage value beats running to scrap.',
      intuition: [
        'Suppose your factory needs a vital packaging machine forever, and two mutually exclusive models compete: Machine A lasts 4 years with single-cycle NPV = +$2.68M, while Machine B lasts 8 years with NPV = +$3.67M. Comparing $2.68M vs $3.67M directly is wildly unfair—because after Year 4 you can BUY ANOTHER Machine A and capture a second 4-year profit cycle!',
        'Two mathematically identical methods put unequal-life repeatable projects on an equal horizon: (1) Replacement Chain repeats the shorter machine across the least common multiple life (e.g., two 4-year cycles of A = $2.68M + $2.68M/(1.10)^4 = $4.51M > $3.67M!); (2) Equivalent Annual Annuity (EAA = NPV / PVIFA_{r, N}) converts each project’s NPV into an annual rent-equivalent per year—even working cleanly when project lives don’t divide evenly (like 6 years vs. 10 years)!',
        'A close cousin is Economic Life: sometimes shutting down and selling a delivery truck early (say at Year 3 for $11,000 salvage) generates higher NPV than limping all the way to Year 5 ($0 salvage). Always check termination NPV at EVERY year 1..N!',
      ],
      formulaLatex: '\\text{Extended NPV} = \\text{NPV}_1 + \\frac{\\text{NPV}_1}{(1 + r)^k} + \\cdots \\qquad \\text{EAA} = \\frac{\\text{NPV}}{\\text{PVIFA}_{r, N}}',
      formulaNote: 'Replacement Chain & EAA ALWAYS pick the exact same winner whenever replacement repeats under constant real prices!',
      symbolLegend: [
        { symbol: 'k', meaning: 'Single-cycle life (e.g., 4 or 5 yrs) repeated until common horizon' },
        { symbol: 'EAA', meaning: 'Constant annual annuity equivalent of a project’s single-cycle NPV' },
        { symbol: 'Economic Life', meaning: 'Operating horizon k* (1..N) maximizing NPV inclusive of Year-k salvage value' },
      ],
      deepExplanation: [
        'Remember two critical conditions before applying Replacement Chain / EAA: (1) The projects MUST be mutually exclusive AND repeatable—if a one-off 5-year contract ends cleanly in Year 5 with no renewal, do NOT repeat it; use raw single-cycle NPV! (2) Check whether inflation increases future replacement costs: if machine prices rise each cycle, Replacement Chain lets you plug exact inflated Year-k replacement prices explicitly whereas simple EAA assumes constant prices.',
        'Notice the quick Relationship Check: EAA_A × PVIFA(r, CommonLife) equals Extended NPV_A! Both approaches are algebraic twins.',
      ],
      walkthrough: {
        title: 'Finding Optimal Economic Life of a Delivery Truck (Prob 10-22)',
        sourceRef: 'Brigham & Ehrhardt 16e · Prob 10-22',
        scenario: 'Scampini Supplies buys a delivery truck for -$22,500 yielding $6,250/yr operating cash flow at 10% WACC. After-tax salvage values are: Yr 1 = $17,500, Yr 2 = $14,000, Yr 3 = $11,000, Yr 4 = $5,000, Yr 5 = $0. Find its optimal economic life.',
        steps: [
          {
            label: 'Step 1: Compute NPV for Selling at Year 1, Year 2, Year 3, Year 4, and Year 5',
            detail: 'At Year k, cash flows include $6,250 operating inflows for Years 1..k PLUS Salvage_k in Year k. Yr1 NPV = -$909, Yr2 NPV = -$83, Yr3 NPV = +$1,307, Yr4 NPV = +$727, Yr5 NPV = +$1,192.',
            formulaLatex: '\\text{NPV}_3 = -22,500 + \\frac{6,250}{1.1} + \\frac{6,250}{1.1^2} + \\frac{6,250 + 11,000}{1.1^3} = \\$1,307.29',
          },
          {
            label: 'Step 2: Select Year Maximizing NPV',
            detail: 'Operating through Year 3 maximizes NPV at $1,307 (beating full 5-year physical life $1,192 because salvage value plunges from $11k to $5k in Year 4).',
            formulaLatex: '\\text{Optimal Economic Life} = 3\\text{ years (NPV} = \\$1,307\\text{)}',
          },
        ],
        finalAnswer: 'Optimal Economic Life = 3 years (NPV = $1,307 > $1,192 at Yr 5)',
      },
      commonMistake: {
        trap: 'Using raw 4-yr vs. 8-yr NPV on repeatable unequal-life machines, OR forgetting to repeat NPV_1 inside Replacement Chain',
        whyWrong: 'Ignoring future replacement cycles unfairly favors the long-lived project even when two short cycles deliver far higher value.',
        howToAvoid: 'Check project lives first! If unequal AND repeatable, equalize via Replacement Chain or EAA = NPV / PVIFA.',
      },
      practice: {
        mcq: {
          id: 'cb_c6_mcq',
          question: 'When comparing two mutually exclusive, repeatable manufacturing machines with UNEQUAL lives (one 4 years, one 7 years), when is Replacement Chain / EAA unnecessary?',
          options: [
            'Whenever the firm plans to exit the product line after one cycle and neither machine will ever be replaced',
            'Whenever WACC exceeds 10%',
            'Whenever the 7-year machine has a higher initial cost',
            'Never—EAA must always be applied regardless of repeatability',
          ],
          correctIndex: 0,
          explanation: 'Unequal-life adjustments ONLY apply when the service must be continuously replaced/repeated! For a one-time finite contract with no replacement, raw single-cycle NPV is exact.',
        },
        numerical: {
          id: 'cb_c6_num',
          title: 'Problem 10-17 · Perez Company Unequal Lives (Replacement Chain & EAA)',
          sourceRef: '16e Problem 10-17',
          difficulty: 'Exam Level',
          marks: 8,
          prompt: 'Perez Company compares two repeatable machines at WACC = 10% (constant prices):\n• Machine A: Cost $10M, 4-year life, +$4.0M/yr inflow\n• Machine B: Cost $15M, 8-year life, +$3.5M/yr inflow\nCompute (a) Extended 8-year NPV of Machine A ($M), (b) NPV of Machine B ($M), (c) EAA of Machine A ($M), and (d) EAA of Machine B ($M).',
          parts: [
            { id: 'extA', label: 'a. Extended 8-yr NPV of Machine A ($M)', unit: '$', expected: 4.51, tolerance: 0.08, decimals: 2 },
            { id: 'npvB', label: 'b. 8-yr NPV of Machine B ($M)', unit: '$', expected: 3.67, tolerance: 0.08, decimals: 2 },
            { id: 'eaaA', label: 'c. Machine A EAA ($M/yr)', unit: '$', expected: 0.85, tolerance: 0.03, decimals: 2 },
            { id: 'eaaB', label: 'd. Machine B EAA ($M/yr)', unit: '$', expected: 0.69, tolerance: 0.03, decimals: 2 },
          ],
          hints: [
            'Single-cycle NPV_A = -10 + 4 × PVIFA(10%, 4) = -10 + 4(3.169865) = $2.6795M.',
            'Extended NPV_A (repeat once at t = 4) = 2.6795 + 2.6795 / (1.10)^4. EAA_A = 2.6795 / 3.169865.',
          ],
          solutionSteps: [
            {
              label: 'a & b. Replacement Chain at 8-Year Common Horizon',
              detail: 'Single NPV_A = $2.6795M → repeating at Year 4 adds $2.6795M / 1.10^4 = $1.8301M. NPV_B = -15 + 3.5(5.334926) = $3.672M.',
              formulaLatex: '\\text{Ext NPV}_A = 2.6795 + 1.8301 = \\$4.51\\text{M} > \\text{NPV}_B = \\$3.67\\text{M}',
            },
            {
              label: 'c & d. Equivalent Annual Annuity (EAA) Check',
              detail: 'Divide single-cycle NPVs by PVIFA(10%, 4) = 3.1699 and PVIFA(10%, 8) = 5.3349.',
              formulaLatex: 'EAA_A = \\frac{2.6795}{3.1699} = \\$0.85\\text{M}, \\quad EAA_B = \\frac{3.6722}{5.3349} = \\$0.69\\text{M}',
            },
          ],
        },
      },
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
          label: 'IRR, MIRR & Crossover Rate (Manual Interpolation)',
          detail: 'IRR_X: test 18% (NPV = +$4.71) & 19% (-$140.40) → 18% + [4.71/(4.71+140.40)]×1% = 18.03% (~18.0%). TV_X = 6500(1.12)^3 + 3000(1.12)^2 + 3000(1.12) + 1000 = $17,255.23 → MIRR = (17,255.23/10,000)^(1/4) - 1 = 14.61%. Crossover ΔCF = [0, 3000, -500, -500, -2500]: test 6% (-$14.85) & 7% (+$51.63) → 6% + [14.85/(14.85+51.63)]×1% = 6.22%.',
          formulaLatex: 'IRR_X \\approx 18.0\\%, \\quad MIRR_X = 14.61\\%, \\quad \\text{Crossover} = 6.2\\%',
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
          label: 'Crossover Rate (Manual Interpolation) & MIRR_A',
          detail: 'ΔCF = CF_A - CF_B = [0, -15, 0, +7, +14]: test 13% (NPV_Δ = +$0.163M) & 14% (NPV_Δ = -$0.144M) → 13% + [0.163/(0.163+0.144)]×1% = 13.53%. TV_A = 5(1.1)^3 + 10(1.1)^2 + 15(1.1) + 20 = $55.255M.',
          formulaLatex: 'r_{\\text{cross}} = 13\\% + \\frac{0.163}{0.163 + 0.144}(1\\%) = 13.53\\%, \\quad MIRR_A = \\left(\\frac{55.255}{25}\\right)^{1/4} - 1 = 21.93\\%',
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
