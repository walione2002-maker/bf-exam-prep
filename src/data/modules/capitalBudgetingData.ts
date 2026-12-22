import type { ModuleSectionContent } from '../../types';

export const capitalBudgetingData: ModuleSectionContent = {
  id: 'capital-budgeting',
  overview:
    'The Basics of Capital Budgeting (Brigham & Houston 15e · Strictly Chapter 11, Sec. 11-1 to 11-10) covers all five core project evaluation criteria — NPV, IRR (incl. multiple IRRs), Reinvestment Assumptions & MIRR, NPV Profiles & Crossover Rate, Regular & Discounted Payback — plus practical survey conclusions (Sec. 11-9 & 11-10) and full case-study walkthroughs so you are ready for Sir’s Capital Budgeting case-study exam question.',
  learningGoals: [
    'Classify capital budgeting projects (independent vs. mutually exclusive; normal vs. non-normal cash flows) (Sec. 11-1).',
    'Compute Net Present Value (NPV, Eq. 11.1) manually at WACC (Ch 10) and explain why NPV is the single best measure of shareholder wealth.',
    'Compute IRR (Eq. 11.2) via manual trial-and-error interpolation and diagnose non-normal cash flows producing multiple IRRs (Sec. 11-3 & 11-4).',
    'Explain reinvestment rate assumptions (Sec. 11-5) and compute Modified IRR (MIRR, Eq. 11.2a) using WACC (Sec. 11-6).',
    'Construct NPV Profiles, solve exact Crossover Rates (Sec. 11-7), compute Regular & Discounted Payback (Sec. 11-8), and apply all 5 methods together on case-study questions (Sec. 11-9 & 11-10).',
  ],
  analogy: {
    title: 'Two Ways to Buy a Food Truck: Today’s Profit vs. Growth Speedometer',
    headline: 'NPV counts exact spendable profit in today’s dollars; IRR only reads the percentage speed.',
    paragraphs: [
      'Imagine a $100 lemonade stand doubling your money to $200 in 1 year (100% IRR, $82 NPV) versus a $1,000,000 downtown store earning 25% IRR ($136k NPV). A naive IRR filter picks the tiny lemonade stand and leaves tens of thousands of real dollars on the table!',
      'Meanwhile, NPV translates every future cash inflow and outflow into TODAY’S cash profit after paying your investors’ required WACC. Because capital budgeting’s sole purpose is maximizing stock value, larger positive NPV ALWAYS wins mutually exclusive battles.',
    ],
    takeaway:
      'Independent normal projects: NPV, IRR, and MIRR agree. Mutually exclusive projects: NPV ALWAYS wins (MIRR fixes reinvestment rate & multiple IRRs, yet NPV still wins scale conflicts).',
  },
  keyFormulas: [
    {
      label: 'Net Present Value (Eq. 11.1) & IRR Definition (Eq. 11.2)',
      latex: '\\text{NPV} = \\sum_{t=0}^N \\frac{CF_t}{(1 + \\text{WACC})^t}, \\qquad \\sum_{t=0}^N \\frac{CF_t}{(1 + \\text{IRR})^t} = 0',
      note: 'NPV assumes inflows reinvest at WACC; IRR assumes inflows reinvest at IRR (Sec. 11-5)',
    },
    {
      label: 'Modified IRR (Eq. 11.2a — Same Formula as Ch 5 Lump-Sum Rate I)',
      latex: '\\text{MIRR} = \\left(\\frac{\\text{TV}}{\\text{PV}_{\\text{Costs}}}\\right)^{1/N} - 1, \\quad \\text{TV} = \\sum_{t=0}^N CIF_t(1+\\text{WACC})^{N-t}, \\quad \\text{PV}_{\\text{Costs}} = \\sum_{t=0}^N \\frac{|COF_t|}{(1+\\text{WACC})^t}',
      note: 'MIRR reinvests positive inflows at WACC and discounts all negative outflows to t = 0',
    },
    {
      label: 'Crossover Rate & Linear Interpolation (Sec. 11-7)',
      latex: '\\sum_{t=0}^N \\frac{CF_{A,t} - CF_{B,t}}{(1 + r_{\\text{cross}})^t} = 0 \\qquad r \\approx r_1 + (r_2 - r_1)\\frac{\\text{NPV}_1}{\\text{NPV}_1 - \\text{NPV}_2}',
      note: 'Same bracketing interpolation used to solve IRR manually without a financial calculator',
    },
    {
      label: 'Regular & Discounted Payback Period (Sec. 11-8, Eq. 11.3)',
      latex: '\\text{Payback} = \\text{Years before full recovery} + \\frac{\\text{Unrecovered cost at start of year}}{\\text{Cash flow during full recovery year}}',
      note: 'Regular uses raw CF_t; Discounted Payback uses PV(CF_t) = CF_t / (1 + WACC)^t',
    },
  ],
  mentalModelTitle: 'Brigham & Houston 15e Chapter 11 Decision Rules (Sec. 11-1 to 11-10)',
  mentalModelPoints: [
    {
      title: '1. Five Core Chapter 11 Criteria (Why NPV Leads)',
      detail:
        '15e Chapter 11 covers exactly 5 decision methods: NPV (Sec. 11-2), IRR (Sec. 11-3 & 11-4), MIRR (Sec. 11-6), Regular Payback, and Discounted Payback (Sec. 11-8). NPV assumes realistic reinvestment at WACC and directly measures dollar shareholder wealth created.',
    },
    {
      title: '2. Sign Changes, Multiple IRRs & Reinvestment (Sec. 11-4 & 11-5)',
      detail:
        'Normal cash flows have ONLY 1 sign change ([−, +, +, ...]) and 1 unique IRR. Non-normal projects with a late decommissioning outflow (Project M: [−1.6, +10, −10] → 25% & 400%, or Strip Mine 11-19: [−2, +13, −12] → 11.4% & 438.6%) have 2+ IRRs! Switch immediately to NPV or MIRR.',
    },
    {
      title: '3. Case-Study Exam Readiness (Sec. 11-7, 11-9 & 11-10)',
      detail:
        'On a case-study question (like Allied Components 11-24 or Problem 11-23), compute ALL 5 criteria, solve the Crossover Rate (IRR of ΔCF) whenever rankings conflict, note that Payback ignores tail cash flows, and justify your final verdict clearly with NPV.',
    },
  ],
  conceptSections: [
    {
      id: 'cb-c1',
      number: '01',
      title: 'Net Present Value (NPV) — The Wealth Standard (Sec. 11-2, Eq. 11.1)',
      subtitle: 'Discounting after-tax cash flows at risk-adjusted WACC to measure dollar value added.',
      intuition: [
        'NPV answers one crisp question: after paying back the project’s initial investment AND paying every lender and stockholder their required return (WACC), how many net dollars remain in stockholders’ pockets today?',
        'Decision rules are airtight: for INDEPENDENT projects, accept every project with NPV > $0. For MUTUALLY EXCLUSIVE projects, accept ONLY the single project with the highest positive NPV—assuming each project’s NPV was already discounted at its own risk-adjusted WACC.',
      ],
      formulaLatex: '\\text{NPV} = \\sum_{t=0}^N \\frac{CF_t}{(1 + \\text{WACC})^t}',
      formulaNote: 'Brigham & Houston 15e Equation 11.1 (Gold standard capital budgeting criterion)',
      symbolLegend: [
        {
          symbol: 'NPV',
          fullForm: 'Net Present Value',
          meaning: 'Present value of all future project cash inflows minus initial investment cost — directly measures dollar shareholder wealth created (accept if NPV > 0).',
          formula: 'NPV = Σ CF_t / (1 + WACC)^t',
        },
        {
          symbol: 'CF_t & CF_0',
          fullForm: 'Incremental Project Cash Flow in Year t',
          meaning: 'After-tax project cash flow in Year t; CF_0 is the initial investment outflow at t = 0 (usually negative).',
        },
        {
          symbol: 'WACC',
          fullForm: 'Project Risk-Adjusted Cost of Capital',
          meaning: 'Hurdle discount rate used to bring future project cash flows back to t = 0.',
        },
        {
          symbol: 'N',
          fullForm: 'Project Economic Life (Years)',
          meaning: 'Final operating year of the project.',
        },
      ],
      deepExplanation: [
        'Because NPV converts every future cash flow to present dollars using the firm’s true opportunity cost of capital (WACC), positive NPV directly increases the market value of common stock by that exact dollar amount.',
        'When evaluating mutually exclusive projects whose NPVs were already computed using their individual risk-adjusted hurdle rates (15e Q 11-8), always select the higher NPV without double-penalizing risk.',
      ],
      walkthroughs: [
        {
          title: 'Table 11.1 · Project S Uneven Cash Flow NPV at 10% WACC',
          patternTag: 'Uneven CF NPV (Eq. 11.1)',
          sourceRef: 'Brigham & Houston 15e · Ch 11 Table 11.1 & Fig. 11.1 (pp. 389–390)',
          scenario:
            'Using Table 11.1 (Data on Projects S and L), Project S is a short-term project whose cash inflows arrive earlier, with a 10% risk-adjusted WACC. Cash flows are after-tax, end-of-year, and adjusted for depreciation, taxes, salvage values, and working capital. Compute NPV_S step by step.',
          givenTable: {
            headers: ['Year', '0', '1', '2', '3', '4', 'Total Inflows'],
            rows: [
              ['Project S', '−$1,000', '$500', '$400', '$300', '$100', '$1,300'],
            ],
          },
          steps: [
            {
              label: 'Step 1: Discount Each Future Inflow at WACC = 10%',
              detail: 'Keep CF_0 = −$1,000 undiscounted because it occurs at t = 0. Discount Years 1–4: PV_1 = 500/1.10 = $454.55; PV_2 = 400/1.10² = $330.58; PV_3 = 300/1.10³ = $225.39; PV_4 = 100/1.10⁴ = $68.30.',
              formulaLatex: '\\text{PV}_{1..4} = \\frac{500}{1.10^1} + \\frac{400}{1.10^2} + \\frac{300}{1.10^3} + \\frac{100}{1.10^4} = 454.55 + 330.58 + 225.39 + 68.30 = \\$1{,}078.82',
              result: '$1,078.82',
            },
            {
              label: 'Step 2: Add Initial Outlay CF_0 to Obtain NPV_S',
              detail: 'Subtract the $1,000 initial cost from the sum of discounted inflows. Because NPV_S > $0, Project S adds $78.82 in shareholder wealth.',
              formulaLatex: '\\text{NPV}_S = -\\$1{,}000 + \\$1{,}078.82 = \\$78.82',
              result: '$78.82',
            },
          ],
          finalAnswer: 'NPV_S at 10% WACC = $78.82 (Accept if independent)',
          manualFormula: 'NPV = CF_0 + CF_1/(1+r)^1 + CF_2/(1+r)^2 + ... + CF_N/(1+r)^N',
        },
        {
          title: 'Table 11.1 · Project L vs. Project S (Independent vs. Mutually Exclusive)',
          patternTag: 'Two-Project NPV Comparison',
          sourceRef: 'Brigham & Houston 15e · Ch 11 Sec. 11-2 Table 11.1 (pp. 390–392)',
          scenario:
            'Compare equally risky Franchise Projects S and L at WACC = 10%. Project L has larger total inflows ($1,475 vs. $1,300), but most arrive later. Compute NPV_L and apply the NPV decision rules if S and L are (1) independent and (2) mutually exclusive.',
          givenTable: {
            headers: ['Year', '0', '1', '2', '3', '4', 'Total Inflows'],
            rows: [
              ['Project S', '−$1,000', '$500', '$400', '$300', '$100', '$1,300'],
              ['Project L', '−$1,000', '$100', '$300', '$400', '$675', '$1,475'],
            ],
          },
          steps: [
            {
              label: 'Step 1: Discount Project L Cash Flows at 10%',
              detail: 'PV_1 = 100/1.10 = $90.91; PV_2 = 300/1.10² = $247.93; PV_3 = 400/1.10³ = $300.53; PV_4 = 675/1.10⁴ = $461.03. Sum of PVs = $1,100.40.',
              formulaLatex: '\\text{NPV}_L = -1{,}000 + 90.91 + 247.93 + 300.53 + 461.03 = \\$100.40',
              result: '$100.40',
            },
            {
              label: 'Step 2: Apply Independent vs. Mutually Exclusive Rules',
              detail: 'Compare NPV_L ($100.40) against NPV_S ($78.82). Independent projects: accept every project with NPV > $0 (both S and L). Mutually exclusive projects: accept only the highest positive NPV (Project L). Note that if WACC rises above the 11.975% crossover rate, Project S becomes higher-NPV.',
              result: 'Independent: S & L · Mutually Exclusive: L',
            },
          ],
          finalAnswer: 'NPV_L = $100.40 vs. NPV_S = $78.82 → Independent: accept both · Mutually exclusive: choose L',
          manualFormula: 'Independent: Accept all NPV > 0 | Mutually exclusive: Pick max positive NPV',
        },
        {
          title: 'Sec. 11-3 Box · 10-Year Annuity NPV (Project Large) & IRR-to-Cost Shortcut',
          patternTag: 'Annuity & Two-Stage CF NPV',
          sourceRef: 'Brigham & Houston 15e · Ch 11 “Why NPV Is Better Than IRR” (p. 395)',
          scenario:
            'From the Chapter 11 feature box “Why NPV Is Better Than IRR”: Project Large (L) requires investing $100,000 today and produces $50,000 per year for 10 years at WACC = 10% (IRR = 49.1%). Compute its NPV using the ordinary annuity factor, and see how knowing IRR recovers an unknown initial cost CF_0.',
          steps: [
            {
              label: 'Step 1: Compute Ordinary Annuity Factor PVIFA(10%, 10)',
              detail: 'When cash inflows are equal each year, collapse all 10 discounted terms into one PVIFA multiplier instead of discounting 10 separate terms.',
              formulaLatex: '\\text{PVIFA}(10\\%, 10) = \\frac{1 - (1.10)^{-10}}{0.10} = 6.1446',
              result: '6.1446',
            },
            {
              label: 'Step 2: Multiply by PMT & Subtract CF_0',
              detail: 'PV of inflows = $50,000 × 6.144567 = $307,228.36. Subtract the $100,000 initial cost. (Pattern note for two-stage problems where CF_0 is hidden and IRR is given: solve |CF_0| = Σ CF_t / (1 + IRR)^t first, then compute NPV = −|CF_0| + Σ CF_t / (1 + WACC)^t!)',
              formulaLatex: '\\text{NPV}_L = -\\$100{,}000 + \\$50{,}000(6.144567) = \\$207{,}228.36',
              result: '$207,228.36',
            },
          ],
          finalAnswer: 'Project Large NPV at 10% = $207,228.36 (IRR-to-cost shortcut: |CF_0| = PV of inflows @ IRR)',
          manualFormula: 'NPV = −CF_0 + PMT × [1 − (1 + r)^−N] / r  |  Hidden cost: |CF_0| = PV(inflows @ IRR)',
        },
        {
          title: 'Ethical Mitigation & Mandatory Least-Cost NPV Rule (Problem 11-8 Pattern)',
          patternTag: 'Mitigation & Least-Cost NPV',
          sourceRef: 'Brigham & Houston 15e · Ch 11 Problem 11-8 (p. 412, App. B Verified)',
          scenario:
            'A mining company is considering a permitted legal project harming a nearby river. Without mitigation, it costs $60 million at Year 0 with inflows of $20 million per year for 5 years. Spending an extra $10 million at Year 0 (total $70 million) mitigates the harm and lifts inflows to $21 million per year for 5 years. WACC = 12%. Calculate NPV and IRR with and without mitigation, and note the mandatory cost-only rule.',
          steps: [
            {
              label: 'Step 1: Evaluate Without Mitigation (CF_0 = −$60M, PMT = $20M, N = 5)',
              detail: 'PVIFA(12%, 5) = [1 − 1.12^−5]/0.12 = 3.604776. PV(Inflows) = $20M × 3.604776 = $72.0955M. Subtract $60M cost to get NPV = $12.10M (IRR = 19.86%).',
              formulaLatex: '\\text{NPV}_{\\text{no mit}} = -60 + 20(3.604776) = \\$12.10\\text{M} \\quad (\\text{IRR} = 19.86\\%)',
              result: '$12.10M (19.86%)',
            },
            {
              label: 'Step 2: Evaluate With Mitigation (CF_0 = −$70M, PMT = $21M, N = 5)',
              detail: 'PV(Inflows) = $21M × 3.604776 = $75.7003M. Subtract $70M cost to get NPV = $5.70M (IRR = 15.24%). Both are positive! Quantify unpriced reputation/litigation/liability risk before rejecting mitigation. (Mandatory all-outflow least-cost rule: when EVERY CF_t ≤ 0, there is NO IRR; discount all costs at WACC and pick the unit with the least-negative PV of costs, i.e., highest NPV!)',
              formulaLatex: '\\text{NPV}_{\\text{mit}} = -70 + 21(3.604776) = \\$5.70\\text{M} \\quad (\\text{IRR} = 15.24\\%)',
              result: '$5.70M (15.24%)',
            },
          ],
          finalAnswer: 'No Mitigation: NPV = $12.10M, IRR = 19.86% · With Mitigation: NPV = $5.70M, IRR = 15.24% (Mandatory cost-only: choose least-negative PV)',
          manualFormula: 'Mitigation: compare NPV_mit vs. NPV_base + unpriced risk | Cost-only: min |PV(costs)| = max NPV',
        },
      ],
      commonMistake: {
        trap: 'Ignoring CF_0 as an outflow, or choosing safer Project Y solely because of lower risk when risk was ALREADY priced into WACC',
        whyWrong: 'Question 11-8 notes that if each project’s WACC already reflects its own risk, you compare the resulting NPVs directly—never penalize the risky project a second time!',
        howToAvoid: 'Subtract |CF_0| last, and let risk-adjusted NPV break all mutually exclusive ties.',
      },
      practice: {
        mcq: {
          id: 'cb_c1_mcq',
          question:
            'Project X is very risky and has an NPV of $3.0 million (calculated using its high risk-adjusted WACC). Mutually exclusive Project Y is very safe and has an NPV of $2.5 million (calculated using its low risk-adjusted WACC) (15e Q 11-8). Which should you choose?',
          options: [
            'Project X ($3.0M NPV), because project risk was ALREADY incorporated into each project’s NPV calculation',
            'Project Y ($2.5M NPV), because lower risk always wins a tie-breaker',
            'Neither—average both NPVs first',
            'Re-discount Project X using Project Y’s risk-free rate',
          ],
          correctIndex: 0,
          explanation:
            'Question 11-8 specifically warns against double-counting risk: since X’s higher risk was already penalized via a higher discount rate, its remaining $3.0M NPV represents pure superior risk-adjusted wealth!',
        },
        numericals: [
          {
            id: 'cb_c1_num',
            title: 'Problem 11-1 · NPV (Annuity Cash Flows)',
            sourceRef: 'Brigham & Houston 15e · Problem 11-1 (p. 411)',
            difficulty: 'Core',
            marks: 4,
            patternTag: 'Annuity NPV',
            matchedExampleIndex: 2,
            prompt:
              'NPV: Project L costs $65,000, its expected cash inflows are $12,000 per year for 9 years, and its WACC is 9%. What is the project’s NPV?',
            parts: [
              { id: 'npv111', label: 'Project L NPV at 9% ($)', unit: '$', expected: 6942.96, tolerance: 5.0, decimals: 2 },
            ],
            hints: [
              'Because the $12,000 inflow repeats identically for 9 years, use the ordinary annuity factor PVIFA(9%, 9) = [1 − 1.09^−9] / 0.09.',
              'PVIFA(9%, 9) = 5.995247; multiply by $12,000 and subtract the $65,000 initial cost.',
            ],
            manualFormula: 'NPV = −65,000 + 12,000 × [1 − (1.09)^−9] / 0.09',
            solutionSteps: [
              {
                label: 'Step 1: Ordinary Annuity Factor PVIFA(9%, 9)',
                detail: 'Compute the 9-year annuity factor at WACC = 9%: [1 − (1.09)^−9] / 0.09 = 5.995247.',
                formulaLatex: '\\text{PVIFA}(9\\%, 9) = \\frac{1 - (1.09)^{-9}}{0.09} = 5.9952',
                result: '5.9952',
              },
              {
                label: 'Step 2: PV of Inflows Minus Initial Cost',
                detail: 'Multiply $12,000 × 5.995247 = $71,942.96 and subtract the $65,000 outlay at t = 0.',
                formulaLatex: '\\text{NPV}_L = -\\$65{,}000 + \\$12{,}000(5.995247) = \\$71{,}942.96 - \\$65{,}000 = \\$6{,}942.96',
                result: '$6,942.96',
              },
            ],
          },
          {
            id: 'cb_c1_num_2',
            title: 'Problem 11-6 · NPV & Discount-Rate Sensitivity Across WACCs',
            sourceRef: 'Brigham & Houston 15e · Problem 11-6 (p. 411, App. B Verified)',
            difficulty: 'Core',
            marks: 10,
            patternTag: 'Multi-WACC NPV Comparison',
            matchedExampleIndex: 1,
            prompt:
              'NPV: Your division is considering two projects with the following cash flows (in millions):\n\na. What are the projects’ NPVs assuming the WACC is 5%? 10%? 15%?\nb. What are the projects’ IRRs at each of these WACCs?\nc. If the WACC was 5% and A and B were mutually exclusive, which project would you choose? What if the WACC was 10%? 15%? (Hint: The crossover rate is 7.81%.)',
            givenTable: {
              headers: ['Project', '0', '1', '2', '3'],
              rows: [
                ['Project A', '−$25', '$5', '$10', '$17'],
                ['Project B', '−$20', '$10', '$9', '$6'],
              ],
            },
            parts: [
              { id: 'npv6_a5', label: 'a1. Project A NPV @ 5% ($M)', unit: '$M', expected: 3.52, tolerance: 0.05, decimals: 2 },
              { id: 'npv6_b5', label: 'a2. Project B NPV @ 5% ($M)', unit: '$M', expected: 2.87, tolerance: 0.05, decimals: 2 },
              { id: 'npv6_a10', label: 'a3. Project A NPV @ 10% ($M)', unit: '$M', expected: 0.58, tolerance: 0.05, decimals: 2 },
              { id: 'npv6_b10', label: 'a4. Project B NPV @ 10% ($M)', unit: '$M', expected: 1.04, tolerance: 0.05, decimals: 2 },
              { id: 'npv6_a15', label: 'a5. Project A NPV @ 15% ($M)', unit: '$M', expected: -1.91, tolerance: 0.05, decimals: 2 },
              { id: 'npv6_b15', label: 'a6. Project B NPV @ 15% ($M)', unit: '$M', expected: -0.55, tolerance: 0.05, decimals: 2 },
              { id: 'irr6_a', label: 'b1. Project A IRR (%)', unit: '%', expected: 11.10, tolerance: 0.1, decimals: 2 },
              { id: 'irr6_b', label: 'b2. Project B IRR (%)', unit: '%', expected: 13.18, tolerance: 0.1, decimals: 2 },
            ],
            hints: [
              'Discount each cash flow separately: NPV = CF_0 + CF_1/(1+r) + CF_2/(1+r)² + CF_3/(1+r)³ at r = 0.05, 0.10, and 0.15.',
              'Remember part b: a project’s IRR depends ONLY on its cash flows, NOT on WACC—so IRRs stay identical at 5%, 10%, and 15%!',
            ],
            manualFormula: 'NPV(r) = CF_0 + CF_1/(1+r) + CF_2/(1+r)^2 + CF_3/(1+r)^3',
            solutionSteps: [
              {
                label: 'a. NPVs at 5%, 10%, and 15% ($M)',
                detail: '5%: NPV_A = −25 + 5/1.05 + 10/1.05² + 17/1.05³ = $3.52M; NPV_B = −20 + 10/1.05 + 9/1.05² + 6/1.05³ = $2.87M. 10%: NPV_A = $0.58M; NPV_B = $1.04M. 15%: NPV_A = −$1.91M; NPV_B = −$0.55M.',
                formulaLatex: '\\text{5\\%: } A=\\$3.52,\\; B=\\$2.87 \\quad|\\quad \\text{10\\%: } A=\\$0.58,\\; B=\\$1.04 \\quad|\\quad \\text{15\\%: } A=-\\$1.91,\\; B=-\\$0.55',
                result: '3.52, 2.87 | 0.58, 1.04 | −1.91, −0.55 ($M)',
              },
              {
                label: 'b. IRRs (Constant Across All WACCs)',
                detail: 'IRR is strictly intrinsic to the cash flows and does not change when WACC changes. Bracket A between 11% (+$0.0510M) and 12% (−$0.4635M) → 11.10%. Bracket B between 13% (+$0.0562M) and 14% (−$0.2530M) → 13.18%.',
                formulaLatex: '\\text{IRR}_A = 11.10\\%, \\qquad \\text{IRR}_B = 13.18\\% \\;\\;(\\text{same at 5\\%, 10\\%, and 15\\%})',
                result: 'A: 11.10% · B: 13.18%',
              },
              {
                label: 'c. Mutually Exclusive Decisions',
                detail: 'At WACC = 5% (< 7.81% crossover): choose Project A ($3.52M > $2.87M). At WACC = 10% (> 7.81% crossover): choose Project B ($1.04M > $0.58M). At WACC = 15%: reject BOTH because both NPVs are negative (−$1.91M and −$0.55M).',
                result: '5%: A · 10%: B · 15%: Neither',
              },
            ],
          },
          {
            id: 'cb_c1_num_3',
            title: 'Problem 11-9 · Ethical Considerations (Electric Utility Power Plant)',
            sourceRef: 'Brigham & Houston 15e · Problem 11-9 (p. 412)',
            difficulty: 'Exam Level',
            marks: 8,
            patternTag: 'Mitigation NPV & Ethics',
            matchedExampleIndex: 3,
            prompt:
              'CAPITAL BUDGETING CRITERIA: ETHICAL CONSIDERATIONS: An electric utility is considering a new power plant in northern Arizona. Power from the plant would be sold in the Phoenix area, where it is badly needed. Because the firm has received a permit, the plant would be legal, but it would cause some air pollution. The company could spend an additional $40 million at Year 0 to mitigate the environmental problem, but it would not be required to do so. The plant without mitigation would cost $240 million, and the expected cash inflows would be $80 million per year for 5 years. If the firm does invest in mitigation, the annual inflows would be $84 million. Unemployment in the area where the plant would be built is high, and the plant would provide about 350 good jobs. The risk-adjusted WACC is 17%.\n\na. Calculate the NPV and IRR with and without mitigation.\nb. How should the environmental effects be dealt with when evaluating this project?\nc. Should this project be undertaken? If so, should the firm do the mitigation? Why or why not?',
            parts: [
              { id: 'p9_npv_no', label: 'a1. NPV without mitigation ($M)', unit: '$M', expected: 15.95, tolerance: 0.15, decimals: 2 },
              { id: 'p9_irr_no', label: 'a2. IRR without mitigation (%)', unit: '%', expected: 19.86, tolerance: 0.15, decimals: 2 },
              { id: 'p9_npv_mit', label: 'a3. NPV with mitigation ($M)', unit: '$M', expected: -11.25, tolerance: 0.15, decimals: 2 },
              { id: 'p9_irr_mit', label: 'a4. IRR with mitigation (%)', unit: '%', expected: 15.24, tolerance: 0.15, decimals: 2 },
            ],
            hints: [
              'PVIFA(17%, 5) = [1 − 1.17^−5] / 0.17 = 3.199346.',
              'With mitigation, CF_0 = −$280M ($240M + $40M) and annual inflows = $84M; check NPV = −280 + 84(3.199346)!',
            ],
            manualFormula: 'NPV = −Cost + PMT × PVIFA(17%, 5)  |  IRR: PVIFA(IRR, 5) = Cost / PMT',
            solutionSteps: [
              {
                label: 'a1–a2. Without Mitigation (CF_0 = −$240M, PMT = $80M, 5 yrs)',
                detail: 'PVIFA(17%, 5) = [1 − 1.17^−5]/0.17 = 3.199346. NPV = −240 + 80(3.199346) = −240 + 255.9477 = $15.95M. Target PVIFA = 240/80 = 3.0000; bracket 19% (+$1.15M) and 20% (−$0.19M) scaled 4× → exact IRR = 19.86%.',
                formulaLatex: '\\text{NPV}_{\\text{no mit}} = -240 + 80(3.1993) = \\$15.95\\text{M}, \\qquad \\text{IRR} = 19.86\\%',
                result: '$15.95M · 19.86%',
              },
              {
                label: 'a3–a4. With Mitigation (CF_0 = −$280M, PMT = $84M, 5 yrs)',
                detail: 'NPV = −280 + 84(3.199346) = −280 + 268.7451 = −$11.25M. Target PVIFA = 280/84 = 3.3333; bracket 15% (+$0.40M) and 16% (−$1.24M) scaled 4× → exact IRR = 15.24% (< 17% WACC!).',
                formulaLatex: '\\text{NPV}_{\\text{mit}} = -280 + 84(3.1993) = -\\$11.25\\text{M}, \\qquad \\text{IRR} = 15.24\\%',
                result: '−$11.25M · 15.24%',
              },
              {
                label: 'b & c. Environmental Effects & Judgment Call',
                detail: '(b) Internalize quantifiable external effects (possible future fines, lawsuits, reputational damage, or rate-setting backlash) and explicitly disclose unquantifiable environmental and social impacts to the board. (c) Unlike Problem 11-8, mitigation drives NPV negative (−$11.25M) here—so management must weigh the legal right to build, urgent Phoenix power demand, and 350 local jobs against unpriced pollution damages and future regulatory risk before approving without mitigation, seeking cost-sharing/rate recovery, or passing on the plant.',
                result: 'Qualitative trade-off: positive NPV only without mitigation',
              },
            ],
          },
          {
            id: 'cb_c1_num_4',
            title: 'Problem 11-14 · Choosing Mandatory Projects on the Basis of Least Cost (Kim Inc.)',
            sourceRef: 'Brigham & Houston 15e · Problem 11-14 (p. 413, App. B Verified)',
            difficulty: 'Challenge',
            marks: 8,
            patternTag: 'Mandatory Least-Cost PV',
            matchedExampleIndex: 3,
            prompt:
              'CHOOSING MANDATORY PROJECTS ON THE BASIS OF LEAST COST: Kim Inc. must install a new air conditioning unit in its main plant. Kim must install one or the other of the units; otherwise, the highly profitable plant would have to shut down. Two units are available, HCC and LCC (for high and low capital costs, respectively). HCC has a high capital cost but relatively low operating costs, while LCC has a low capital cost but higher operating costs because it uses more electricity. The costs of the units are shown here. Kim’s WACC is 7%.\n\na. Which unit would you recommend? Explain.\nb. If Kim’s controller wanted to know the IRRs of the two projects, what would you tell him?\nc. If the WACC rose to 15%, would this affect your recommendation? Explain your answer and the reason this result occurred.',
            givenTable: {
              headers: ['Unit', '0', '1', '2', '3', '4', '5'],
              rows: [
                ['HCC', '−$600,000', '−$50,000', '−$50,000', '−$50,000', '−$50,000', '−$50,000'],
                ['LCC', '−$100,000', '−$175,000', '−$175,000', '−$175,000', '−$175,000', '−$175,000'],
              ],
            },
            parts: [
              { id: 'pv_hcc_7', label: 'a1. HCC PV of costs @ 7% ($)', unit: '$', expected: -805009.87, tolerance: 25.0, decimals: 2 },
              { id: 'pv_lcc_7', label: 'a2. LCC PV of costs @ 7% ($)', unit: '$', expected: -817534.55, tolerance: 25.0, decimals: 2 },
              { id: 'pv_hcc_15', label: 'c1. HCC PV of costs @ 15% ($)', unit: '$', expected: -767607.75, tolerance: 25.0, decimals: 2 },
              { id: 'pv_lcc_15', label: 'c2. LCC PV of costs @ 15% ($)', unit: '$', expected: -686627.14, tolerance: 25.0, decimals: 2 },
            ],
            hints: [
              'Enter cost cash flows with MINUS signs so the least-cost unit has the highest (least-negative) PV.',
              'PVIFA(7%, 5) = 4.100197 and PVIFA(15%, 5) = 3.352155.',
            ],
            manualFormula: 'PV(Costs) = −CF_0 − PMT_cost × PVIFA(WACC, 5)  [Pick least-negative PV]',
            solutionSteps: [
              {
                label: 'a. Compare PV of Costs at WACC = 7%',
                detail: 'PVIFA(7%, 5) = [1 − 1.07^−5]/0.07 = 4.100197. HCC: −600,000 − 50,000(4.100197) = −$805,009.87. LCC: −100,000 − 175,000(4.100197) = −$817,534.55. Choose HCC because it has the smaller present-value cost (saves $12,524.68).',
                formulaLatex: '\\text{PV}_{\\text{HCC}}(7\\%) = -\\$805{,}009.87 \\;>\\; \\text{PV}_{\\text{LCC}}(7\\%) = -\\$817{,}534.55',
                result: 'Recommend HCC (−$805,009.87)',
              },
              {
                label: 'b. Why Neither Project Has an IRR',
                detail: 'Every cash flow is negative (no positive inflows and zero sign changes). No finite discount rate can force an all-negative stream’s NPV to zero, so IRR does not exist (is undefined) for standalone cost-only projects. (Note: the incremental savings stream HCC − LCC = [−$500k, +$125k × 5] does have a crossover rate of 7.93%.)',
                result: 'No standalone IRR exists',
              },
              {
                label: 'c. Compare PV of Costs at WACC = 15% (Ranking Reverses!)',
                detail: 'PVIFA(15%, 5) = [1 − 1.15^−5]/0.15 = 3.352155. HCC: −600,000 − 50,000(3.352155) = −$767,607.75. LCC: −100,000 − 175,000(3.352155) = −$686,627.14. Because 15% > the 7.93% crossover rate, higher discounting shrinks LCC’s larger future operating outflows much faster than HCC’s upfront $600k outlay, flipping the recommendation to LCC!',
                formulaLatex: '\\text{PV}_{\\text{LCC}}(15\\%) = -\\$686{,}627.14 \\;>\\; \\text{PV}_{\\text{HCC}}(15\\%) = -\\$767{,}607.75',
                result: 'Switch to LCC (−$686,627.14)',
              },
            ],
          },
          {
            id: 'cb_c1_num_5',
            title: 'Problem 11-20 · Two-Stage Annuity NPV Given IRR',
            sourceRef: 'Brigham & Houston 15e · Problem 11-20 (p. 414, App. B Verified)',
            difficulty: 'Challenge',
            marks: 7,
            patternTag: 'Hidden Cost From IRR (Two-Stage Annuity)',
            matchedExampleIndex: 2,
            prompt:
              'NPV: A project has annual cash flows of $5,000 for the next 10 years and then $9,000 each year for the following 10 years. The IRR of this 20-year project is 8.52%. If the firm’s WACC is 8%, what is the project’s NPV?',
            parts: [
              { id: 'npv20', label: 'Project NPV at 8% WACC ($)', unit: '$', expected: 2698.89, tolerance: 5.0, decimals: 2 },
            ],
            hints: [
              'Because NPV = 0 at IRR = 8.52%, the hidden initial cost |CF_0| equals the PV of both 10-year annuities discounted at 8.52%.',
              'Treat Years 11–20 as a 10-year ordinary annuity whose PV at t = 10 must be discounted back 10 more years: ÷ (1 + r)^10!',
            ],
            manualFormula: '|CF_0| = PV(inflows @ 8.52%)  →  NPV = −|CF_0| + PV(inflows @ 8%)',
            solutionSteps: [
              {
                label: 'Step 1: Recover Hidden Initial Cost |CF_0| Using IRR = 8.52%',
                detail: 'By definition, NPV(8.52%) = 0, so |CF_0| = PV of inflows at 8.52%. PVIFA(8.52%, 10) = 6.555484. Years 1–10: 5,000(6.555484) = $32,777.42. Years 11–20: 9,000(6.555484) / 1.0852^10 = $26,046.69. Total |CF_0| = $58,824.11.',
                formulaLatex: '|CF_0| = 5{,}000(6.5555) + \\frac{9{,}000(6.5555)}{1.0852^{10}} = \\$32{,}777.42 + \\$26{,}046.69 = \\$58{,}824.11',
                result: '$58,824.11',
              },
              {
                label: 'Step 2: Discount Both Stages at WACC = 8% and Subtract |CF_0|',
                detail: 'PVIFA(8%, 10) = 6.710081. Years 1–10: 5,000(6.710081) = $33,550.41. Years 11–20: 9,000(6.710081) / 1.08^10 = $27,972.59. Sum = $61,523.00 minus $58,824.11 = $2,698.89.',
                formulaLatex: '\\text{NPV}(8\\%) = -58{,}824.11 + 33{,}550.41 + 27{,}972.59 = \\$2{,}698.89',
                result: '$2,698.89',
              },
            ],
          },
        ],
      },
    },
    {
      id: 'cb-c2',
      number: '02',
      title: 'Internal Rate of Return (IRR) & Multiple IRRs (Sec. 11-3 & 11-4, Eq. 11.2)',
      subtitle: 'Manual bracketing interpolation and diagnosing non-normal cash flows.',
      intuition: [
        'IRR is the exact discount rate where a project breaks even (NPV = 0)—conceptually identical to Yield to Maturity on a bond! Without a financial calculator on paper exams, solve IRR manually by trying two round rates: one giving a small positive NPV (r_low) and one giving a small negative NPV (r_high), then interpolating linearly.',
        'Beware of Section 11-4’s Multiple-IRR Trap: every time a project’s cash flows flip sign (e.g., [-, +, -]), the NPV equation can yield another real IRR. In Project M ([-$1.6M, +$10M, -$10M]), BOTH 25% and 400% yield exact NPV = 0! Never rely on IRR when future cash outflows occur—use NPV or MIRR.',
      ],
      formulaLatex: '\\sum_{t=0}^N \\frac{CF_t}{(1 + \\text{IRR})^t} = 0 \\qquad \\text{(Dual roots: set } x = \\frac{1}{1+\\text{IRR}}\\text{ and solve quadratic)}',
      formulaNote: 'Brigham & Houston 15e Equation 11.2 (Independent normal rule: accept if IRR > WACC)',
      symbolLegend: [
        {
          symbol: 'IRR',
          fullForm: 'Internal Rate of Return',
          meaning: 'Discount rate that forces a project’s NPV to equal exactly $0 (accept independent normal project if IRR > WACC).',
          formula: 'Σ CF_t / (1 + IRR)^t = 0',
        },
        {
          symbol: 'CF_t',
          fullForm: 'Project Cash Flow in Year t',
          meaning: 'Normal projects have one sign change (− then all +) and 1 unique IRR; non-normal projects (multiple sign changes) can have multiple IRRs.',
        },
        {
          symbol: 'r_low, r_high',
          fullForm: 'Trial Bracketing Rates for Interpolation',
          meaning: 'Two test discount rates straddling NPV = $0 (NPV_low > 0 and NPV_high < 0) to solve IRR on paper.',
        },
        {
          symbol: 'x = 1 / (1 + IRR)',
          fullForm: 'Quadratic Substitution Variable',
          meaning: 'Algebraic substitution for 3-period non-normal projects (ax² + bx + c = 0) yielding two roots IRR_1 and IRR_2.',
        },
      ],
      deepExplanation: [
        'For normal independent projects (1 initial outflow followed by inflows), NPV slopes smoothly downward so NPV > 0 whenever IRR > WACC—producing identical accept/reject calls as NPV.',
        'However, IRR relies mathematically on reinvesting intermediate inflows at IRR itself rather than WACC, and non-normal cash flows with land-reclamation outflows at t = N yield multiple real roots where standard IRR rules break down.',
      ],
      walkthroughs: [
        {
          title: 'Table 11.1 & Fig. 11.2 · Normal Cash Flow IRR (Projects S & L)',
          patternTag: 'Normal Cash Flow IRR (Eq. 11.2)',
          sourceRef: 'Brigham & Houston 15e · Ch 11 Sec. 11-3 Fig. 11.2 (pp. 392–393)',
          scenario:
            'Using Table 11.1 after-tax cash flows for Projects S and L (WACC = 10%), solve for each project’s unique IRR by setting NPV = 0 and bracketing manually via linear interpolation.',
          givenTable: {
            headers: ['Project', '0', '1', '2', '3', '4'],
            rows: [
              ['Project S', '−$1,000', '$500', '$400', '$300', '$100'],
              ['Project L', '−$1,000', '$100', '$300', '$400', '$675'],
            ],
          },
          steps: [
            {
              label: 'Step 1: Project S — Bracket Between 14% and 15%',
              detail: 'Each project has only 1 sign change (−, +, +, +, +), guaranteeing 1 unique IRR. For S: NPV(14%) = +$8.08; NPV(15%) = −$8.33. Interpolate: 14% + 1% × [8.08 / (8.08 + 8.33)] = 14.49% (exact = 14.489%).',
              formulaLatex: '\\text{IRR}_S \\approx 14\\% + 1\\%\\left(\\frac{8.08}{8.08 - (-8.33)}\\right) = 14.49\\% \\;\\;(\\text{exact } 14.489\\%)',
              result: '14.489%',
            },
            {
              label: 'Step 2: Project L — Bracket Between 13% and 14%',
              detail: 'For L: NPV(13%) = +$14.65; NPV(14%) = −$11.80. Interpolate: 13% + 1% × [14.65 / (14.65 + 11.80)] = 13.55% (exact = 13.549%). Both exceed 10% WACC, so if independent accept both!',
              formulaLatex: '\\text{IRR}_L \\approx 13\\% + 1\\%\\left(\\frac{14.65}{14.65 - (-11.80)}\\right) = 13.55\\% \\;\\;(\\text{exact } 13.549\\%)',
              result: '13.549%',
            },
          ],
          finalAnswer: 'IRR_S = 14.489% · IRR_L = 13.549% (Unique normal IRRs; independent: accept both vs. 10% WACC)',
          manualFormula: 'IRR ≈ r_low + (r_high − r_low) × NPV_low / (NPV_low − NPV_high)',
        },
        {
          title: 'Sec. 11-4 & Fig. 11.3 · Proof of Multiple IRRs on Project M',
          patternTag: 'Quadratic Dual IRRs [−, +, −]',
          sourceRef: 'Brigham & Houston 15e · Ch 11 Sec. 11-4 Fig. 11.3 (pp. 396–397)',
          scenario:
            'To illustrate multiple IRRs, suppose a firm is considering a potential strip mine (Project M) that has a cost of $1.6 million and will produce a cash flow of $10 million at the end of Year 1. Then at the end of Year 2, the firm must spend $10 million to restore the land to its original condition. Solve for both IRRs and evaluate NPV at WACC = 10%.',
          givenTable: {
            headers: ['Item', 'Year 0', 'End of Year 1', 'End of Year 2'],
            rows: [
              ['Cash flows ($M)', '−$1.6', '+$10', '−$10'],
            ],
          },
          steps: [
            {
              label: 'Step 1: Factor the Quadratic in x = 1 / (1 + IRR)',
              detail: 'Set NPV = −1.6 + 10x − 10x² = 0 where x = 1/(1+IRR). Dividing by −10 gives x² − x + 0.16 = 0, factoring cleanly into (x − 0.80)(x − 0.20) = 0.',
              formulaLatex: '(x - 0.80)(x - 0.20) = 0 \\implies \\text{IRR}_1 = \\frac{1}{0.80} - 1 = 25\\%, \\quad \\text{IRR}_2 = \\frac{1}{0.20} - 1 = 400\\%',
              result: '25% and 400%',
            },
            {
              label: 'Step 2: Evaluate NPV Directly at 10% WACC (Only NPV Resolves)',
              detail: 'Sign changes occur twice (−, +, −), creating 2 real roots. Evaluate NPV directly: at 10%, NPV = −1.6 + 10/1.10 − 10/1.10² = −$0.7736M (Reject!). NPV is positive only between 25% and 400% (e.g., at 110%, NPV = +$0.8943M).',
              formulaLatex: '\\text{NPV}(10\\%) = -1.6 + \\frac{10}{1.10} - \\frac{10}{1.10^2} = -\\$0.7736\\text{M} \\;\\;(\\text{Reject!})',
              result: '−$0.7736M (Reject)',
            },
          ],
          finalAnswer: 'Project M has TWO IRRs (25% and 400%); at 10% WACC, NPV = −$0.7736M (Reject)',
          manualFormula: 'Let x = 1/(1+IRR): solve ax^2 + bx + c = 0, then IRR = (1/x) − 1',
        },
        {
          title: 'Sec. 11-4 Self-Test · Project MM (3-Year Non-Normal Multiple IRRs)',
          patternTag: 'Cubic Non-Normal Multiple IRRs',
          sourceRef: 'Brigham & Houston 15e · Ch 11 Sec. 11-4 Self-Test (p. 397)',
          scenario:
            'Project MM has end-of-year cash flows shown below. Calculate MM’s NPV at discount rates of 0%, 10%, 12.2258%, 25%, 122.1470%, and 150%. What are MM’s IRRs? If the cost of capital is 10%, should the project be accepted or rejected?',
          givenTable: {
            headers: ['Project', '0', '1', '2', '3'],
            rows: [
              ['Project MM', '−$1,000', '$2,000', '$2,000', '−$3,350'],
            ],
          },
          steps: [
            {
              label: 'Step 1: Count Sign Changes & Build NPV Profile Table',
              detail: 'Sign pattern is (−, +, +, −) — two sign changes signal potential multiple IRRs! Compute NPV(r) = −1,000 + 2,000/(1+r) + 2,000/(1+r)² − 3,350/(1+r)³ at each rate: 0% → −$350.00; 10% → −$45.83; 12.2258% → $0.00; 25% → +$164.80; 122.1470% → $0.00; 150% → −$94.40.',
              formulaLatex: '\\text{NPV}(10\\%) = -1{,}000 + \\frac{2{,}000}{1.10} + \\frac{2{,}000}{1.10^2} - \\frac{3{,}350}{1.10^3} = -\\$45.83',
              result: '−$350 → +$164.80 → −$94.40',
            },
            {
              label: 'Step 2: Read Both IRRs & Apply NPV Decision Rule at 10%',
              detail: 'The profile crosses zero twice: IRR_1 = 12.23% and IRR_2 = 122.15%. Because NPV(10%) = −$45.83 < $0, reject Project MM (always use NPV or MIRR when 2+ sign changes appear!).',
              result: 'Reject at 10% WACC',
            },
          ],
          finalAnswer: 'IRRs = 12.23% and 122.15% · At 10% WACC, NPV = −$45.83 (Reject)',
          manualFormula: 'Count sign flips: ≥ 2 flips → scan NPV(r) across rates to spot all zero-crossings; decide by NPV',
        },
      ],
      commonMistake: {
        trap: 'Reporting whichever IRR your calculator/first guess finds on a non-normal project [-, +, -], or changing IRR when WACC changes',
        whyWrong: 'First, a project’s IRR depends ONLY on cash flows (CF_0..CF_N), never on WACC! Second, when CF_N < 0, a single IRR rule cannot tell you whether accept region is below or above IRR.',
        howToAvoid: 'Count sign flips immediately: >= 2 flips → STOP using IRR and compute NPV & MIRR.',
      },
      practice: {
        mcq: {
          id: 'cb_c2_mcq',
          question:
            'Under which exact set of conditions will NPV and IRR ALWAYS produce identical accept/reject capital budgeting decisions (15e Q 11-6)?',
          options: [
            'Independent projects, normal cash flows (only 1 sign change), and a constant WACC across projects',
            'Mutually exclusive projects differing sharply in initial scale',
            'Non-normal cash flows with large cleanup costs at project end',
            'Any projects regardless of independence or timing differences',
          ],
          correctIndex: 0,
          explanation:
            'Whenever a project is independent and normal, its NPV profile slopes smoothly downward through 1 IRR—so NPV > 0 if and only if IRR > WACC.',
        },
        numericals: [
          {
            id: 'cb_c2_num',
            title: 'Problem 11-2 · IRR (Annuity Cash Flows)',
            sourceRef: 'Brigham & Houston 15e · Problem 11-2 (p. 411, App. B Verified)',
            difficulty: 'Core',
            marks: 4,
            patternTag: 'Normal Annuity IRR',
            matchedExampleIndex: 0,
            prompt:
              'IRR: Refer to problem 11-1. What is the project’s IRR?\n\n[Problem 11-1 data: Project L costs $65,000, its expected cash inflows are $12,000 per year for 9 years, and its WACC is 9%.]',
            parts: [
              { id: 'irr112', label: 'Project L IRR (%)', unit: '%', expected: 11.57, tolerance: 0.1, decimals: 2 },
            ],
            hints: [
              'For a level annuity, set PVIFA(IRR, 9) = $65,000 / $12,000 = 5.4167.',
              'Try r = 11% (PVIFA = 5.5370, NPV = +$1,444.57) and r = 12% (PVIFA = 5.3282, NPV = −$1,061.00), then interpolate!',
            ],
            manualFormula: 'PVIFA(IRR, 9) = 65,000 / 12,000 = 5.4167  →  interpolate between 11% & 12%',
            solutionSteps: [
              {
                label: 'Step 1: Bracket IRR Using PVIFA Table Values',
                detail: 'Target PVIFA = 65,000 / 12,000 = 5.4167. At r_1 = 11%, PVIFA(11%, 9) = 5.5370 (NPV = +$1,444.57). At r_2 = 12%, PVIFA(12%, 9) = 5.3282 (NPV = −$1,061.00).',
                formulaLatex: '\\text{IRR} \\approx 11\\% + 1\\%\\left(\\frac{1{,}444.57}{1{,}444.57 - (-1{,}061.00)}\\right) = 11.58\\% \\;\\;(\\text{exact } 11.57\\%)',
                result: '11.57%',
              },
            ],
          },
          {
            id: 'cb_c2_num_2',
            title: 'Problem 11-18 · Mall Lease Renegotiation (NPV, Break-Even Rent & Indifference IRR)',
            sourceRef: 'Brigham & Houston 15e · Problem 11-18 (p. 414, App. B Verified)',
            difficulty: 'Challenge',
            marks: 10,
            patternTag: 'Differential Stream IRR',
            matchedExampleIndex: 0,
            prompt:
              'NPV AND IRR: A store has 5 years remaining on its lease in a mall. Rent is $2,000 per month, 60 payments remain, and the next payment is due in 1 month. The mall’s owner plans to sell the property in a year and wants rent at that time to be high so that the property will appear more valuable. Therefore, the store has been offered a “great deal” (owner’s words) on a new 5-year lease. The new lease calls for no rent for 9 months, then payments of $2,600 per month for the next 51 months. The lease cannot be broken, and the store’s WACC is 12% (or 1% per month).\n\na. Should the new lease be accepted? (Hint: Make sure you use 1% per month.)\nb. If the store owner decided to bargain with the mall’s owner over the new lease payment, what new lease payment would make the store owner indifferent between the new and old leases? (Hint: Find FV of the old lease’s original cost at t = 9; then treat this as the PV of a 51-period annuity whose payments represent the rent during months 10 to 60.)\nc. The store owner is not sure of the 12% WACC—it could be higher or lower. At what nominal WACC would the store owner be indifferent between the two leases? (Hint: Calculate the differences between the two payment streams; then find its IRR.)',
            parts: [
              { id: 'p18_pvold', label: 'a1. Old lease PV cost @ 1%/mo ($)', unit: '$', expected: -89910.08, tolerance: 20.0, decimals: 2 },
              { id: 'p18_pvnew', label: 'a2. New lease PV cost @ 1%/mo ($)', unit: '$', expected: -94611.45, tolerance: 20.0, decimals: 2 },
              { id: 'p18_rent', label: 'b. Break-even monthly rent (mos. 10–60) ($)', unit: '$', expected: 2470.80, tolerance: 2.0, decimals: 2 },
              { id: 'p18_wacc', label: 'c. Indifference nominal WACC (%)', unit: '%', expected: 22.94, tolerance: 0.25, decimals: 2 },
            ],
            hints: [
              'PVIFA(1%, 60) = 44.955038; PVIFA(1%, 51) = 39.798136.',
              'Differential stream (Old − New) = −$2,000 in mos. 1–9 and +$600 in mos. 10–60; solve for its monthly IRR and multiply by 12 for nominal annual WACC!',
            ],
            manualFormula: 'PV_new = −2,600 × PVIFA(1%, 51) / 1.01^9  |  Nom. WACC = 12 × monthly IRR(ΔCF)',
            solutionSteps: [
              {
                label: 'a. Compare PV of Both Leases at 1% per Month',
                detail: 'Old lease: −$2,000 × PVIFA(1%, 60) = −$2,000(44.955038) = −$89,910.08. New lease: PV at t = 9 is −$2,600 × PVIFA(1%, 51) = −$2,600(39.798136) = −$103,475.15; discount 9 months back: −103,475.15 / 1.01^9 = −$94,611.45. Reject the new lease—it costs $4,701.38 more in PV terms!',
                formulaLatex: '\\text{PV}_{\\text{Old}} = -\\$89{,}910.08 \\;>\\; \\text{PV}_{\\text{New}} = -\\$94{,}611.45 \\;\\;(\\text{Reject new lease})',
                result: 'No (−$89,910.08 vs −$94,611.45)',
              },
              {
                label: 'b. Break-Even Monthly Rent (Months 10–60)',
                detail: 'Compound old lease’s PV to t = 9: FV_9 = $89,910.08 × 1.01^9 = $98,333.33. Amortize over 51 months at 1%/mo: PMT = $98,333.33 / 39.798136 = $2,470.80.',
                formulaLatex: '\\text{PMT} = \\frac{89{,}910.08(1.01)^9}{\\text{PVIFA}(1\\%, 51)} = \\frac{98{,}333.33}{39.7981} = \\$2{,}470.80',
                result: '$2,470.80',
              },
              {
                label: 'c. Indifference Nominal WACC (Annualized IRR of ΔCF)',
                detail: 'ΔCF (Old − New) = −$2,000 for months 1–9, +$600 for months 10–60. At 1.9%/mo: NPV = +$47.35; at 2.0%/mo: NPV = −$365.28 → monthly IRR = 1.9113%/mo. Multiply by 12 to obtain nominal annual WACC = 12 × 1.9113% = 22.94%.',
                formulaLatex: '\\text{IRR}_{\\text{mo}} = 1.9113\\% \\implies \\text{WACC}_{\\text{nom}} = 12 \\times 1.9113\\% = 22.94\\%',
                result: '22.94%',
              },
            ],
          },
          {
            id: 'cb_c2_num_3',
            title: 'Problem 11-19 · Multiple IRRs and MIRR (Strip Mine)',
            sourceRef: 'Brigham & Houston 15e · Problem 11-19 (p. 414)',
            difficulty: 'Exam Level',
            marks: 9,
            patternTag: 'Quadratic Dual IRRs [−, +, −]',
            matchedExampleIndex: 1,
            prompt:
              'MULTIPLE IRRS AND MIRR: A mining company is deciding whether to open a strip mine, which costs $2 million. Cash inflows of $13 million would occur at the end of Year 1. The land must be returned to its natural state at a cost of $12 million, payable at the end of Year 2.\n\na. Plot the project’s NPV profile.\nb. Should the project be accepted if WACC = 10%? If WACC = 20%? Explain your reasoning.\nc. Think of some other capital budgeting situations in which negative cash flows during or at the end of the project’s life might lead to multiple IRRs.\nd. What is the project’s MIRR at WACC = 10%? At WACC = 20%? Does MIRR lead to the same accept/reject decision for this project as the NPV method? Does the MIRR method always lead to the same accept/reject decision as NPV? (Hint: Consider mutually exclusive projects that differ in size.)',
            parts: [
              { id: 'irr19_lo', label: 'a1. Lower IRR (%)', unit: '%', expected: 11.40, tolerance: 0.15, decimals: 2 },
              { id: 'irr19_hi', label: 'a2. Upper IRR (%)', unit: '%', expected: 438.60, tolerance: 0.5, decimals: 2 },
              { id: 'npv19_10', label: 'b1. NPV @ 10% WACC ($M)', unit: '$M', expected: -0.10, tolerance: 0.03, decimals: 2 },
              { id: 'npv19_20', label: 'b2. NPV @ 20% WACC ($M)', unit: '$M', expected: 0.50, tolerance: 0.03, decimals: 2 },
              { id: 'mirr19_10', label: 'd1. MIRR @ 10% WACC (%)', unit: '%', expected: 9.54, tolerance: 0.1, decimals: 2 },
              { id: 'mirr19_20', label: 'd2. MIRR @ 20% WACC (%)', unit: '%', expected: 22.87, tolerance: 0.1, decimals: 2 },
            ],
            hints: [
              'Let x = 1/(1+IRR): solve −2 + 13x − 12x² = 0 → 12x² − 13x + 2 = 0 with x = [13 ± √(169 − 96)] / 24.',
              'NPV(10%) = −2 + 13/1.1 − 12/1.21; NPV(20%) = −2 + 13/1.2 − 12/1.44. For MIRR, discount the −$12M Year-2 outflow back to t = 0!',
            ],
            manualFormula: '12x^2 − 13x + 2 = 0, IRR = 1/x − 1  |  MIRR = [13(1+r) / (2 + 12/(1+r)^2)]^(1/2) − 1',
            solutionSteps: [
              {
                label: 'a. Both IRRs via Quadratic Formula',
                detail: 'Set −2 + 13x − 12x² = 0 → 12x² − 13x + 2 = 0 where x = 1/(1+IRR). √(169 − 96) = √73 = 8.5440. Plus root: x_1 = (13 + 8.5440)/24 = 0.89767 → IRR_1 = 11.40%. Minus root: x_2 = (13 − 8.5440)/24 = 0.18567 → IRR_2 = 438.60%. NPV profile starts at −$1M (0%), crosses 0 at 11.40%, peaks near 100% (+$1.50M), and crosses 0 again at 438.60%.',
                formulaLatex: 'x = \\frac{13 \\pm \\sqrt{73}}{24} \\implies \\text{IRR}_1 = 11.40\\%, \\quad \\text{IRR}_2 = 438.60\\%',
                result: '11.40% and 438.60%',
              },
              {
                label: 'b. Accept/Reject at WACC = 10% and 20%',
                detail: 'At 10%: NPV = −2 + 13/1.10 − 12/1.10² = −$0.0992M ≈ −$0.10M (Reject!). At 20%: NPV = −2 + 13/1.20 − 12/1.20² = +$0.50M (Accept!).',
                result: '10%: Reject (−$0.10M) · 20%: Accept (+$0.50M)',
              },
              {
                label: 'c & d. Other Non-Normal Examples & MIRR Comparison',
                detail: '(c) Nuclear plant decommissioning, offshore oil-rig removal, major mid-life equipment overhauls, or delayed cleanup liabilities. (d) At 10%: PV_Costs = 2 + 12/1.10² = $11.9174M, TV = 13(1.10) = $14.30M → MIRR = (14.30/11.9174)^0.5 − 1 = 9.54% (< 10%, Reject). At 20%: PV_Costs = 2 + 12/1.20² = $10.3333M, TV = 13(1.20) = $15.60M → MIRR = (15.60/10.3333)^0.5 − 1 = 22.87% (> 20%, Accept). MIRR matches NPV on this independent project, but does NOT always agree with NPV on mutually exclusive projects differing in scale!',
                formulaLatex: '\\text{MIRR}(10\\%) = 9.54\\% < 10\\% \\quad|\\quad \\text{MIRR}(20\\%) = 22.87\\% > 20\\%',
                result: '9.54% (Reject) · 22.87% (Accept)',
              },
            ],
          },
          {
            id: 'cb_c2_num_4',
            title: 'Problem 11-24(i) · Allied Components — World’s Fair Pavilion (Project P)',
            sourceRef: 'Brigham & Houston 15e · Integrated Case 11-24(i) (p. 416)',
            difficulty: 'Exam Level',
            marks: 8,
            patternTag: 'Quadratic Dual IRRs [−, +, −]',
            matchedExampleIndex: 1,
            prompt:
              '[Allied Components Company context: Allied’s average-risk WACC is 10%.]\n\ni. As a separate project (Project P), the firm is considering sponsoring a pavilion at the upcoming World’s Fair. The pavilion would cost $800,000, and it is expected to result in $5 million of incremental cash inflows during its 1 year of operation. However, it would then take another year, and $5 million of costs, to demolish the site and return it to its original condition. Thus, Project P’s expected cash flows (in millions of dollars) look like this:\n\nThe project is estimated to be of average risk, so its WACC is 10%.\n1. What is Project P’s NPV? What is its IRR? Its MIRR?\n2. Draw Project P’s NPV profile. Does Project P have normal or non-normal cash flows? Should this project be accepted? Explain.',
            givenTable: {
              headers: ['Year', '0', '1', '2'],
              rows: [
                ['Project P ($M)', '−$0.8', '$5.0', '−$5.0'],
              ],
            },
            parts: [
              { id: 'p24i_npv', label: '1a. Project P NPV @ 10% ($M)', unit: '$M', expected: -0.39, tolerance: 0.03, decimals: 2 },
              { id: 'p24i_irr1', label: '1b. Project P lower IRR (%)', unit: '%', expected: 25.00, tolerance: 0.2, decimals: 2 },
              { id: 'p24i_irr2', label: '1c. Project P upper IRR (%)', unit: '%', expected: 400.00, tolerance: 0.5, decimals: 2 },
              { id: 'p24i_mirr', label: '1d. Project P MIRR @ 10% (%)', unit: '%', expected: 5.60, tolerance: 0.1, decimals: 2 },
            ],
            hints: [
              'Notice these cash flows are exactly HALF of Sec. 11-4 Project M ([−1.6, +10, −10]) — so the quadratic roots are identical!',
              'MIRR discounts −$5.0M at t = 2 back to t = 0: PV_Costs = 0.8 + 5.0/1.10² = $4.9322M; TV = 5.0(1.10) = $5.50M.',
            ],
            manualFormula: '−0.8 + 5x − 5x^2 = 0  →  x = 0.80, 0.20  |  MIRR = (TV / PV_Costs)^(1/2) − 1',
            solutionSteps: [
              {
                label: '1. Project P NPV, Dual IRRs & MIRR at 10% WACC',
                detail: 'NPV = −0.8 + 5.0/1.10 − 5.0/1.10² = −0.8 + 4.5455 − 4.1322 = −$0.3868M ≈ −$0.39M. Dividing −0.8 + 5x − 5x² = 0 by −5 gives x² − x + 0.16 = (x − 0.80)(x − 0.20) = 0 → IRR_1 = 25%, IRR_2 = 400%. PV_Costs = 0.8 + 5.0/1.21 = $4.9322M; TV = 5.0(1.10) = $5.50M → MIRR = (5.50/4.9322)^0.5 − 1 = 5.60%.',
                formulaLatex: '\\text{NPV} = -\\$0.39\\text{M}, \\quad \\text{IRRs} = 25\\%,\\; 400\\%, \\quad \\text{MIRR} = 5.60\\%',
                result: '−$0.39M · 25% & 400% · 5.60%',
              },
              {
                label: '2. Cash Flow Pattern & Recommendation',
                detail: 'Non-normal cash flows (two sign changes: −, +, −), creating a hump-shaped NPV profile that starts at −$0.80M (0%), crosses zero upward at 25%, peaks near 100%, and crosses zero downward at 400%. Reject Project P because NPV = −$0.39M < $0 (and MIRR = 5.60% < 10% WACC).',
                result: 'Non-normal · Reject',
              },
            ],
          },
          {
            id: 'cb_c2_num_5',
            title: 'Problem 11-17(a)–(b) · Non-Normal Multi-Sign Cash Flows (NPV & IRR)',
            sourceRef: 'Brigham & Houston 15e · Problem 11-17(a)–(b) (p. 413)',
            difficulty: 'Challenge',
            marks: 8,
            patternTag: 'Non-Normal Sign-Change IRR Check',
            matchedExampleIndex: 2,
            prompt:
              'CAPITAL BUDGETING CRITERIA: A company has an 11% WACC and is considering two mutually exclusive investments (that cannot be repeated) with the following cash flows:\n\na. What is each project’s NPV?\nb. What is each project’s IRR?',
            givenTable: {
              headers: ['Project', '0', '1', '2', '3', '4', '5', '6', '7'],
              rows: [
                ['Project A', '−$300', '−$387', '−$193', '−$100', '$600', '$600', '$850', '−$180'],
                ['Project B', '−$405', '$134', '$134', '$134', '$134', '$134', '$134', '$0'],
              ],
            },
            parts: [
              { id: 'p17ab_npva', label: 'a1. Project A NPV @ 11% ($)', unit: '$', expected: 240.64, tolerance: 0.5, decimals: 2 },
              { id: 'p17ab_npvb', label: 'a2. Project B NPV @ 11% ($)', unit: '$', expected: 161.89, tolerance: 0.5, decimals: 2 },
              { id: 'p17ab_irra', label: 'b1. Project A positive IRR (%)', unit: '%', expected: 18.10, tolerance: 0.2, decimals: 2 },
              { id: 'p17ab_irrb', label: 'b2. Project B IRR (%)', unit: '%', expected: 23.97, tolerance: 0.2, decimals: 2 },
            ],
            hints: [
              'Project A has 2 sign changes (−, −, −, −, +, +, +, −), so check for extra real roots—there is one economically meaningless negative root (−81.62%) and one positive root near 18%.',
              'Project B is a clean 6-year $134 annuity (Year 7 = $0), so PVIFA(11%, 6) = 4.230538.',
            ],
            manualFormula: 'NPV_A = Σ CF_t / 1.11^t  |  NPV_B = −405 + 134 × PVIFA(11%, 6)  |  Bracket IRR',
            solutionSteps: [
              {
                label: 'a. NPVs at WACC = 11%',
                detail: 'Project A: −300 − 348.65 − 156.64 − 73.12 + 395.24 + 356.07 + 454.44 − 86.70 = $240.64. Project B: −405 + 134(4.230538) = −405 + 566.89 = $161.89.',
                formulaLatex: '\\text{NPV}_A = \\$240.64, \\qquad \\text{NPV}_B = \\$161.89',
                result: 'A: $240.64 · B: $161.89',
              },
              {
                label: 'b. IRRs & Non-Normal Sign-Change Diagnosis',
                detail: 'Project A is non-normal (two sign changes) and has two real roots: −81.62% (economically meaningless) and +18.10% (bracket: 18% → +$2.66, 19% → −$24.15). Project B is normal: PVIFA(IRR_B, 6) = 405/134 = 3.0224; bracket 23% (+$9.36) and 24% (−$0.26) → 23.97%. Note IRR picks B while NPV picks A at 11%!',
                formulaLatex: '\\text{IRR}_A = 18.10\\% \\;(\\text{other real root } -81.62\\%), \\qquad \\text{IRR}_B = 23.97\\%',
                result: 'A: 18.10% · B: 23.97%',
              },
            ],
          },
        ],
      },
    },
    {
      id: 'cb-c4',
      number: '03',
      title: 'Reinvestment Rate Assumptions & Modified IRR (MIRR) (Sec. 11-5 & 11-6, Eq. 11.2a)',
      subtitle: 'Reinvesting positive inflows at WACC and collapsing all costs to t = 0.',
      intuition: [
        'Managers love a single percentage return rate, yet regular IRR suffers from two flaws: unrealistic reinvestment at IRR and multiple IRRs when negative cash flows recur later. MIRR fixes BOTH cleanly.',
        'Step 1: Discount EVERY negative cash flow (t = 0 AND any mid-life or ending outflow like Year 7 cleanup) back to t = 0 at WACC to get PV of Costs. Step 2: Compound EVERY positive cash flow forward to the final year N at WACC to get Terminal Value (TV). Step 3: Solve MIRR = (TV / |PV of Costs|)^(1/N) - 1.',
      ],
      formulaLatex: '\\text{MIRR} = \\left(\\frac{TV}{PV_{\\text{Costs}}}\\right)^{1/N} - 1 = \\left(\\frac{\\sum CIF_t(1+\\text{WACC})^{N-t}}{\\sum |COF_t|/(1+\\text{WACC})^t}\\right)^{1/N} - 1 \\qquad PV_{\\text{Costs}} = \\frac{TV}{(1 + \\text{MIRR})^N}',
      formulaNote: 'Brigham & Houston 15e Section 11-6 Modified Internal Rate of Return',
      symbolLegend: [
        {
          symbol: 'MIRR',
          fullForm: 'Modified Internal Rate of Return',
          meaning: 'Superior percentage return assuming cash inflows reinvest at WACC (never IRR), fixing multiple IRRs and ranking conflicts more cleanly.',
          formula: 'MIRR = (TV / PV_Costs)^(1/N) − 1',
        },
        {
          symbol: 'CIF_t & TV',
          fullForm: 'Cash Inflows & Terminal Value at Year N',
          meaning: 'Each positive inflow CIF_t is compounded forward (N − t) years at WACC and summed into Terminal Value TV.',
        },
        {
          symbol: 'COF_t & PV_Costs',
          fullForm: 'Cash Outflows & Present Value of Costs',
          meaning: 'All negative outflows |COF_t| (whether at t = 0, mid-life, or Year N!) are discounted back to t = 0 at WACC and summed into PV_Costs.',
        },
        {
          symbol: 'N & WACC',
          fullForm: 'Project Life & Reinvestment/Discount Rate',
          meaning: 'N is the project’s final year; WACC is used for BOTH discounting costs and compounding inflows.',
        },
      ],
      deepExplanation: [
        'By separating negative cash flows into t = 0 and positive cash flows into t = N, MIRR converts any irregular non-normal project into a single normalized cash flow pair [-PV_Costs, +TV] with strictly one unique solution.',
        'Because intermediate cash flows compound at WACC rather than IRR, MIRR mirrors NPV’s economic reinvestment logic—agreeing with NPV rankings whenever two mutually exclusive projects share the same initial investment scale.',
      ],
      walkthroughs: [
        {
          title: 'Fig. 11.4 · Normal Project MIRR (Projects S & L at 10% WACC)',
          patternTag: 'Normal Project MIRR (Eq. 11.2a)',
          sourceRef: 'Brigham & Houston 15e · Ch 11 Sec. 11-6 Fig. 11.4 (pp. 399–400)',
          scenario:
            'Using Table 11.1 cash flows at WACC = 10%, compute the Modified IRR (MIRR) for both Project S and Project L by discounting all outflows to t = 0 and compounding all inflows to Year 4.',
          givenTable: {
            headers: ['Project', '0', '1', '2', '3', '4'],
            rows: [
              ['Project S', '−$1,000', '$500', '$400', '$300', '$100'],
              ['Project L', '−$1,000', '$100', '$300', '$400', '$675'],
            ],
          },
          steps: [
            {
              label: 'Step 1: Project S Terminal Value & MIRR',
              detail: 'Only one outflow exists at t = 0: PV_Costs = $1,000. Compound positive inflows to Year 4 at 10%: 500(1.10)³ = $665.50; 400(1.10)² = $484.00; 300(1.10)¹ = $330.00; 100(1.10)⁰ = $100.00 → TV_S = $1,579.50. Solve (1,579.50 / 1,000)^(1/4) − 1 = 12.11%.',
              formulaLatex: '\\text{MIRR}_S = \\left(\\frac{1{,}579.50}{1{,}000}\\right)^{1/4} - 1 = 12.11\\%',
              result: '12.11%',
            },
            {
              label: 'Step 2: Project L Terminal Value & MIRR',
              detail: 'PV_Costs = $1,000. Compound inflows to Year 4: 100(1.10)³ = $133.10; 300(1.10)² = $363.00; 400(1.10)¹ = $440.00; 675(1.10)⁰ = $675.00 → TV_L = $1,611.10. Solve (1,611.10 / 1,000)^(1/4) − 1 = 12.66% (> 12.11%, agreeing with NPV_L > NPV_S!).',
              formulaLatex: '\\text{MIRR}_L = \\left(\\frac{1{,}611.10}{1{,}000}\\right)^{1/4} - 1 = 12.66\\%',
              result: '12.66%',
            },
          ],
          finalAnswer: 'MIRR_S = 12.11% · MIRR_L = 12.66% (Unlike IRR, MIRR correctly ranks L over S!)',
          manualFormula: 'MIRR = (TV / PV_Costs)^(1/N) − 1',
        },
        {
          title: 'Sec. 11-6 Quick Question · Projects A & B (NPV, IRR & MIRR Conflict)',
          patternTag: '2-Year MIRR vs. IRR Comparison',
          sourceRef: 'Brigham & Houston 15e · Ch 11 Sec. 11-6 Quick Question (pp. 400–401)',
          scenario:
            'Projects A and B have the cash flows shown below and a cost of capital of 10%. (a) What are the projects’ NPVs, IRRs, and MIRRs? (b) Which project would each method select if the projects were mutually exclusive?',
          givenTable: {
            headers: ['Project', '0', '1', '2'],
            rows: [
              ['Project A', '−$1,000', '$1,150', '$100'],
              ['Project B', '−$1,000', '$100', '$1,300'],
            ],
          },
          steps: [
            {
              label: 'Step 1: Project A — NPV, IRR & MIRR',
              detail: 'NPV_A = −1,000 + 1,150/1.10 + 100/1.10² = $128.10. IRR_A = 23.12%. TV_A = 1,150(1.10) + 100 = $1,365 → MIRR_A = (1,365/1,000)^(1/2) − 1 = 16.83%.',
              formulaLatex: '\\text{NPV}_A = \\$128.10, \\quad \\text{IRR}_A = 23.12\\%, \\quad \\text{MIRR}_A = 16.83\\%',
              result: 'MIRR_A = 16.83%',
            },
            {
              label: 'Step 2: Project B — NPV, IRR & MIRR (Winner!)',
              detail: 'NPV_B = −1,000 + 100/1.10 + 1,300/1.10² = $165.29. IRR_B = 19.13%. TV_B = 100(1.10) + 1,300 = $1,410 → MIRR_B = (1,410/1,000)^(1/2) − 1 = 18.74%. Both NPV and MIRR choose Project B, while IRR mistakenly picks A!',
              formulaLatex: '\\text{NPV}_B = \\$165.29, \\quad \\text{IRR}_B = 19.13\\%, \\quad \\text{MIRR}_B = 18.74\\%',
              result: 'Choose B (NPV & MIRR agree)',
            },
          ],
          finalAnswer: 'NPV & MIRR pick Project B ($165.29; 18.74%) while IRR picks A (23.12%) → Select Project B',
          manualFormula: 'Compare NPVs first to find wealth winner, then check MIRR = (TV / PV_Costs)^(1/N) − 1',
        },
        {
          title: 'Mid-Life & Final-Year Outflow MIRR (Problem 11-17(c) Project A)',
          patternTag: 'Non-Normal Multi-Outflow MIRR',
          sourceRef: 'Brigham & Houston 15e · Ch 11 Problem 11-17(c) (p. 413)',
          scenario:
            'A company has an 11% WACC and is evaluating Project A with multiple negative cash flows in Years 0, 1, 2, 3, AND Year 7. Compute Project A’s MIRR using Eq. 11.2a (discount all negative outflows to t = 0; compound all positive inflows to t = 7).',
          givenTable: {
            headers: ['Year', '0', '1', '2', '3', '4', '5', '6', '7'],
            rows: [
              ['Project A', '−$300', '−$387', '−$193', '−$100', '$600', '$600', '$850', '−$180'],
            ],
          },
          steps: [
            {
              label: 'Step 1: Discount ALL Negative Outflows (t = 0, 1, 2, 3, AND 7) at 11%',
              detail: 'PV_Costs = 300 + 387/1.11 + 193/1.11² + 100/1.11³ + 180/1.11⁷ = 300 + 348.65 + 156.64 + 73.12 + 86.70 = $965.11.',
              formulaLatex: '\\text{PV}_{\\text{Costs}} = 300 + \\frac{387}{1.11} + \\frac{193}{1.11^2} + \\frac{100}{1.11^3} + \\frac{180}{1.11^7} = \\$965.11',
              result: '$965.11',
            },
            {
              label: 'Step 2: Compound ALL Positive Inflows (t = 4, 5, 6) to t = 7 at 11%',
              detail: 'TV = 600(1.11)³ + 600(1.11)² + 850(1.11)¹ = 820.58 + 739.26 + 943.50 = $2,503.34. Solve (2,503.34 / 965.11)^(1/7) − 1 = 14.59%.',
              formulaLatex: '\\text{MIRR}_A = \\left(\\frac{2{,}503.34}{965.11}\\right)^{1/7} - 1 = 14.59\\%',
              result: '14.59%',
            },
          ],
          finalAnswer: 'Project A MIRR at 11% WACC = 14.59% (all 5 outflows discounted to t = 0)',
          manualFormula: 'PV_Costs = Σ |COF_t|/(1+r)^t  |  TV = Σ CIF_t(1+r)^(N−t)  |  MIRR = (TV/PV_Costs)^(1/N) − 1',
        },
        {
          title: 'Algebraic Template · Reverse-Solving Unknown Cash Flow or Annuity From MIRR',
          patternTag: 'Reverse-Solve Unknown CF from MIRR',
          sourceRef: 'Brigham & Houston 15e · Eq. 11.2a Algebraic Rearrangement',
          scenario:
            'Illustrative template for exam reverse-solve questions: suppose a 3-year project has CF_0 = −$400, CF_1 = +$300, CF_2 = −$X (unknown Year-2 outflow), and CF_3 = +$400, with WACC = 10% and MIRR = 12%. Solve for X. (Same template also handles IRR → annuity PMT → MIRR!)',
          steps: [
            {
              label: 'Step 1: Compute TV of Known Positive Inflows at Year N',
              detail: 'Compound CF_1 = $300 two years and keep CF_3 = $400 at Year 3: TV = 300(1.10)² + 400 = $363.00 + $400.00 = $763.00.',
              formulaLatex: '\\text{TV} = 300(1.10)^2 + 400 = \\$763.00',
              result: '$763.00',
            },
            {
              label: 'Step 2: Discount TV Back at MIRR to Get Required Total PV_Costs',
              detail: 'Rearranging Eq. 11.2a: PV_Costs = TV / (1 + MIRR)^N = 763.00 / (1.12)³ = $543.09.',
              formulaLatex: '\\text{PV}_{\\text{Costs}} = \\frac{\\text{TV}}{(1 + \\text{MIRR})^N} = \\frac{763.00}{1.12^3} = \\$543.09',
              result: '$543.09',
            },
            {
              label: 'Step 3: Isolate PV(X) and Compound Forward to Year t',
              detail: 'Subtract known t = 0 outflow: PV(X) = $543.09 − $400.00 = $143.09. Compound forward 2 years at WACC = 10%: X = $143.09 × (1.10)² = $173.14. (For constant-annuity reverse problems given IRR: solve PMT = |CF_0| / PVIFA(IRR, N), then TV = PMT × FVIFA(WACC, N), then MIRR = (TV / |CF_0|)^(1/N) − 1!)',
              formulaLatex: 'X = (543.09 - 400.00) \\times (1.10)^2 = \\$173.14',
              result: '$173.14',
            },
          ],
          finalAnswer: 'Unknown Year-2 outflow X = $173.14 (Rearranged Eq. 11.2a works for any missing outflow or PMT!)',
          manualFormula: 'PV_Costs = TV / (1 + MIRR)^N  →  |COF_t| = [PV_Costs − PV(other costs)] × (1 + WACC)^t',
        },
      ],
      commonMistake: {
        trap: 'Including a Year-2 or Year-7 negative outflow inside Terminal Value instead of discounting it to t = 0 PV of Costs',
        whyWrong: 'In MIRR’s definition (Eq. 11.3 / Fig. 11.4), ALL cash outflows belong in PV of Costs discounted at WACC, and ONLY positive inflows compound forward to Terminal Value.',
        howToAvoid: 'Put a circle around EVERY minus sign—those discount left to t = 0. Put a box around EVERY plus sign—those compound right to t = N!',
      },
      practice: {
        mcq: {
          id: 'cb_c4_mcq',
          question:
            'Why does Modified IRR (MIRR) produce a percentage return superior to traditional IRR for normal projects like S and L (15e Sec. 11-6 & Q 11-9)?',
          options: [
            'Because MIRR assumes intermediate cash inflows are reinvested at WACC (much more realistic than IRR’s assumption of reinvestment at IRR itself) and eliminates multiple IRRs',
            'Because MIRR ignores the Year-0 initial cost',
            'Because MIRR always gives the same ranking as NPV even when projects differ 10x in dollar scale',
            'Because MIRR does not depend on WACC at all',
          ],
          correctIndex: 0,
          explanation:
            'In 15e Sec. 11-6, MIRR’s two core virtues are WACC reinvestment realism and always yielding one unique rate for normal AND non-normal cash flows (though NPV still settles unequal-scale conflicts!).',
        },
        numericals: [
          {
            id: 'cb_c4_num',
            title: 'Problem 11-3 · MIRR (Annuity Cash Flows)',
            sourceRef: 'Brigham & Houston 15e · Problem 11-3 (p. 411)',
            difficulty: 'Core',
            marks: 4,
            patternTag: 'Normal Annuity MIRR',
            matchedExampleIndex: 0,
            prompt:
              'MIRR: Refer to problem 11-1. What is the project’s MIRR?\n\n[Problem 11-1 data: Project L costs $65,000, its expected cash inflows are $12,000 per year for 9 years, and its WACC is 9%.]',
            parts: [
              { id: 'mirr3', label: 'Project L MIRR at 9% WACC (%)', unit: '%', expected: 10.24, tolerance: 0.08, decimals: 2 },
            ],
            hints: [
              'Compound the 9-year $12,000 ordinary annuity forward to Year 9 at WACC = 9%: FVIFA(9%, 9) = (1.09^9 − 1) / 0.09 = 13.021036.',
              'Then compute MIRR = (TV / $65,000)^(1/9) − 1.',
            ],
            manualFormula: 'TV = 12,000 × [(1.09)^9 − 1] / 0.09  →  MIRR = (TV / 65,000)^(1/9) − 1',
            solutionSteps: [
              {
                label: 'Step 1: Terminal Value of 9-Year Annuity at 9%',
                detail: 'PV_Costs = $65,000 at t = 0. FVIFA(9%, 9) = (1.09⁹ − 1) / 0.09 = 13.021036. TV = $12,000 × 13.021036 = $156,252.44.',
                formulaLatex: '\\text{TV} = 12{,}000 \\times 13.021036 = \\$156{,}252.44',
                result: '$156,252.44',
              },
              {
                label: 'Step 2: Solve for MIRR',
                detail: 'Find the annual compound rate turning $65,000 into $156,252.44 over 9 years: (156,252.44 / 65,000)^(1/9) − 1 = 10.24%.',
                formulaLatex: '\\text{MIRR}_L = \\left(\\frac{156{,}252.44}{65{,}000}\\right)^{1/9} - 1 = 10.24\\%',
                result: '10.24%',
              },
            ],
          },
          {
            id: 'cb_c4_num_2',
            title: 'Problem 11-13 · MIRR of the Shareholder-Value-Maximizing Project',
            sourceRef: 'Brigham & Houston 15e · Problem 11-13 (pp. 412–413)',
            difficulty: 'Exam Level',
            marks: 6,
            patternTag: 'Mutually Exclusive MIRR Selection',
            matchedExampleIndex: 1,
            prompt:
              'MIRR: A firm is considering two mutually exclusive projects, X and Y, with the following cash flows:\n\nThe projects are equally risky, and their WACC is 11%. What is the MIRR of the project that maximizes shareholder value?',
            givenTable: {
              headers: ['Project', '0', '1', '2', '3', '4'],
              rows: [
                ['Project X', '−$1,000', '$110', '$300', '$430', '$700'],
                ['Project Y', '−$1,000', '$1,100', '$90', '$55', '$50'],
              ],
            },
            parts: [
              { id: 'npv13_x', label: 'Project X NPV @ 11% ($)', unit: '$', expected: 118.11, tolerance: 0.5, decimals: 2 },
              { id: 'npv13_y', label: 'Project Y NPV @ 11% ($)', unit: '$', expected: 137.19, tolerance: 0.5, decimals: 2 },
              { id: 'mirr13', label: 'MIRR of better project (Project Y) (%)', unit: '%', expected: 14.63, tolerance: 0.08, decimals: 2 },
            ],
            hints: [
              'First check NPV_X and NPV_Y at 11% to verify which project actually maximizes shareholder value!',
              'TV_Y = 1,100(1.11)³ + 90(1.11)² + 55(1.11) + 50.',
            ],
            manualFormula: 'Max NPV identifies winner → MIRR = (TV / PV_Costs)^(1/4) − 1',
            solutionSteps: [
              {
                label: 'Step 1: Identify Shareholder-Value Winner via NPV at 11%',
                detail: 'NPV_X = −1,000 + 110/1.11 + 300/1.11² + 430/1.11³ + 700/1.11⁴ = −1,000 + 99.10 + 243.49 + 314.41 + 461.11 = $118.11. NPV_Y = −1,000 + 1,100/1.11 + 90/1.11² + 55/1.11³ + 50/1.11⁴ = −1,000 + 990.99 + 73.05 + 40.22 + 32.94 = $137.19. Project Y wins!',
                formulaLatex: '\\text{NPV}_Y = \\$137.19 \\;>\\; \\text{NPV}_X = \\$118.11',
                result: 'Project Y wins',
              },
              {
                label: 'Step 2: Compute Project Y MIRR (vs. X = 14.14%)',
                detail: 'TV_Y = 1,100(1.11)³ + 90(1.11)² + 55(1.11) + 50 = 1,504.39 + 110.89 + 61.05 + 50.00 = $1,726.33. MIRR_Y = (1,726.33 / 1,000)^(1/4) − 1 = 14.63% (and TV_X = $1,697.37 → MIRR_X = 14.14%).',
                formulaLatex: '\\text{MIRR}_Y = \\left(\\frac{1{,}726.33}{1{,}000}\\right)^{1/4} - 1 = 14.63\\%',
                result: '14.63%',
              },
            ],
          },
          {
            id: 'cb_c4_num_3',
            title: 'Problem 11-19(d) · Strip Mine Non-Normal MIRR at 10% and 20%',
            sourceRef: 'Brigham & Houston 15e · Problem 11-19(d) (p. 414)',
            difficulty: 'Exam Level',
            marks: 7,
            patternTag: 'Non-Normal Final-Year Outflow MIRR',
            matchedExampleIndex: 2,
            prompt:
              'MULTIPLE IRRS AND MIRR: A mining company is deciding whether to open a strip mine, which costs $2 million. Cash inflows of $13 million would occur at the end of Year 1. The land must be returned to its natural state at a cost of $12 million, payable at the end of Year 2.\n\nd. What is the project’s MIRR at WACC = 10%? At WACC = 20%? Does MIRR lead to the same accept/reject decision for this project as the NPV method? Does the MIRR method always lead to the same accept/reject decision as NPV? (Hint: Consider mutually exclusive projects that differ in size.)',
            parts: [
              { id: 'mirr19d_10', label: 'd1. MIRR @ 10% WACC (%)', unit: '%', expected: 9.54, tolerance: 0.08, decimals: 2 },
              { id: 'mirr19d_20', label: 'd2. MIRR @ 20% WACC (%)', unit: '%', expected: 22.87, tolerance: 0.08, decimals: 2 },
            ],
            hints: [
              'Discount BOTH negative outflows (t = 0 and t = 2) to t = 0 into PV_Costs; compound ONLY the +$13M Year-1 inflow to Year 2!',
              'Notice NPV(10%) = −$0.10M (reject) and NPV(20%) = +$0.50M (accept).',
            ],
            manualFormula: 'PV_Costs = 2 + 12/(1+r)^2  |  TV = 13(1+r)  |  MIRR = (TV / PV_Costs)^(1/2) − 1',
            solutionSteps: [
              {
                label: 'd1. MIRR at WACC = 10%',
                detail: 'PV_Costs = 2 + 12/1.10² = 2 + 9.9174 = $11.9174M. TV = 13(1.10) = $14.30M. MIRR = (14.30 / 11.9174)^(1/2) − 1 = 9.54% (< 10%, Reject—matches NPV = −$0.10M!).',
                formulaLatex: '\\text{MIRR}(10\\%) = \\left(\\frac{14.30}{11.9174}\\right)^{1/2} - 1 = 9.54\\%',
                result: '9.54% (Reject)',
              },
              {
                label: 'd2. MIRR at WACC = 20% & Scale Caveat',
                detail: 'PV_Costs = 2 + 12/1.20² = 2 + 8.3333 = $10.3333M. TV = 13(1.20) = $15.60M. MIRR = (15.60 / 10.3333)^(1/2) − 1 = 22.87% (> 20%, Accept—matches NPV = +$0.50M!). MIRR agrees with NPV for normal independent projects, but does NOT always agree with NPV for mutually exclusive projects differing in scale (size).',
                formulaLatex: '\\text{MIRR}(20\\%) = \\left(\\frac{15.60}{10.3333}\\right)^{1/2} - 1 = 22.87\\%',
                result: '22.87% (Accept)',
              },
            ],
          },
          {
            id: 'cb_c4_num_4',
            title: 'Problem 11-21 · Reverse-Solve Constant Annuity From IRR → MIRR',
            sourceRef: 'Brigham & Houston 15e · Problem 11-21 (p. 414)',
            difficulty: 'Challenge',
            marks: 6,
            patternTag: 'Reverse-Solve Annuity → MIRR',
            matchedExampleIndex: 3,
            prompt:
              'MIRR: Project A costs $1,000, and its cash flows are the same in Years 1 through 10. Its IRR is 16%, and its WACC is 8%. What is the project’s MIRR?',
            parts: [
              { id: 'mirr21', label: 'Project A MIRR at 8% WACC (%)', unit: '%', expected: 11.60, tolerance: 0.08, decimals: 2 },
            ],
            hints: [
              'Step 1: Find the level annual cash flow PMT using IRR = 16%: $1,000 = PMT × PVIFA(16%, 10).',
              'Step 2: Compound PMT for 10 years at WACC = 8% to get TV, then compute (TV / $1,000)^(1/10) − 1.',
            ],
            manualFormula: 'PMT = 1,000 / PVIFA(16%, 10)  →  TV = PMT × FVIFA(8%, 10)  →  MIRR = (TV/1,000)^(1/10) − 1',
            solutionSteps: [
              {
                label: 'Step 1: Recover Annual Cash Inflow PMT From IRR = 16%',
                detail: 'PVIFA(16%, 10) = [1 − 1.16^−10] / 0.16 = 4.833227. Divide $1,000 by 4.833227 → PMT = $206.9011 per year.',
                formulaLatex: '\\text{PMT} = \\frac{1{,}000}{4.833227} = \\$206.90',
                result: '$206.90 / yr',
              },
              {
                label: 'Step 2: Compound PMT at WACC = 8% and Solve MIRR',
                detail: 'FVIFA(8%, 10) = (1.08^10 − 1) / 0.08 = 14.486562. TV = $206.9011 × 14.486562 = $2,997.29. Solve (2,997.29 / 1,000)^(1/10) − 1 = 11.60%.',
                formulaLatex: '\\text{MIRR} = \\left(\\frac{2{,}997.29}{1{,}000}\\right)^{1/10} - 1 = 11.60\\%',
                result: '11.60%',
              },
            ],
          },
          {
            id: 'cb_c4_num_5',
            title: 'Problem 11-22 · Reverse-Solve Unknown Year-2 Cash Outflow From MIRR',
            sourceRef: 'Brigham & Houston 15e · Problem 11-22 (p. 414, App. B Verified)',
            difficulty: 'Challenge',
            marks: 7,
            patternTag: 'Reverse-Solve Unknown Outflow',
            matchedExampleIndex: 3,
            prompt:
              'MIRR: A project has the following cash flows:\n\nThis project requires two outflows at Years 0 and 2, but the remaining cash flows are positive. Its WACC is 10%, and its MIRR is 14.14%. What is the Year 2 cash outflow?',
            givenTable: {
              headers: ['Year', '0', '1', '2', '3', '4', '5'],
              rows: [
                ['Cash Flow', '−$500', '$202', '−$X', '$196', '$350', '$451'],
              ],
            },
            parts: [
              { id: 'cf2_22', label: 'Year 2 cash outflow magnitude X ($)', unit: '$', expected: 250.01, tolerance: 0.5, decimals: 2 },
            ],
            hints: [
              'Compound the 4 positive inflows (Years 1, 3, 4, 5) to Year 5 at WACC = 10% to find TV.',
              'Discount TV back 5 years at MIRR = 14.14% to get total PV_Costs, subtract $500, and compound forward 2 years at 10%!',
            ],
            manualFormula: 'PV_Costs = TV / (1.1414)^5  →  X = (PV_Costs − 500) × (1.10)^2',
            solutionSteps: [
              {
                label: 'Step 1: Compute Terminal Value of Positive Inflows at Year 5 (10%)',
                detail: 'TV = 202(1.10)⁴ + 196(1.10)² + 350(1.10)¹ + 451 = 295.75 + 237.16 + 385.00 + 451.00 = $1,368.91 (exact $1,368.9082).',
                formulaLatex: '\\text{TV} = 202(1.4641) + 196(1.21) + 350(1.10) + 451 = \\$1{,}368.91',
                result: '$1,368.91',
              },
              {
                label: 'Step 2: Discount TV at MIRR = 14.14% & Isolate Year-2 Outflow X',
                detail: 'PV_Costs = $1,368.9082 / (1.1414)⁵ = $1,368.9082 / 1.937268 = $706.62. Subtract $500 t = 0 outflow: PV(X) = $206.62. Compound forward 2 years at 10%: X = $206.6185 × 1.10² = $250.01 (outflow of −$250.01).',
                formulaLatex: '\\text{PV}(X) = \\frac{1{,}368.91}{1.1414^5} - 500 = \\$206.62 \\implies X = 206.62(1.10)^2 = \\$250.01',
                result: '$250.01',
              },
            ],
          },
        ],
      },
    },
    {
      id: 'cb-c3',
      number: '04',
      title: 'NPV Profiles, Crossover Rate & Ranking Conflicts (Sec. 11-7)',
      subtitle: 'Finding the exact crossover rate where two mutually exclusive projects switch rankings.',
      intuition: [
        'Two mutually exclusive projects can clash (`IRR_A > IRR_B`, yet `NPV_B > NPV_A`) for two classic reasons: (1) TIMING differences (Project S returns cash quickly while Project L returns large cash in Years 3–4—like `S` vs `L` or Problem `11-12`), or (2) SCALE differences (Project A costs `$40M` vs `$12M` in Problem `11-16`).',
        'Whenever WACC sits BELOW the **Crossover Rate** (the IRR of incremental cash flows `ΔCF = CF_L - CF_S`), the longer/larger project has higher NPV even if the shorter/smaller project has higher IRR! Why? Because NPV assumes intermediate inflows reinvest at realistic WACC, whereas IRR assumes unrealistic reinvestment at the higher IRR itself.',
      ],
      formulaLatex: '\\sum_{t=0}^N \\frac{CF_{A,t} - CF_{B,t}}{(1 + r_{\\text{cross}})^t} = 0',
      formulaNote: 'Brigham & Houston 15e Section 11-5 NPV Profiles & Crossover Rate',
      symbolLegend: [
        {
          symbol: 'r_cross',
          fullForm: 'Crossover Rate',
          meaning: 'Discount rate where two mutually exclusive projects have identical NPV (NPV_A = NPV_B), found as the IRR of incremental cash flows ΔCF.',
          formula: 'Σ (CF_{A,t} − CF_{B,t}) / (1 + r_cross)^t = 0',
        },
        {
          symbol: 'ΔCF',
          fullForm: 'Incremental Cash Flow Stream',
          meaning: 'Year-by-year cash flow difference (CF_{A,t} − CF_{B,t}) used to compute r_cross.',
        },
        {
          symbol: 'NPV Profile',
          fullForm: 'Net Present Value Sensitivity Curve',
          meaning: 'Plot of NPV (vertical axis) vs. WACC (horizontal axis); conflicts between NPV and IRR happen ONLY when WACC < r_cross (always pick higher NPV!).',
        },
      ],
      deepExplanation: [
        'A lower WACC discounts distant cash flows gently, tilting NPV profiles steeply in favor of larger or back-loaded projects like Project L; a higher WACC crushes distant inflows faster, favoring quick-return projects like Project S.',
        'Whenever WACC < Crossover Rate, NPV and IRR rank mutually exclusive alternatives oppositely. Always follow the project with higher positive NPV because maximizing total shareholder dollars beats percentage return ratios.',
      ],
      walkthroughs: [
        {
          title: 'Sec. 11-7 & Fig. 11.6 · Table 11.1 Projects S & L Crossover Rate = 11.975%',
          patternTag: 'Timing Conflict & Crossover Rate (ΔCF)',
          sourceRef: 'Brigham & Houston 15e · Ch 11 Sec. 11-7 Fig. 11.6 (pp. 402–405)',
          scenario:
            'Using Table 11.1 cash flows, find the exact crossover rate where the NPV profiles of Project S (IRR = 14.489%) and Project L (IRR = 13.549%) intersect, and identify the conflict region.',
          givenTable: {
            headers: ['Row', '0', '1', '2', '3', '4'],
            rows: [
              ['Project S', '−$1,000', '$500', '$400', '$300', '$100'],
              ['− Project L', '−$1,000', '$100', '$300', '$400', '$675'],
              ['Δ = CF_S − CF_L', '$0', '$400', '$100', '−$100', '−$575'],
            ],
          },
          steps: [
            {
              label: 'Step 1: Compute Year-by-Year Incremental Cash Flows ΔCF',
              detail: 'Subtracting L from S (or S from L — same root!) gives Δ = [$0, +$400, +$100, −$100, −$575]. At r = 0%, NPV_S = $300 and NPV_L = $475 (steeply higher y-intercept for long-term L!).',
              formulaLatex: '\\Delta CF = CF_L - CF_S = [0,\\; -400,\\; -100,\\; +100,\\; +575]',
              result: '[0, −400, −100, +100, +575]',
            },
            {
              label: 'Step 2: Bracket IRR(ΔCF) Between 11% and 12%',
              detail: 'Using ΔCF = L − S: at 11%, NPV = −360.36 − 81.16 + 73.12 + 378.77 = +$10.37; at 12%, NPV = −$0.26. Interpolate: 11% + 1% × [10.37 / (10.37 + 0.26)] = 11.975% (at crossover, both projects have NPV = $42.84).',
              formulaLatex: 'r_{\\text{cross}} \\approx 11\\% + \\frac{10.37}{10.37 - (-0.26)}(1\\%) = 11.975\\%',
              result: '11.975%',
            },
          ],
          finalAnswer: 'Crossover Rate = 11.975% → WACC < 11.975%: conflict (choose L on NPV) · WACC > 11.975%: no conflict (choose S)',
          manualFormula: 'Crossover rate = IRR(CF_A − CF_B)  |  Conflict exists iff WACC < r_cross',
        },
        {
          title: 'Sec. 11-7 · Why Long-Term NPV Profiles Are Steeper (Yr-1 vs. Yr-20 Proof)',
          patternTag: 'Discount-Rate Sensitivity (Duration)',
          sourceRef: 'Brigham & Houston 15e · Ch 11 Sec. 11-7 (pp. 403–404)',
          scenario:
            'Show why doubling the discount rate from 5% to 10% hurts distant cash flows dramatically more than near-term cash flows, explaining why long-term projects have steeper NPV profiles.',
          steps: [
            {
              label: 'Step 1: Effect of Doubling r on a Year 1 Cash Flow ($100)',
              detail: 'PV at 5% = $100 / 1.05¹ = $95.24. PV at 10% = $100 / 1.10¹ = $90.91. Percentage decline = ($95.24 − $90.91) / $95.24 = 4.5%.',
              formulaLatex: '\\text{Yr 1 drop} = \\frac{95.24 - 90.91}{95.24} = 4.5\\%',
              result: '−4.5%',
            },
            {
              label: 'Step 2: Effect of Doubling r on a Year 20 Cash Flow ($100)',
              detail: 'PV at 5% = $100 / 1.05²⁰ = $37.69. PV at 10% = $100 / 1.10²⁰ = $14.86. Percentage decline = ($37.69 − $14.86) / $37.69 = 60.6% — over 13× larger impact! Therefore, lower WACC favors long-term projects; higher WACC favors short-term projects.',
              formulaLatex: '\\text{Yr 20 drop} = \\frac{37.69 - 14.86}{37.69} = 60.6\\%',
              result: '−60.6%',
            },
          ],
          finalAnswer: 'Doubling r cuts Yr-1 PV by 4.5% vs. Yr-20 PV by 60.6% → Long-term profiles slope much steeper',
          manualFormula: 'PV decline = [PV(r_low) − PV(r_high)] / PV(r_low)',
        },
        {
          title: 'Sec. 11-3 Box · Scale Conflict Proof (“Why NPV Is Better Than IRR”)',
          patternTag: 'Scale Conflict (Large vs. Small)',
          sourceRef: 'Brigham & Houston 15e · Ch 11 “Why NPV Is Better Than IRR” (p. 395)',
          scenario:
            'A firm with adequate access to capital and a 10% WACC must choose between two equally risky, mutually exclusive projects: Project Large (invest $100,000, receive $50,000/yr for 10 years) and Project Small (invest $1.00, receive $0.60/yr for 10 years). Compare NPV and IRR.',
          steps: [
            {
              label: 'Step 1: Compute Both NPVs at WACC = 10%',
              detail: 'PVIFA(10%, 10) = 6.144567. Project Large: NPV = −$100,000 + $50,000(6.144567) = $207,228.36. Project Small: NPV = −$1.00 + $0.60(6.144567) = $2.69.',
              formulaLatex: '\\text{NPV}_L = \\$207{,}228.36 \\;\\gg\\; \\text{NPV}_S = \\$2.69',
              result: 'L: $207,228.36 vs. S: $2.69',
            },
            {
              label: 'Step 2: Contrast With IRR & Break the Scale Tie',
              detail: 'IRR_S = 59.4% > IRR_L = 49.1%, yet picking S leaves over $207,225 of real shareholder wealth on the table! Scale differences—just like timing differences—cause NPV profiles to cross. Always choose the highest positive NPV.',
              formulaLatex: '\\text{IRR}_S = 59.4\\% > \\text{IRR}_L = 49.1\\%, \\quad \\text{yet choose } L \\;(\\text{max NPV})',
              result: 'Choose Project Large (NPV)',
            },
          ],
          finalAnswer: 'Mutually exclusive scale conflict → Always choose Project Large ($207,228.36 NPV vs. $2.69)',
          manualFormula: 'Timing OR scale differences → profiles cross → choose highest positive NPV',
        },
      ],
      commonMistake: {
        trap: 'Choosing whichever project has higher IRR when WACC is below the crossover rate, or skipping Year-by-Year ΔCF subtraction',
        whyWrong: 'Picking higher-IRR Project S at WACC = 10% earns $78.82 instead of Project L’s $100.40—throwing away $21.58 per $1,000 invested!',
        howToAvoid: 'Whenever WACC < Crossover Rate, follow the steeper NPV curve (higher NPV). Remember IRR NEVER changes when WACC moves.',
      },
      practice: {
        mcq: {
          id: 'cb_c3_mcq',
          question:
            'If a firm’s WACC rises significantly (say from 7% to 15%), how does that shift affect two mutually exclusive projects—one long-term (big late inflows) and one short-term (quick early inflows)—and their IRRs (15e Q 11-5)?',
          options: [
            'Higher WACC penalizes distant cash flows exponentially, favoring the SHORT-term project in NPV; meanwhile neither project’s IRR changes at all',
            'Higher WACC favors the long-term project and lowers both IRRs',
            'IRR rises together with WACC so long-term projects stay preferred',
            'Crossover rate moves equal to the new WACC',
          ],
          correctIndex: 0,
          explanation:
            'Discounting late Year-4/5 cash flows by (1 + r)^t crushes long-term NPV faster when r rises, favoring quick-payback projects—and IRR is purely intrinsic to CF_0..CF_N, unaffected by WACC!',
        },
        numericals: [
          {
            id: 'cb_c3_num',
            title: 'Problem 11-11 · Mutually Exclusive Scale Conflict (Projects S & L)',
            sourceRef: 'Brigham & Houston 15e · Problem 11-11 (p. 412)',
            difficulty: 'Core',
            marks: 6,
            patternTag: 'Scale Conflict',
            matchedExampleIndex: 2,
            prompt:
              'CAPITAL BUDGETING CRITERIA: MUTUALLY EXCLUSIVE PROJECTS: Project S costs $17,000, and its expected cash flows would be $5,000 per year for 5 years. Mutually exclusive Project L costs $30,000, and its expected cash flows would be $8,750 per year for 5 years. If both projects have a WACC of 12%, which project would you recommend? Explain.',
            parts: [
              { id: 'npv11_s', label: 'Project S NPV @ 12% ($)', unit: '$', expected: 1023.88, tolerance: 5.0, decimals: 2 },
              { id: 'npv11_l', label: 'Project L NPV @ 12% ($)', unit: '$', expected: 1541.79, tolerance: 5.0, decimals: 2 },
              { id: 'irr11_s', label: 'Project S IRR (%)', unit: '%', expected: 14.40, tolerance: 0.15, decimals: 2 },
              { id: 'irr11_l', label: 'Project L IRR (%)', unit: '%', expected: 14.05, tolerance: 0.15, decimals: 2 },
            ],
            hints: [
              'Both are 5-year ordinary annuities: PVIFA(12%, 5) = 3.604776.',
              'Notice WACC = 12% sits BELOW the 13.60% crossover rate—creating a classic NPV vs. IRR scale conflict!',
            ],
            manualFormula: 'NPV = −Cost + PMT × PVIFA(12%, 5)  |  Crossover = IRR(CF_L − CF_S)',
            solutionSteps: [
              {
                label: 'Step 1: NPVs at WACC = 12%',
                detail: 'PVIFA(12%, 5) = 3.604776. NPV_S = −17,000 + 5,000(3.604776) = $1,023.88. NPV_L = −30,000 + 8,750(3.604776) = $1,541.79.',
                formulaLatex: '\\text{NPV}_S = \\$1{,}023.88, \\qquad \\text{NPV}_L = \\$1{,}541.79',
                result: 'S: $1,023.88 · L: $1,541.79',
              },
              {
                label: 'Step 2: IRRs & Conflict Resolution',
                detail: 'Project S: bracket 14% (+$165.40) and 15% (−$239.22) → IRR_S = 14.40%. Project L: bracket 14% (+$39.46) and 15% (−$668.64) → IRR_L = 14.05%. Crossover rate = IRR([−13,000, +3,750 × 5]) = 13.60%. Because 12% < 13.60%, IRR favors S while NPV favors L — recommend Project L because it adds $517.91 more shareholder wealth!',
                result: 'Recommend Project L ($1,541.79 NPV)',
              },
            ],
          },
          {
            id: 'cb_c3_num_2',
            title: 'Problem 11-12 · Timing Conflict (IRR of the Better Project)',
            sourceRef: 'Brigham & Houston 15e · Problem 11-12 (p. 412, App. B Verified)',
            difficulty: 'Exam Level',
            marks: 6,
            patternTag: 'Timing Conflict & Better Project IRR',
            matchedExampleIndex: 0,
            prompt:
              'IRR AND NPV: A company is analyzing two mutually exclusive projects, S and L, with the following cash flows:\n\nThe company’s WACC is 8.5%. What is the IRR of the better project? (Hint: The better project may or may not be the one with the higher IRR.)',
            givenTable: {
              headers: ['Project', '0', '1', '2', '3', '4'],
              rows: [
                ['Project S', '−$1,000', '$870', '$250', '$25', '$25'],
                ['Project L', '−$1,000', '$0', '$250', '$400', '$845'],
              ],
            },
            parts: [
              { id: 'npv12_s', label: 'Project S NPV @ 8.5% ($)', unit: '$', expected: 51.82, tolerance: 0.5, decimals: 2 },
              { id: 'npv12_l', label: 'Project L NPV @ 8.5% ($)', unit: '$', expected: 135.26, tolerance: 0.5, decimals: 2 },
              { id: 'irr12_s', label: 'Project S IRR (%)', unit: '%', expected: 12.85, tolerance: 0.15, decimals: 2 },
              { id: 'irr12_l', label: 'IRR of better project (Project L) (%)', unit: '%', expected: 12.70, tolerance: 0.15, decimals: 2 },
            ],
            hints: [
              'Always compute NPV at WACC = 8.5% FIRST to confirm which project is truly “better”!',
              'WACC = 8.5% < crossover rate (12.61%), so Project L wins on NPV despite having the slightly lower IRR.',
            ],
            manualFormula: 'Max NPV identifies better project → bracket IRR between 12% and 13%',
            solutionSteps: [
              {
                label: 'Step 1: Compare NPVs at WACC = 8.5%',
                detail: 'NPV_S = −1,000 + 870/1.085 + 250/1.085² + 25/1.085³ + 25/1.085⁴ = −1,000 + 801.84 + 212.36 + 19.57 + 18.04 = $51.82. NPV_L = −1,000 + 0 + 250/1.085² + 400/1.085³ + 845/1.085⁴ = −1,000 + 212.36 + 313.16 + 609.73 = $135.26. Project L is the better project!',
                formulaLatex: '\\text{NPV}_L = \\$135.26 \\;>\\; \\text{NPV}_S = \\$51.82',
                result: 'Project L wins',
              },
              {
                label: 'Step 2: Compute Both IRRs & Highlight the Trap',
                detail: 'Project S: 12% (+$9.77) vs. 13% (−$1.64) → IRR_S = 12.85%. Project L: 12% (+$21.02) vs. 13% (−$8.74) → IRR_L = 12.70% (crossover = 12.61%). Answer: IRR of the better project (L) = 12.70%.',
                formulaLatex: '\\text{IRR}_L \\approx 12\\% + 1\\%\\left(\\frac{21.02}{21.02 + 8.74}\\right) = 12.71\\% \\;\\;(\\text{exact } 12.70\\%)',
                result: '12.70%',
              },
            ],
          },
          {
            id: 'cb_c3_num_3',
            title: 'Problem 11-7 · Equal-Timing Scale Conflict (Full 5-Metric Audit: M & N)',
            sourceRef: 'Brigham & Houston 15e · Problem 11-7 (pp. 411–412)',
            difficulty: 'Exam Level',
            marks: 12,
            patternTag: 'Equal-Timing Scale Conflict',
            matchedExampleIndex: 2,
            prompt:
              'CAPITAL BUDGETING CRITERIA: A firm with a 14% WACC is evaluating two projects for this year’s capital budget. After-tax cash flows, including depreciation, are as follows:\n\na. Calculate NPV, IRR, MIRR, payback, and discounted payback for each project.\nb. Assuming the projects are independent, which one(s) would you recommend?\nc. If the projects are mutually exclusive, which would you recommend?\nd. Notice that the projects have the same cash flow timing pattern. Why is there a conflict between NPV and IRR?',
            givenTable: {
              headers: ['Project', '0', '1', '2', '3', '4', '5'],
              rows: [
                ['Project M', '−$30,000', '$10,000', '$10,000', '$10,000', '$10,000', '$10,000'],
                ['Project N', '−$90,000', '$28,000', '$28,000', '$28,000', '$28,000', '$28,000'],
              ],
            },
            parts: [
              { id: 'p7_npvm', label: 'a1. M NPV @ 14% ($)', unit: '$', expected: 4330.81, tolerance: 5.0, decimals: 2 },
              { id: 'p7_irrm', label: 'a2. M IRR (%)', unit: '%', expected: 19.86, tolerance: 0.15, decimals: 2 },
              { id: 'p7_mirrm', label: 'a3. M MIRR @ 14% (%)', unit: '%', expected: 17.12, tolerance: 0.12, decimals: 2 },
              { id: 'p7_pbm', label: 'a4. M Payback (yrs)', unit: 'yrs', expected: 3.00, tolerance: 0.03, decimals: 2 },
              { id: 'p7_dpbm', label: 'a5. M Discounted Payback (yrs)', unit: 'yrs', expected: 4.17, tolerance: 0.05, decimals: 2 },
              { id: 'p7_npvn', label: 'a6. N NPV @ 14% ($)', unit: '$', expected: 6126.27, tolerance: 5.0, decimals: 2 },
              { id: 'p7_irrn', label: 'a7. N IRR (%)', unit: '%', expected: 16.80, tolerance: 0.15, decimals: 2 },
              { id: 'p7_mirrn', label: 'a8. N MIRR @ 14% (%)', unit: '%', expected: 15.51, tolerance: 0.12, decimals: 2 },
              { id: 'p7_pbn', label: 'a9. N Payback (yrs)', unit: 'yrs', expected: 3.21, tolerance: 0.03, decimals: 2 },
              { id: 'p7_dpbn', label: 'a10. N Discounted Payback (yrs)', unit: 'yrs', expected: 4.58, tolerance: 0.05, decimals: 2 },
            ],
            hints: [
              'PVIFA(14%, 5) = 3.433081; FVIFA(14%, 5) = 6.610104.',
              'Notice N costs 3× more than M ($90k vs. $30k) yet has the exact same flat annuity timing—classic pure SCALE conflict!',
            ],
            manualFormula: 'NPV = −CF_0 + PMT × PVIFA(14%,5)  |  TV = PMT × FVIFA(14%,5)  |  MIRR = (TV/CF_0)^(1/5) − 1',
            solutionSteps: [
              {
                label: 'a1–a5. Project M Metrics (WACC = 14%)',
                detail: 'NPV_M = −30,000 + 10,000(3.433081) = $4,330.81. IRR_M: bracket 19% (+$576.35) & 20% (−$93.88) → 19.86%. TV_M = 10,000(6.610104) = $66,101.04 → MIRR_M = (66,101.04/30,000)^(1/5) − 1 = 17.12%. PB_M = 30,000/10,000 = 3.00 yrs. Cum PV Yr 4 = −$862.88, Yr-5 PV = $5,193.69 → DPB_M = 4 + 862.88/5,193.69 = 4.17 yrs.',
                result: 'NPV $4,330.81 · IRR 19.86% · MIRR 17.12% · PB 3.00 · DPB 4.17',
              },
              {
                label: 'a6–a10. Project N Metrics (WACC = 14%)',
                detail: 'NPV_N = −90,000 + 28,000(3.433081) = $6,126.27. IRR_N: bracket 16% (+$1,680.22) & 17% (−$418.31) → 16.80%. TV_N = 28,000(6.610104) = $185,082.92 → MIRR_N = (185,082.92/90,000)^(1/5) − 1 = 15.51%. PB_N = 90,000/28,000 = 3.21 yrs. Cum PV Yr 4 = −$8,416.06, Yr-5 PV = $14,542.32 → DPB_N = 4 + 8,416.06/14,542.32 = 4.58 yrs.',
                result: 'NPV $6,126.27 · IRR 16.80% · MIRR 15.51% · PB 3.21 · DPB 4.58',
              },
              {
                label: 'b, c & d. Decisions & Cause of Conflict',
                detail: '(b) Independent: accept BOTH M and N (both NPV > 0). (c) Mutually exclusive: choose Project N ($6,126.27 > $4,330.81). (d) Even with identical cash-flow timing, Project N is 3× larger in scale ($90,000 vs. $30,000). Crossover rate = IRR([−60,000, +18,000 × 5]) = 15.24%. Because 14% < 15.24%, scale difference creates an NPV vs. IRR (and MIRR!) conflict—NPV wins!',
                result: 'Independent: Both · Mutually exclusive: N (scale conflict)',
              },
            ],
          },
          {
            id: 'cb_c3_num_4',
            title: 'Problem 11-15 · NPV Profiles: Timing Differences (Oil Drilling)',
            sourceRef: 'Brigham & Houston 15e · Problem 11-15 (p. 413)',
            difficulty: 'Challenge',
            marks: 8,
            patternTag: 'Timing Profile & Reinvestment Rate',
            matchedExampleIndex: 1,
            prompt:
              'NPV PROFILES: TIMING DIFFERENCES: An oil-drilling company must choose between two mutually exclusive extraction projects, and each costs $12 million. Under Plan A, all the oil would be extracted in 1 year, producing a cash flow at t = 1 of $14.4 million. Under Plan B, cash flows would be $2.1 million per year for 20 years. The firm’s WACC is 12%.\n\na. Construct NPV profiles for Plans A and B, identify each project’s IRR, and show the approximate crossover rate.\nb. Is it logical to assume that the firm would take on all available independent, average-risk projects with returns greater than 12%? If all available projects with returns greater than 12% have been undertaken, does this mean that cash flows from past investments have an opportunity cost of only 12% because all the company can do with these cash flows is to replace money that has a cost of 12%? Does this imply that the WACC is the correct reinvestment rate assumption for a project’s cash flows? Why or why not?',
            parts: [
              { id: 'p15_npva', label: 'Plan A NPV @ 12% ($M)', unit: '$M', expected: 0.86, tolerance: 0.05, decimals: 2 },
              { id: 'p15_npvb', label: 'Plan B NPV @ 12% ($M)', unit: '$M', expected: 3.69, tolerance: 0.05, decimals: 2 },
              { id: 'p15_irra', label: 'a1. Plan A IRR (%)', unit: '%', expected: 20.00, tolerance: 0.15, decimals: 2 },
              { id: 'p15_irrb', label: 'a2. Plan B IRR (%)', unit: '%', expected: 16.70, tolerance: 0.15, decimals: 2 },
              { id: 'p15_cross', label: 'a3. Approximate crossover rate (%)', unit: '%', expected: 16.07, tolerance: 0.2, decimals: 2 },
            ],
            hints: [
              'Plan A has just one inflow at t = 1: IRR_A = (14.4 / 12) − 1 = 20%.',
              'Plan B is a 20-year $2.1M annuity: PVIFA(12%, 20) = 7.469444; ΔCF(B − A) = [$0, −$12.3M, +$2.1M in Yrs 2–20].',
            ],
            manualFormula: 'NPV_A = −12 + 14.4/(1+r)  |  NPV_B = −12 + 2.1 × PVIFA(r, 20)  |  Crossover: NPV_A = NPV_B',
            solutionSteps: [
              {
                label: 'a. NPVs at 12%, IRRs & Crossover Rate',
                detail: 'Plan A: NPV(12%) = −12 + 14.4/1.12 = $0.86M; IRR_A = 14.4/12 − 1 = 20.00% (y-intercept at 0% = $2.4M). Plan B: PVIFA(12%, 20) = 7.469444 → NPV(12%) = −12 + 2.1(7.469444) = $3.69M (y-intercept = $30.0M!); target PVIFA = 12/2.1 = 5.7143; bracket 16% (5.9288) & 17% (5.6278) → IRR_B = 16.70%. Solving IRR(ΔCF = B − A = [0, −12.3, +2.1×19]) gives crossover = 16.07%.',
                formulaLatex: '\\text{IRR}_A = 20.00\\%, \\quad \\text{IRR}_B = 16.70\\%, \\quad r_{\\text{cross}} = 16.07\\%',
                result: 'A: 20.00% · B: 16.70% · Cross: 16.07%',
              },
              {
                label: 'b. Reinvestment Rate Logic (Why WACC Is Correct)',
                detail: 'Yes to all three: with access to capital markets at 12%, a value-maximizing firm accepts every independent project returning > 12%. Once those are taken, cash thrown off by past projects saves the firm from raising 12% external capital—so its true opportunity cost (reinvestment rate) is 12% (WACC), NOT Plan A’s 20% IRR! Thus Plan B ($3.69M > $0.86M) should be chosen at WACC = 12%.',
                result: 'WACC (12%) is correct → Choose Plan B',
              },
            ],
          },
          {
            id: 'cb_c3_num_5',
            title: 'Problem 11-16 · NPV Profiles: Scale Differences (Expansion Plans)',
            sourceRef: 'Brigham & Houston 15e · Problem 11-16 (p. 413, App. B Verified)',
            difficulty: 'Challenge',
            marks: 9,
            patternTag: 'Scale Conflict & Crossover Rate',
            matchedExampleIndex: 2,
            prompt:
              'NPV PROFILES: SCALE DIFFERENCES: A company is considering two mutually exclusive expansion plans. Plan A requires a $40 million expenditure on a large-scale integrated plant that would provide expected cash flows of $6.4 million per year for 20 years. Plan B requires a $12 million expenditure to build a somewhat less efficient, more labor-intensive plant with expected cash flows of $2.72 million per year for 20 years. The firm’s WACC is 10%.\n\na. Calculate each project’s NPV and IRR.\nb. Graph the NPV profiles for Plan A and Plan B and approximate the crossover rate.\nc. Calculate the crossover rate where the two projects’ NPVs are equal.\nd. Why is NPV better than IRR for making capital budgeting decisions that add to shareholder value?',
            parts: [
              { id: 'p16_npva', label: 'a1. Plan A NPV @ 10% ($M)', unit: '$M', expected: 14.49, tolerance: 0.15, decimals: 2 },
              { id: 'p16_npvb', label: 'a2. Plan B NPV @ 10% ($M)', unit: '$M', expected: 11.16, tolerance: 0.15, decimals: 2 },
              { id: 'p16_irra', label: 'a3. Plan A IRR (%)', unit: '%', expected: 15.03, tolerance: 0.15, decimals: 2 },
              { id: 'p16_irrb', label: 'a4. Plan B IRR (%)', unit: '%', expected: 22.26, tolerance: 0.15, decimals: 2 },
              { id: 'p16_cross', label: 'c. Exact crossover rate (%)', unit: '%', expected: 11.71, tolerance: 0.15, decimals: 2 },
            ],
            hints: [
              'PVIFA(10%, 20) = 8.513564.',
              'Crossover shortcut for matching 20-year annuities: ΔCF = [−(40 − 12) = −$28M, +(6.4 − 2.72) = +$3.68M/yr × 20] → PVIFA(r, 20) = 28 / 3.68 = 7.6087!',
            ],
            manualFormula: 'PVIFA(r_cross, 20) = (40 − 12) / (6.4 − 2.72) = 7.6087  →  interpolate 11%–12%',
            solutionSteps: [
              {
                label: 'a. Plan A & Plan B NPVs and IRRs at 10%',
                detail: 'PVIFA(10%, 20) = 8.513564. Plan A: NPV = −40 + 6.4(8.513564) = $14.49M ($14,486,808); target PVIFA = 40/6.4 = 6.2500 (15% = 6.2593, 16% = 5.9288) → IRR_A = 15.03%. Plan B: NPV = −12 + 2.72(8.513564) = $11.16M ($11,156,893); target PVIFA = 12/2.72 = 4.4118 (22% = 4.4603, 23% = 4.2786) → IRR_B = 22.26%.',
                formulaLatex: 'A: \\$14.49\\text{M}\\;(15.03\\%) \\quad|\\quad B: \\$11.16\\text{M}\\;(22.26\\%)',
                result: 'A: $14.49M, 15.03% · B: $11.16M, 22.26%',
              },
              {
                label: 'b & c. Crossover Rate = 11.71%',
                detail: 'ΔCF(A − B) = [−$28M, +$3.68M/yr for 20 yrs]. Target PVIFA = 28 / 3.68 = 7.6087. Bracket 11% (PVIFA = 7.9633) and 12% (PVIFA = 7.4694): 11% + (7.9633 − 7.6087)/(7.9633 − 7.4694) × 1% = 11.72% (exact = 11.71%). Profiles intersect at 11.71% (y-intercepts: A = $88.0M, B = $42.4M).',
                formulaLatex: 'r_{\\text{cross}} = 11.71\\% \\;\\;(> \\text{WACC } 10\\% \\implies \\text{Choose Plan A!})',
                result: '11.71%',
              },
              {
                label: 'd. Why NPV Beats IRR',
                detail: 'NPV directly measures dollar wealth added to shareholders ($14.49M vs. $11.16M = +$3.33M extra value!) and assumes realistic reinvestment at WACC (10%). IRR ignores scale and assumes unrealistic reinvestment at the higher IRR (22.26% vs. 15.03%).',
                result: 'Choose Plan A ($14.49M NPV)',
              },
            ],
          },
        ],
      },
    },
    {
      id: 'cb-c5',
      number: '05',
      title: 'Regular & Discounted Payback Period (Sec. 11-8, Eq. 11.3)',
      subtitle: 'Measuring liquidity recovery time and recognizing all three payback limitations.',
      intuition: [
        'Regular Payback simply asks how many years until cumulative undiscounted cash inflows equal the Year-0 investment: Year Prior + (Unrecovered Balance / Next Year’s Cash Flow). Quick and easy—and great as a rough liquidity or risk screen for capital-constrained small firms (Q 11-7).',
        'Why can’t Regular Payback serve as your primary wealth rule? As 15e Q 11-2 stresses, it has 3 major flaws: (1) ignores Time Value of Money, (2) ignores ALL cash flows after the payback year, and (3) relies on an arbitrary cutoff year. Discounted Payback fixes Flaw #1 by discounting each cash flow at WACC first, yet STILL suffers from Flaws #2 and #3!',
      ],
      formulaLatex: '\\text{Payback} = \\text{Years Before Full Recovery} + \\frac{\\text{Unrecovered Cost at Start of Year}}{\\text{Cash Flow During Recovery Year}}',
      formulaNote: 'Brigham & Houston 15e Section 11-7 (Discounted Payback discounts each CF by (1 + WACC)^t first)',
      symbolLegend: [
        {
          symbol: 'PB',
          fullForm: 'Regular Payback Period (Years)',
          meaning: 'Years needed to recover initial cost from undiscounted nominal cash flows (measures liquidity, ignores TVM and post-payback cash flows).',
          formula: 'PB = Full Yrs + (Unrecovered / CF_recovery)',
        },
        {
          symbol: 'DPB',
          fullForm: 'Discounted Payback Period (Years)',
          meaning: 'Years needed to recover initial cost using discounted present-value cash flows PV(CF_t) = CF_t / (1 + WACC)^t.',
        },
        {
          symbol: 'PV(CF_t)',
          fullForm: 'Discounted Cash Flow in Year t',
          meaning: 'Year-t cash inflow brought back to t = 0 at WACC before tracking cumulative recovery.',
        },
      ],
      deepExplanation: [
        'Payback serves as a useful secondary gauge of capital turnover speed and liquidity exposure when small businesses face tight credit rationing (15e Q 11-7).',
        'Even after discounting inflows at WACC for Discounted Payback, ignoring all profits earned AFTER the payback date biases managers against transformative long-horizon projects whose largest inflows arrive late.',
      ],
      walkthroughs: [
        {
          title: 'Fig. 11.7 · Regular Payback Period (Projects S & L)',
          patternTag: 'Regular Payback (Undiscounted)',
          sourceRef: 'Brigham & Houston 15e · Ch 11 Sec. 11-8 Fig. 11.7 (p. 406)',
          scenario:
            'Using Table 11.1 undiscounted cash flows, track cumulative recovery year by year to compute the regular payback period (Eq. 11.3) for Projects S and L.',
          givenTable: {
            headers: ['Project / Row', '0', '1', '2', '3', '4'],
            rows: [
              ['Project S CF', '−$1,000', '$500', '$400', '$300', '$100'],
              ['Project S Cum. CF', '−$1,000', '−$500', '−$100', '+$200', '+$300'],
              ['Project L CF', '−$1,000', '$100', '$300', '$400', '$675'],
              ['Project L Cum. CF', '−$1,000', '−$900', '−$600', '−$200', '+$475'],
            ],
          },
          steps: [
            {
              label: 'Step 1: Project S Regular Payback',
              detail: 'After Year 2, cumulative CF = −$100 (still $100 short). Year 3 supplies $300, so full recovery happens 100/300 = 0.33 years into Year 3.',
              formulaLatex: '\\text{Payback}_S = 2 + \\frac{100}{300} = 2.33\\text{ years}',
              result: '2.33 yrs',
            },
            {
              label: 'Step 2: Project L Regular Payback',
              detail: 'After Year 3, cumulative CF = −$200 ($200 short). Year 4 supplies $675, so full recovery happens 200/675 = 0.30 years into Year 4. (Under a 3-yr cutoff, S is accepted and L rejected — illustrating payback’s bias against late-inflow projects!)',
              formulaLatex: '\\text{Payback}_L = 3 + \\frac{200}{675} = 3.30\\text{ years}',
              result: '3.30 yrs',
            },
          ],
          finalAnswer: 'Payback_S = 2.33 years · Payback_L = 3.30 years (Ignores TVM and post-payback cash flows)',
          manualFormula: 'Payback = Years prior to full recovery + (Unrecovered cost at start of year / CF in recovery year)',
        },
        {
          title: 'Fig. 11.8 · Discounted Payback Period at 10% WACC (Projects S & L)',
          patternTag: 'Discounted Payback (at WACC)',
          sourceRef: 'Brigham & Houston 15e · Ch 11 Sec. 11-8 Fig. 11.8 (p. 407)',
          scenario:
            'Discount each cash inflow in Table 11.1 at WACC = 10% first, then compute the discounted payback period for Projects S and L (exact unrounded PVs shown alongside Fig. 11.8 rounded integers).',
          givenTable: {
            headers: ['Project / Row', '0', '1', '2', '3', '4'],
            rows: [
              ['S Discounted CF', '−$1,000', '$454.55', '$330.58', '$225.39', '$68.30'],
              ['S Cum. Disc. CF', '−$1,000', '−$545.45', '−$214.88', '+$10.52', '+$78.82'],
              ['L Discounted CF', '−$1,000', '$90.91', '$247.93', '$300.53', '$461.03'],
              ['L Cum. Disc. CF', '−$1,000', '−$909.09', '−$661.16', '−$360.63', '+$100.40'],
            ],
          },
          steps: [
            {
              label: 'Step 1: Project S Discounted Payback at 10%',
              detail: 'After Year 2, unrecovered PV = $214.88 (Fig. 11.8 rounds to 215). Year 3 PV = $225.39 (rounded 225).',
              formulaLatex: '\\text{DPB}_S = 2 + \\frac{214.88}{225.39} = 2.95\\text{ years}',
              result: '2.95 yrs',
            },
            {
              label: 'Step 2: Project L Discounted Payback at 10%',
              detail: 'After Year 3, unrecovered PV = $360.63 (Fig. 11.8 rounds to 361). Year 4 PV = $461.03 (rounded 461). Note the final cumulative discounted CF equals NPV ($78.82 and $100.40)!',
              formulaLatex: '\\text{DPB}_L = 3 + \\frac{360.63}{461.03} = 3.78\\text{ years}',
              result: '3.78 yrs',
            },
          ],
          finalAnswer: 'Discounted Payback_S = 2.95 yrs · Discounted Payback_L = 3.78 yrs (Fixes TVM; still ignores post-payback CFs)',
          manualFormula: 'DPB = Full yrs + (Unrecovered PV at start of year / Discounted PV in recovery year)',
        },
        {
          title: 'Sec. 11-8 Self-Test · Project P (Payback Cutoff Trap vs. NPV & IRR)',
          patternTag: 'Payback Cutoff Trap vs. NPV & IRR',
          sourceRef: 'Brigham & Houston 15e · Ch 11 Sec. 11-8 Self-Test (p. 407)',
          scenario:
            'Project P has a cost of $1,000 and cash flows of $300 per year for 3 years plus another $1,000 in Year 4. The project’s cost of capital is 15%. What are Project P’s regular and discounted paybacks? If the company requires a payback of 3 years or less, would the project be accepted? Would this be a good accept/reject decision considering the NPV and/or the IRR?',
          steps: [
            {
              label: 'Step 1: Regular & Discounted Payback (15% WACC)',
              detail: 'Regular: Yr 1–3 sum to $900, leaving $100 out of Year 4’s $1,000 → PB = 3 + 100/1,000 = 3.10 yrs. Discounted at 15%: PVs = [$260.87, $226.84, $197.25, $571.75]; Cum. PV after Yr 3 = −$315.03 → DPB = 3 + 315.03/571.75 = 3.55 yrs.',
              formulaLatex: '\\text{PB}_P = 3 + \\frac{100}{1{,}000} = 3.10\\text{ yrs}, \\qquad \\text{DPB}_P = 3 + \\frac{315.03}{571.75} = 3.55\\text{ yrs}',
              result: 'PB 3.10 yrs · DPB 3.55 yrs',
            },
            {
              label: 'Step 2: Check NPV & IRR (Exposing the 3-Year Cutoff Flaw)',
              detail: 'Under a 3-year cutoff, Project P would be rejected! Yet total PV of inflows = $1,256.72 → NPV = $256.72 (> 0) and IRR = 24.78% (> 15%). Rejecting P throws away $256.72 of shareholder wealth solely because it ignores Year 4’s $1,000!',
              formulaLatex: '\\text{NPV}_P = \\$256.72, \\qquad \\text{IRR}_P = 24.78\\% \\implies \\text{Rejecting on 3-yr PB is BAD!}',
              result: 'Reject on 3-yr PB = Bad Decision',
            },
          ],
          finalAnswer: 'PB = 3.10 yrs · DPB = 3.55 yrs · NPV = $256.72 · IRR = 24.78% (Do NOT reject for exceeding 3-yr cutoff!)',
          manualFormula: 'Always cross-check Payback rejections against NPV > 0 and IRR > WACC',
        },
      ],
      commonMistake: {
        trap: 'Claiming Discounted Payback fixes ALL flaws of regular payback, or dividing unrecovered discounted balance by undiscounted CF',
        whyWrong: 'Discounted Payback still ignores huge Year-9/Year-10 payoffs after payback and still lacks an economic cutoff rule! Also remember to divide unrecovered PV by that year’s DISCOUNTED PV.',
        howToAvoid: 'Write a 4-column table on the exam: Year | CF_t | PV(CF_t) | Cumulative PV.',
      },
      practice: {
        mcq: {
          id: 'cb_c5_mcq',
          question:
            'Regular Payback has three well-known conceptual flaws (15e Q 11-2). Which statement accurately describes what the Discounted Payback method accomplishes?',
          options: [
            'It fixes the Time Value of Money flaw, yet STILL ignores post-payback cash flows and STILL uses an arbitrary cutoff',
            'It fixes all three flaws and always agrees with NPV rankings',
            'It accounts for post-payback cash flows but ignores discounting',
            'It eliminates the need for WACC',
          ],
          correctIndex: 0,
          explanation:
            'Discounted payback ensures a project that recovers its cost in discounted terms has positive NPV (assuming no negative late flows), yet STILL ignores rich tail cash flows after payback.',
        },
        numericals: [
          {
            id: 'cb_c5_num',
            title: 'Problem 11-4 · Regular Payback Period (Annuity)',
            sourceRef: 'Brigham & Houston 15e · Problem 11-4 (p. 411, App. B Verified)',
            difficulty: 'Core',
            marks: 3,
            patternTag: 'Regular Payback',
            matchedExampleIndex: 0,
            prompt:
              'PAYBACK PERIOD: Refer to problem 11-1. What is the project’s payback?\n\n[Problem 11-1 data: Project L costs $65,000, its expected cash inflows are $12,000 per year for 9 years, and its WACC is 9%.]',
            parts: [
              { id: 'pb114', label: 'Project L regular payback (yrs)', unit: 'yrs', expected: 5.42, tolerance: 0.03, decimals: 2 },
            ],
            hints: [
              'For a constant annuity, regular payback simplifies directly to Initial Cost / Annual Cash Flow.',
            ],
            manualFormula: 'PB = $65,000 / $12,000 = 5 + ($5,000 / $12,000)',
            solutionSteps: [
              {
                label: 'Regular Payback Calculation',
                detail: 'After 5 years, 5 × $12,000 = $60,000 is recovered, leaving $5,000 to be recovered during Year 6’s $12,000 inflow.',
                formulaLatex: '\\text{Payback}_L = 5 + \\frac{65{,}000 - 60{,}000}{12{,}000} = 5.42\\text{ years}',
                result: '5.42 yrs',
              },
            ],
          },
          {
            id: 'cb_c5_num_2',
            title: 'Problem 11-5 · Discounted Payback Period (Annuity)',
            sourceRef: 'Brigham & Houston 15e · Problem 11-5 (p. 411)',
            difficulty: 'Core',
            marks: 4,
            patternTag: 'Discounted Payback',
            matchedExampleIndex: 1,
            prompt:
              'DISCOUNTED PAYBACK: Refer to problem 11-1. What is the project’s discounted payback?\n\n[Problem 11-1 data: Project L costs $65,000, its expected cash inflows are $12,000 per year for 9 years, and its WACC is 9%.]',
            parts: [
              { id: 'dpb115', label: 'Project L discounted payback @ 9% (yrs)', unit: 'yrs', expected: 7.76, tolerance: 0.04, decimals: 2 },
            ],
            hints: [
              'Compute cumulative PV of Years 1–7 using PVIFA(9%, 7) = 5.032953.',
              'Divide the remaining unrecovered PV by Year 8’s DISCOUNTED cash flow ($12,000 / 1.09⁸ = $6,022.40).',
            ],
            manualFormula: 'DPB = 7 + [65,000 − 12,000 × PVIFA(9%, 7)] / [12,000 / 1.09^8]',
            solutionSteps: [
              {
                label: 'Step 1: Cumulative PV Through Year 7',
                detail: 'PVIFA(9%, 7) = [1 − 1.09^−7] / 0.09 = 5.032953. Cumulative PV(1–7) = 12,000 × 5.032953 = $60,395.44. Remaining unrecovered PV entering Year 8 = $65,000 − $60,395.44 = $4,604.56.',
                formulaLatex: '\\text{Unrecovered}_{t=7} = 65{,}000 - 60{,}395.44 = \\$4{,}604.56',
                result: '$4,604.56 left',
              },
              {
                label: 'Step 2: Recover Fraction Using Year 8 Discounted Inflow',
                detail: 'PV_8 = $12,000 / 1.09⁸ = $6,022.40. Fraction = 4,604.56 / 6,022.40 = 0.7646 → DPB = 7.76 years.',
                formulaLatex: '\\text{DPB}_L = 7 + \\frac{4{,}604.56}{6{,}022.40} = 7.76\\text{ years}',
                result: '7.76 yrs',
              },
            ],
          },
          {
            id: 'cb_c5_num_3',
            title: 'Problem 11-24(h) · Allied Components — Regular & Discounted Payback',
            sourceRef: 'Brigham & Houston 15e · Integrated Case 11-24(h) (pp. 415–416)',
            difficulty: 'Exam Level',
            marks: 7,
            patternTag: 'Payback vs. Cutoff Analysis',
            matchedExampleIndex: 2,
            prompt:
              '[Allied Components Company context: Estimated after-tax cash flows (in thousands of dollars) for two proposed 3-year projects; Allied’s WACC is 10%.]\n\nh. 1. What is the payback period? Find the paybacks for Projects L and S.\n2. What is the rationale for the payback method? According to the payback criterion, which project(s) should be accepted if the firm’s maximum acceptable payback is 2 years, if Projects L and S are independent? If Projects L and S are mutually exclusive?\n3. What is the difference between the regular and discounted payback methods?\n4. What are the two main disadvantages of discounted payback? Is the payback method useful in capital budgeting decisions? Explain.',
            givenTable: {
              headers: ['Project ($k)', '0', '1', '2', '3'],
              rows: [
                ['Project L', '−$100', '$10', '$60', '$80'],
                ['Project S', '−$100', '$70', '$50', '$20'],
              ],
            },
            parts: [
              { id: 'p24h_pbl', label: 'h1. Project L regular payback (yrs)', unit: 'yrs', expected: 2.38, tolerance: 0.03, decimals: 2 },
              { id: 'p24h_pbs', label: 'h2. Project S regular payback (yrs)', unit: 'yrs', expected: 1.60, tolerance: 0.03, decimals: 2 },
              { id: 'p24h_dpbl', label: 'h3. Project L discounted payback @ 10% (yrs)', unit: 'yrs', expected: 2.69, tolerance: 0.04, decimals: 2 },
              { id: 'p24h_dpbs', label: 'h4. Project S discounted payback @ 10% (yrs)', unit: 'yrs', expected: 1.88, tolerance: 0.04, decimals: 2 },
            ],
            hints: [
              'Discounted PVs at 10% ($k): L = [−100, 9.09, 49.59, 60.11]; S = [−100, 63.64, 41.32, 15.03].',
              'Note 2.375 rounds to 2.38 yrs, and 2.6875 rounds to 2.69 yrs!',
            ],
            manualFormula: 'PB = Full Yrs + (Unrecovered / CF_rec)  |  DPB = Full Yrs + (Unrecovered PV / PV_rec)',
            solutionSteps: [
              {
                label: 'h1 & h3. Regular Payback & Discounted Payback (10% WACC)',
                detail: 'Regular PB: L cum = [−100, −90, −30, +50] → 2 + 30/80 = 2.38 yrs; S cum = [−100, −30, +20, +40] → 1 + 30/50 = 1.60 yrs. Discounted PB: L PVs = [9.09, 49.59, 60.11], cum PV Yr 2 = −$41.32k → 2 + 41.32/60.11 = 2.69 yrs; S PVs = [63.64, 41.32, 15.03], cum PV Yr 1 = −$36.36k → 1 + 36.36/41.32 = 1.88 yrs.',
                formulaLatex: 'PB_L = 2.38,\\; PB_S = 1.60 \\quad|\\quad DPB_L = 2.69,\\; DPB_S = 1.88\\text{ yrs}',
                result: 'PB: 2.38, 1.60 · DPB: 2.69, 1.88',
              },
              {
                label: 'h2, h3 & h4. Conceptual Answers',
                detail: '(2) Payback gauges liquidity and risk exposure; under a 2-year cutoff, ONLY Project S (1.60 yrs) is accepted whether independent or mutually exclusive (rejecting L even though NPV_L = $18.78k > 0!). (3) Regular payback sums undiscounted cash flows; discounted payback discounts inflows at WACC first. (4) Discounted payback still ignores post-payback cash flows and uses an arbitrary cutoff, yet remains useful as a secondary liquidity/risk indicator.',
                result: '2-yr cutoff accepts only S; still ignores tail CFs',
              },
            ],
          },
          {
            id: 'cb_c5_num_4',
            title: 'ST-2(a) Excerpt · Payback & Discounted Payback (Projects X & Y)',
            sourceRef: 'Brigham & Houston 15e · Ch 11 ST-2(a) (p. 410, App. A Verified)',
            difficulty: 'Exam Level',
            marks: 8,
            patternTag: 'Side-by-Side PB & DPB Table',
            matchedExampleIndex: 1,
            prompt:
              '[Payback & Discounted Payback excerpt of ST-2(a)] CAPITAL BUDGETING CRITERIA: You must analyze two projects, X and Y. Each project costs $10,000, and the firm’s WACC is 12%. The expected cash flows are as follows:\n\na. Calculate each project’s NPV, IRR, MIRR, payback, and discounted payback. (Enter regular payback and discounted payback for X and Y here; full 5-metric ST-2 appears in Topic 06.)',
            givenTable: {
              headers: ['Project', '0', '1', '2', '3', '4'],
              rows: [
                ['Project X', '−$10,000', '$6,500', '$3,000', '$3,000', '$1,000'],
                ['Project Y', '−$10,000', '$3,500', '$3,500', '$3,500', '$3,500'],
              ],
            },
            parts: [
              { id: 'st2pb_pbx', label: 'Project X regular payback (yrs)', unit: 'yrs', expected: 2.17, tolerance: 0.03, decimals: 2 },
              { id: 'st2pb_pby', label: 'Project Y regular payback (yrs)', unit: 'yrs', expected: 2.86, tolerance: 0.03, decimals: 2 },
              { id: 'st2pb_dpbx', label: 'Project X discounted payback @ 12% (yrs)', unit: 'yrs', expected: 2.85, tolerance: 0.04, decimals: 2 },
              { id: 'st2pb_dpby', label: 'Project Y discounted payback @ 12% (yrs)', unit: 'yrs', expected: 3.72, tolerance: 0.04, decimals: 2 },
            ],
            hints: [
              'X discounted PVs @ 12%: [$5,803.57, $2,391.58, $2,135.34, $635.52].',
              'Y discounted PVs @ 12%: [$3,125.00, $2,790.18, $2,491.23, $2,224.31].',
            ],
            manualFormula: 'Track Cumulative CF and Cumulative PV(CF) at WACC = 12% year by year',
            solutionSteps: [
              {
                label: 'Project X — Regular & Discounted Payback (12%)',
                detail: 'Raw cum: [−10,000, −3,500, −500, +2,500, +3,500] → PB_X = 2 + 500/3,000 = 2.17 yrs. Disc. cum: [−10,000, −4,196.43, −1,804.85, +330.49, +966.01] → DPB_X = 2 + 1,804.85/2,135.34 = 2.85 yrs.',
                formulaLatex: 'PB_X = 2 + \\frac{500}{3{,}000} = 2.17, \\qquad DPB_X = 2 + \\frac{1{,}804.85}{2{,}135.34} = 2.85\\text{ yrs}',
                result: 'PB 2.17 · DPB 2.85 yrs',
              },
              {
                label: 'Project Y — Regular & Discounted Payback (12%)',
                detail: 'Raw cum: [−10,000, −6,500, −3,000, +500, +4,000] → PB_Y = 2 + 3,000/3,500 = 2.86 yrs. Disc. cum: [−10,000, −6,875.00, −4,084.82, −1,593.59, +630.72] → DPB_Y = 3 + 1,593.59/2,224.31 = 3.72 yrs.',
                formulaLatex: 'PB_Y = 2 + \\frac{3{,}000}{3{,}500} = 2.86, \\qquad DPB_Y = 3 + \\frac{1{,}593.59}{2{,}224.31} = 3.72\\text{ yrs}',
                result: 'PB 2.86 · DPB 3.72 yrs',
              },
            ],
          },
          {
            id: 'cb_c5_num_5',
            title: 'Problem 11-23(a) & (h) Excerpt · Payback vs. NPV Conflict (Projects A & B)',
            sourceRef: 'Brigham & Houston 15e · Problem 11-23(a) & (h) (pp. 414–415)',
            difficulty: 'Challenge',
            marks: 8,
            patternTag: 'Payback Ranking vs. NPV',
            matchedExampleIndex: 2,
            prompt:
              '[Payback & Discounted Payback excerpt of Problem 11-23] CAPITAL BUDGETING CRITERIA: Your division is considering two projects. Its WACC is 10%, and the projects’ after-tax cash flows (in millions of dollars) would be as follows:\n\na. Calculate the projects’ NPVs, IRRs, MIRRs, regular paybacks, and discounted paybacks. (Enter regular and discounted paybacks here; full 5-metric 11-23 appears in Topic 06.)\nh. Now look at the regular and discounted paybacks. Which project looks better when judged by the paybacks?\ni. If the payback was the only method a firm used to accept or reject projects, what payback should it choose as the cutoff point, that is, reject projects if their paybacks are not below the chosen cutoff? Is your selected cutoff based on some economic criteria, or is it more or less arbitrary? Are the cutoff criteria equally arbitrary when firms use the NPV and/or the IRR as the criteria? Explain.',
            givenTable: {
              headers: ['Project ($M)', '0', '1', '2', '3', '4'],
              rows: [
                ['Project A', '−$30', '$5', '$10', '$15', '$20'],
                ['Project B', '−$30', '$20', '$10', '$8', '$6'],
              ],
            },
            parts: [
              { id: 'p23h_pba', label: 'Project A regular payback (yrs)', unit: 'yrs', expected: 3.00, tolerance: 0.03, decimals: 2 },
              { id: 'p23h_pbb', label: 'Project B regular payback (yrs)', unit: 'yrs', expected: 2.00, tolerance: 0.03, decimals: 2 },
              { id: 'p23h_dpba', label: 'Project A discounted payback @ 10% (yrs)', unit: 'yrs', expected: 3.43, tolerance: 0.04, decimals: 2 },
              { id: 'p23h_dpbb', label: 'Project B discounted payback @ 10% (yrs)', unit: 'yrs', expected: 2.59, tolerance: 0.04, decimals: 2 },
            ],
            hints: [
              'Notice exact integer regular paybacks! A recovers exactly $30M by end of Year 3; B recovers exactly $30M by end of Year 2.',
              'Discounted PVs @ 10% ($M): A = [4.55, 8.26, 11.27, 13.66]; B = [18.18, 8.26, 6.01, 4.10].',
            ],
            manualFormula: 'PB_A = 3.00, PB_B = 2.00  |  DPB = Full Yrs + (Unrecovered PV / PV_rec)',
            solutionSteps: [
              {
                label: 'a. Regular & Discounted Paybacks (10% WACC)',
                detail: 'Project A: raw cum = [−30, −25, −15, 0, +20] → PB_A = 3.00 yrs; disc. cum = [−30, −25.45, −17.19, −5.92, +7.74] → DPB_A = 3 + 5.92/13.66 = 3.43 yrs. Project B: raw cum = [−30, −10, 0, +8, +14] → PB_B = 2.00 yrs; disc. cum = [−30, −11.82, −3.55, +2.46, +6.55] → DPB_B = 2 + 3.55/6.01 = 2.59 yrs.',
                formulaLatex: 'PB_A = 3.00,\\; DPB_A = 3.43 \\quad|\\quad PB_B = 2.00,\\; DPB_B = 2.59\\text{ yrs}',
                result: 'A: 3.00, 3.43 · B: 2.00, 2.59',
              },
              {
                label: 'h & i. Payback Conflict & Cutoff Arbitrariness',
                detail: '(h) Project B looks better under BOTH payback methods (shorter recovery), yet Project A creates MORE wealth at 10% WACC (NPV_A = $7.74M > NPV_B = $6.55M)! (i) Any payback cutoff (e.g., 2 or 3 years) is arbitrary with no link to shareholder wealth maximization—unlike NPV > $0 and IRR > WACC, which are anchored to the firm’s cost of capital.',
                result: 'Paybacks favor B, yet NPV favors A ($7.74M > $6.55M)',
              },
            ],
          },
        ],
      },
    },
    {
      id: 'cb-c6',
      number: '06',
      title: 'Conclusions, Criteria in Practice & Case-Study Workflow (Sec. 11-9 & 11-10)',
      subtitle: 'Synthesizing all five Ch 11 criteria on a single case-study exam question — NPV, IRR, MIRR, PB & DPB.',
      intuition: [
        'In 15e Section 11-9 & 11-10, Brigham & Houston explain that large firms such as Boeing and Airbus do NOT throw away IRR, MIRR, or payback — they compute ALL FIVE criteria because each tells a slightly different part of the story. Yet NPV remains the single best criterion because it directly measures dollars added to shareholder wealth.',
        'Sir’s exam reminder directly flags Capital Budgeting as a case-study question: first verify whether projects are independent or mutually exclusive and normal vs. non-normal; then compute NPV, IRR, MIRR, Payback, and Discounted Payback systematically; check the crossover rate for ranking conflicts; and conclude decisively using NPV!',
      ],
      formulaLatex: '\\text{Accept Independent: } \\text{NPV} > 0 \\;(\\Leftrightarrow \\text{IRR} > \\text{WACC}) \\qquad \\text{Mutually Exclusive: Max } \\text{NPV} > 0',
      formulaNote: 'Brigham & Houston 15e Sec. 11-9 & 11-10 (Table 11.2 Managerial Decision Criteria)',
      symbolLegend: [
        {
          symbol: 'NPV',
          fullForm: 'Primary Wealth Criterion',
          meaning: 'Best single decision metric — gives greatest weight in accept/reject and mutually exclusive rankings.',
        },
        {
          symbol: 'IRR & MIRR',
          fullForm: 'Percentage Return & Safety Margin Metrics',
          meaning: 'Measures how far WACC can rise before a project loses value; MIRR avoids unrealistic reinvestment at IRR and multiple IRRs.',
        },
        {
          symbol: 'PB & DPB',
          fullForm: 'Liquidity & Risk Screen Metrics',
          meaning: 'Show how quickly capital is recovered; useful secondary risk indicators, especially for small or cash-constrained firms.',
        },
      ],
      deepExplanation: [
        'Table 11.2 (15e Sec. 11-10) traces how corporate practice shifted dramatically over time: Payback dominated decades ago, while discounted cash flow methods (NPV and IRR) rose to the top of managerial practice — with NPV given primary weight whenever methods conflict.',
        'On any case-study exam question (like Allied Components 11-24 or Problem 11-23), ALWAYS show: (1) cash flow classification (independent vs. mutually exclusive, normal vs. non-normal), (2) all 5 computed numbers with units, (3) crossover rate if rankings conflict, and (4) a clear one-sentence recommendation anchored to shareholder wealth (NPV).',
      ],
      walkthroughs: [
        {
          title: 'Table 11.1 · Complete 5-Metric Summary for Projects S & L (10% WACC)',
          patternTag: 'Full 5-Metric Case Audit',
          sourceRef: 'Brigham & Houston 15e · Ch 11 Table 11.1, Figs. 11.1–11.8 (pp. 390–407)',
          scenario:
            'Synthesize all five Chapter 11 decision metrics side by side for Projects S and L at WACC = 10% (crossover rate = 11.975%), then apply the managerial conclusion from Sec. 11-9.',
          givenTable: {
            headers: ['Metric (WACC = 10%)', 'Project S', 'Project L', 'Higher Rank'],
            rows: [
              ['NPV (Eq. 11.1)', '$78.82', '$100.40', 'Project L ★'],
              ['IRR (Eq. 11.2)', '14.489%', '13.549%', 'Project S'],
              ['MIRR (Eq. 11.2a)', '12.11%', '12.66%', 'Project L ★'],
              ['Regular Payback (Eq. 11.3)', '2.33 yrs', '3.30 yrs', 'Project S'],
              ['Discounted Payback (10%)', '2.95 yrs', '3.78 yrs', 'Project S'],
            ],
          },
          steps: [
            {
              label: 'Step 1: Diagnose Cash Flows & Ranking Conflict',
              detail: 'Both S and L have normal cash flows (1 sign change: −, +, +, +, +) and identical $1,000 costs. Because WACC = 10% < 11.975% crossover rate, timing differences cause IRR (14.49% vs. 13.55%) to conflict with NPV ($100.40 vs. $78.82) and MIRR (12.66% vs. 12.11%).',
              result: 'Timing conflict (WACC 10% < 11.975%)',
            },
            {
              label: 'Step 2: Write the Case-Study Decision Verdict',
              detail: 'Independent: accept BOTH S and L (both NPV > 0, both IRR & MIRR > 10%). Mutually exclusive: choose Project L because it adds $21.58 more shareholder wealth per $1,000 invested, while noting S offers faster liquidity recovery (2.33 vs. 3.30 yrs) and a higher percentage safety margin.',
              result: 'Mutually exclusive: Choose Project L',
            },
          ],
          finalAnswer: 'Independent: accept both · Mutually exclusive at 10%: choose Project L ($100.40 NPV > $78.82)',
          manualFormula: 'Show: (1) Classification → (2) All 5 metrics → (3) Crossover check → (4) NPV-anchored verdict',
        },
        {
          title: 'Sec. 11-9 · Projects SS & LL (Safety Margin vs. Dollar Wealth)',
          patternTag: 'Scale Conflict & IRR Safety Margin',
          sourceRef: 'Brigham & Houston 15e · Ch 11 Sec. 11-9 (p. 408)',
          scenario:
            'A firm with WACC = 10% chooses between two mutually exclusive 1-year projects: SS (costs $10,000, returns $16,500 at Year 1) and LL (costs $100,000, returns $115,550 at Year 1). Compare NPV, IRR, and each project’s safety margin (allowable shortfall in Year-1 cash flow before losing money).',
          steps: [
            {
              label: 'Step 1: Compute NPV and IRR at 10% WACC',
              detail: 'SS: NPV = −10,000 + 16,500/1.10 = $5,000; IRR = 65.0%. LL: NPV = −100,000 + 115,550/1.10 = $5,045.45 (text rounds to $5,045); IRR = 15.55% (text 15.6%).',
              formulaLatex: '\\text{SS: } \\$5{,}000\\;(65\\%) \\quad|\\quad \\text{LL: } \\$5{,}045\\;(15.6\\%)',
              result: 'NPV chooses LL ($5,045 > $5,000)',
            },
            {
              label: 'Step 2: Compare Margin for Error (Why Firms Still Check IRR)',
              detail: 'SS still recovers its $10,000 cost even if inflows drop (16,500 − 10,000)/16,500 = 39.4% (text: 39%), and maximum loss is only $10,000. LL breaks even if inflows drop only (115,550 − 100,000)/115,550 = 13.5%, risking $100,000. NPV gives primary weight to LL, yet IRR alerts executives to LL’s thinner safety margin!',
              result: 'SS: 39% safety margin · LL: 13.5% margin',
            },
          ],
          finalAnswer: 'NPV selects LL ($5,045 vs. $5,000), while IRR highlights SS’s much larger 39% safety margin',
          manualFormula: 'Safety Margin (1-yr) = (CF_1 − Cost) / CF_1  |  NPV leads, other metrics inform risk',
        },
        {
          title: 'Sec. 11-8 / 11-9 Self-Test · Project P Complete 5-Metric Audit (15% WACC)',
          patternTag: '5-Metric Audit vs. Arbitrary Cutoff',
          sourceRef: 'Brigham & Houston 15e · Ch 11 Sec. 11-8 Self-Test (p. 407)',
          scenario:
            'Project P costs $1,000 at t = 0 and produces $300 per year in Years 1, 2, and 3, plus $1,000 in Year 4, at WACC = 15%. Audit all five capital budgeting metrics and evaluate whether a 3-year payback cutoff would make the right decision.',
          steps: [
            {
              label: 'Step 1: Regular & Discounted Payback (15% WACC)',
              detail: 'Regular PB = 3 + 100/1,000 = 3.10 yrs. Discounted PVs at 15% = [$260.87, $226.84, $197.25, $571.75] (sum = $1,256.72) → DPB = 3 + 315.03/571.75 = 3.55 yrs.',
              formulaLatex: 'PB_P = 3.10\\text{ yrs}, \\qquad DPB_P = 3.55\\text{ yrs}',
              result: '3.10 yrs · 3.55 yrs',
            },
            {
              label: 'Step 2: NPV, IRR & MIRR (15% WACC)',
              detail: 'NPV = $1,256.72 − $1,000 = $256.72. IRR = 24.78%. Terminal Value = 300(1.15³ + 1.15² + 1.15) + 1,000 = 300(3.993375) + 1,000 = $2,198.01 → MIRR = (2,198.0125 / 1,000)^(1/4) − 1 = 21.76%. Rejecting P on a 3-year payback cutoff throws away $256.72 in value!',
              formulaLatex: '\\text{NPV} = \\$256.72, \\quad \\text{IRR} = 24.78\\%, \\quad \\text{MIRR} = \\left(\\frac{2{,}198.01}{1{,}000}\\right)^{1/4} - 1 = 21.76\\%',
              result: '$256.72 · 24.78% · 21.76%',
            },
          ],
          finalAnswer: 'Accept Project P (NPV $256.72, IRR 24.78%, MIRR 21.76%) — never reject positive-NPV solely on a 3-yr PB cutoff!',
          manualFormula: 'All 5 metrics computed → Give greatest weight to NPV > $0',
        },
      ],
      commonMistake: {
        trap: 'Rejecting a high-NPV project purely because its Payback exceeds a 3-year cutoff, or giving only numbers with no written decision rule',
        whyWrong: 'Payback ignores both cash flows past the cutoff and (for regular PB) the time value of money; case-study rubrics award marks for explicitly justifying the recommendation with NPV.',
        howToAvoid: 'Use Payback ONLY as a secondary liquidity note — write a final verdict sentence naming the winning project and its dollar NPV added.',
      },
      practice: {
        mcq: {
          id: 'cb_c6_mcq',
          question:
            'According to Brigham & Houston 15e Sec. 11-9 and 11-10, why do large firms calculate all five capital budgeting methods (NPV, IRR, MIRR, payback, and discounted payback) even though NPV is the single best criterion?',
          options: [
            'Because each metric conveys a somewhat different piece of information (wealth added, percentage safety margin, and liquidity recovery), while NPV still receives the greatest weight',
            'Because NPV cannot be computed when cash flows are positive',
            'Because Payback always produces the exact same ranking as NPV',
            'Because IRR is required by GAAP instead of NPV',
          ],
          correctIndex: 0,
          explanation:
            '15e Sec. 11-9 notes that NPV measures dollar wealth added, IRR/MIRR measure percentage profitability & safety margins, and Payback/DPB indicate liquidity — so firms inspect all five, giving NPV the greatest weight.',
        },
        numericals: [
          {
            id: 'cb_c6_num',
            title: 'ST-2 · Full 5-Metric Capital Budgeting Audit (Projects X & Y)',
            sourceRef: 'Brigham & Houston 15e · Ch 11 ST-2 (p. 410, App. A Verified)',
            difficulty: 'Exam Level',
            marks: 12,
            patternTag: 'Full 5-Metric Case Audit',
            matchedExampleIndex: 0,
            prompt:
              'CAPITAL BUDGETING CRITERIA: You must analyze two projects, X and Y. Each project costs $10,000, and the firm’s WACC is 12%. The expected cash flows are as follows:\n\na. Calculate each project’s NPV, IRR, MIRR, payback, and discounted payback.\nb. Which project(s) should be accepted if they are independent?\nc. Which project(s) should be accepted if they are mutually exclusive?\nd. How might a change in the WACC produce a conflict between the NPV and IRR rankings of the two projects? Would there be a conflict if WACC were 5%? (Hint: Plot the NPV profiles. The crossover rate is 6.21875%.)\ne. Why does the conflict exist?',
            givenTable: {
              headers: ['Project', '0', '1', '2', '3', '4'],
              rows: [
                ['Project X', '−$10,000', '$6,500', '$3,000', '$3,000', '$1,000'],
                ['Project Y', '−$10,000', '$3,500', '$3,500', '$3,500', '$3,500'],
              ],
            },
            parts: [
              { id: 'st2_npvx', label: 'a1. X NPV @ 12% ($)', unit: '$', expected: 966.01, tolerance: 1.0, decimals: 2 },
              { id: 'st2_irrx', label: 'a2. X IRR (%)', unit: '%', expected: 18.03, tolerance: 0.15, decimals: 2 },
              { id: 'st2_mirrx', label: 'a3. X MIRR @ 12% (%)', unit: '%', expected: 14.61, tolerance: 0.1, decimals: 2 },
              { id: 'st2_pbx', label: 'a4. X Payback (yrs)', unit: 'yrs', expected: 2.17, tolerance: 0.03, decimals: 2 },
              { id: 'st2_dpbx', label: 'a5. X Discounted Payback (yrs)', unit: 'yrs', expected: 2.85, tolerance: 0.04, decimals: 2 },
              { id: 'st2_npvy', label: 'a6. Y NPV @ 12% ($)', unit: '$', expected: 630.72, tolerance: 1.0, decimals: 2 },
              { id: 'st2_irry', label: 'a7. Y IRR (%)', unit: '%', expected: 14.96, tolerance: 0.15, decimals: 2 },
              { id: 'st2_mirry', label: 'a8. Y MIRR @ 12% (%)', unit: '%', expected: 13.73, tolerance: 0.1, decimals: 2 },
              { id: 'st2_pby', label: 'a9. Y Payback (yrs)', unit: 'yrs', expected: 2.86, tolerance: 0.03, decimals: 2 },
              { id: 'st2_dpby', label: 'a10. Y Discounted Payback (yrs)', unit: 'yrs', expected: 3.72, tolerance: 0.04, decimals: 2 },
            ],
            hints: [
              'App. A rounds IRR_X = 18.0% (exact 18.03%) and IRR_Y = 15.0% (exact 14.96%).',
              'PVIFA(12%, 4) = 3.037349 and FVIFA(12%, 4) = 4.779328 for level-annuity Project Y!',
            ],
            manualFormula: 'Compute NPV, IRR, MIRR, PB, DPB for each → Test WACC vs. crossover (6.21875%)',
            solutionSteps: [
              {
                label: 'a1–a5. Project X (WACC = 12%)',
                detail: 'PVs: [$5,803.57, $2,391.58, $2,135.34, $635.52] → NPV_X = $966.01. Bracket IRR: 18% (+$4.71), 19% (−$140.40) → 18.03%. TV_X = 6,500(1.12³) + 3,000(1.12²) + 3,000(1.12) + 1,000 = $17,255.23 → MIRR_X = 14.61%. PB_X = 2 + 500/3,000 = 2.17 yrs; DPB_X = 2 + 1,804.85/2,135.34 = 2.85 yrs.',
                result: 'NPV $966.01 · IRR 18.03% · MIRR 14.61% · PB 2.17 · DPB 2.85',
              },
              {
                label: 'a6–a10. Project Y (WACC = 12%)',
                detail: 'NPV_Y = −10,000 + 3,500(3.037349) = $630.72. Bracket IRR: 14% (+$197.99), 15% (−$7.58) → 14.96%. TV_Y = 3,500(4.779328) = $16,727.65 → MIRR_Y = 13.73%. PB_Y = 2 + 3,000/3,500 = 2.86 yrs; DPB_Y = 3 + 1,593.59/2,224.31 = 3.72 yrs.',
                result: 'NPV $630.72 · IRR 14.96% · MIRR 13.73% · PB 2.86 · DPB 3.72',
              },
              {
                label: 'b, c, d & e. Decisions & Conflict at WACC = 5%',
                detail: '(b) Independent: accept BOTH X and Y (all 5 metrics favor X, both positive NPV). (c) Mutually exclusive at 12%: choose X. (d) At WACC = 5% (< 6.21875% crossover), NPV_Y ($2,410.83) > NPV_X ($2,325.78), conflicting with IRR_X (18.03%) > IRR_Y (14.96%); notably, equal-size MIRR still ranks Y correctly (10.83% > 10.64%). (e) Conflict stems from reinvestment-rate assumptions (WACC vs. IRR), making early inflows look overly attractive under IRR.',
                result: '12%: X wins all 5 · 5%: Y wins NPV ($2,410.83 vs $2,325.78)',
              },
            ],
          },
          {
            id: 'cb_c6_num_2',
            title: 'Problem 11-8 · Mining Company Ethical & Capital Budgeting Criteria',
            sourceRef: 'Brigham & Houston 15e · Problem 11-8 (p. 412, App. B Verified)',
            difficulty: 'Exam Level',
            marks: 8,
            patternTag: 'Financial & Ethical Decision Audit',
            matchedExampleIndex: 2,
            prompt:
              'CAPITAL BUDGETING CRITERIA: ETHICAL CONSIDERATIONS: A mining company is considering a new project. Because the mine has received a permit, the project would be legal, but it would cause significant harm to a nearby river. The firm could spend an additional $10 million at Year 0 to mitigate the environmental problem, but it would not be required to do so. Developing the mine (without mitigation) would cost $60 million, and the expected cash inflows would be $20 million per year for 5 years. If the firm does invest in mitigation, the annual inflows would be $21 million. The risk-adjusted WACC is 12%.\n\na. Calculate the NPV and IRR with and without mitigation.\nb. How should the environmental effects be dealt with when this project is evaluated?\nc. Should this project be undertaken? If so, should the firm do the mitigation?',
            parts: [
              { id: 'p8_npv_no', label: 'a1. NPV without mitigation ($M)', unit: '$M', expected: 12.10, tolerance: 0.1, decimals: 2 },
              { id: 'p8_irr_no', label: 'a2. IRR without mitigation (%)', unit: '%', expected: 19.86, tolerance: 0.15, decimals: 2 },
              { id: 'p8_npv_mit', label: 'a3. NPV with mitigation ($M)', unit: '$M', expected: 5.70, tolerance: 0.1, decimals: 2 },
              { id: 'p8_irr_mit', label: 'a4. IRR with mitigation (%)', unit: '%', expected: 15.24, tolerance: 0.15, decimals: 2 },
            ],
            hints: [
              'PVIFA(12%, 5) = 3.604776.',
              'With mitigation: CF_0 = −$70M ($60M + $10M) and annual inflow = $21M.',
            ],
            manualFormula: 'NPV = −Cost + PMT × PVIFA(12%, 5)  |  IRR: PVIFA(IRR, 5) = Cost / PMT',
            solutionSteps: [
              {
                label: 'a. NPV and IRR With & Without Mitigation (12% WACC)',
                detail: 'Without mitigation: NPV = −60 + 20(3.604776) = $12.10M; bracket IRR 19% (+$1.15M) & 20% (−$0.19M) → 19.86%. With mitigation: NPV = −70 + 21(3.604776) = $5.70M; bracket IRR 15% (+$0.40M) & 16% (−$1.24M) → 15.24%.',
                formulaLatex: '\\text{No mit: } \\$12.10\\text{M}\\;(19.86\\%) \\quad|\\quad \\text{Mit: } \\$5.70\\text{M}\\;(15.24\\%)',
                result: 'No mit: $12.10M, 19.86% · Mit: $5.70M, 15.24%',
              },
              {
                label: 'b & c. Environmental Effects & Board Decision',
                detail: '(b) Internalize all estimable environmental costs (fines, lawsuits, clean-up liability, brand damage) and disclose unquantifiable river damage explicitly in the capital budgeting package. (c) Because mitigation still yields a solid positive NPV (+$5.70M, IRR 15.24% > 12%), a strong case exists to undertake the project WITH mitigation—protecting the river and avoiding severe reputational/legal downside.',
                result: 'Undertake WITH mitigation (+$5.70M NPV)',
              },
            ],
          },
          {
            id: 'cb_c6_num_3',
            title: 'Problem 11-17 · Full Multi-Metric Case Audit (Projects A & B, 11% & 18%)',
            sourceRef: 'Brigham & Houston 15e · Problem 11-17 (pp. 413–414)',
            difficulty: 'Challenge',
            marks: 16,
            patternTag: 'Multi-WACC Non-Normal Case Audit',
            matchedExampleIndex: 0,
            prompt:
              'CAPITAL BUDGETING CRITERIA: A company has an 11% WACC and is considering two mutually exclusive investments (that cannot be repeated) with the following cash flows:\n\na. What is each project’s NPV?\nb. What is each project’s IRR?\nc. What is each project’s MIRR? (Hint: Consider Period 7 as the end of Project B’s life.)\nd. From your answers to parts a, b, and c, which project would be selected? If the WACC was 18%, which project would be selected?\ne. Construct NPV profiles for Projects A and B.\nf. Calculate the crossover rate where the two projects’ NPVs are equal.\ng. What is each project’s MIRR at a WACC of 18%?',
            givenTable: {
              headers: ['Project', '0', '1', '2', '3', '4', '5', '6', '7'],
              rows: [
                ['Project A', '−$300', '−$387', '−$193', '−$100', '$600', '$600', '$850', '−$180'],
                ['Project B', '−$405', '$134', '$134', '$134', '$134', '$134', '$134', '$0'],
              ],
            },
            parts: [
              { id: 'p17_npva', label: 'a1. A NPV @ 11% ($)', unit: '$', expected: 240.64, tolerance: 0.5, decimals: 2 },
              { id: 'p17_npvb', label: 'a2. B NPV @ 11% ($)', unit: '$', expected: 161.89, tolerance: 0.5, decimals: 2 },
              { id: 'p17_irra', label: 'b1. A IRR (%)', unit: '%', expected: 18.10, tolerance: 0.2, decimals: 2 },
              { id: 'p17_irrb', label: 'b2. B IRR (%)', unit: '%', expected: 23.97, tolerance: 0.2, decimals: 2 },
              { id: 'p17_mirra11', label: 'c1. A MIRR @ 11% (%)', unit: '%', expected: 14.59, tolerance: 0.1, decimals: 2 },
              { id: 'p17_mirrb11', label: 'c2. B MIRR @ 11% (7-yr) (%)', unit: '%', expected: 16.46, tolerance: 0.1, decimals: 2 },
              { id: 'p17_cross', label: 'f. Crossover rate (%)', unit: '%', expected: 14.53, tolerance: 0.2, decimals: 2 },
              { id: 'p17_mirra18', label: 'g1. A MIRR @ 18% (%)', unit: '%', expected: 18.05, tolerance: 0.12, decimals: 2 },
              { id: 'p17_mirrb18', label: 'g2. B MIRR @ 18% (7-yr) (%)', unit: '%', expected: 20.49, tolerance: 0.12, decimals: 2 },
            ],
            hints: [
              'Per the hint, compound B’s six $134 inflows (t = 1..6) ALL the way to t = 7: Σ(1+r)^(1..6) = 8.7833 at 11% (TV = $1,176.96) and 11.1415 at 18% (TV = $1,492.96).',
              'Discount A’s Year-7 −$180 outflow to t = 0 PV_Costs at BOTH 11% ($965.11) and 18% ($883.95)!',
            ],
            manualFormula: 'Use N = 7 for both projects’ MIRRs | ΔCF(A−B) = [105, −521, −327, −234, 466, 466, 716, −180]',
            solutionSteps: [
              {
                label: 'a & b. NPVs (11%) & IRRs',
                detail: 'NPV_A(11%) = $240.64; NPV_B(11%) = −405 + 134(4.230538) = $161.89. IRR_A = 18.10% (ignoring non-economic root −81.62%); IRR_B = 23.97%.',
                result: 'NPV: $240.64 vs $161.89 · IRR: 18.10% vs 23.97%',
              },
              {
                label: 'c & d. 7-Year MIRRs (11%) & Selection at 11% vs. 18%',
                detail: 'At 11%: PV_Costs_A = $965.11, TV_A = $2,503.34 → MIRR_A = 14.59%. PV_Costs_B = $405, TV_B = 134(8.783274) = $1,176.96 → MIRR_B = 16.46%. Select Project A at 11% (highest NPV $240.64 > $161.89, even though B has higher IRR & MIRR!). At 18% (> 14.53% crossover): NPV_B = $63.68 > NPV_A = $2.66 → select Project B!',
                result: '11%: Choose A · 18%: Choose B',
              },
              {
                label: 'e, f & g. Crossover Rate & 18% MIRRs',
                detail: 'ΔCF(A − B) = [105, −521, −327, −234, 466, 466, 716, −180]. Bracket 14% (+$10.62) & 15% (−$9.16) → crossover = 14.53%. At 18%: PV_Costs_A = 300 + 327.97 + 138.61 + 60.86 + 56.51 = $883.95, TV_A = 600(1.18³) + 600(1.18²) + 850(1.18) = $2,824.26 → MIRR_A = 18.05%. TV_B = 134(11.141522) = $1,492.96 → MIRR_B = (1,492.96/405)^(1/7) − 1 = 20.49%.',
                formulaLatex: 'r_{\\text{cross}} = 14.53\\% \\quad|\\quad \\text{MIRR}_A(18\\%) = 18.05\\%, \\quad \\text{MIRR}_B(18\\%) = 20.49\\%',
                result: 'Cross 14.53% · MIRR@18%: 18.05%, 20.49%',
              },
            ],
          },
          {
            id: 'cb_c6_num_4',
            title: 'Problem 11-23 · Comprehensive 5-Metric Problem (Projects A & B)',
            sourceRef: 'Brigham & Houston 15e · Problem 11-23 (pp. 414–415)',
            difficulty: 'Challenge',
            marks: 16,
            patternTag: 'Full 5-Metric Case Audit',
            matchedExampleIndex: 0,
            prompt:
              'CAPITAL BUDGETING CRITERIA: Your division is considering two projects. Its WACC is 10%, and the projects’ after-tax cash flows (in millions of dollars) would be as follows:\n\na. Calculate the projects’ NPVs, IRRs, MIRRs, regular paybacks, and discounted paybacks.\nb. If the two projects are independent, which project(s) should be chosen?\nc. If the two projects are mutually exclusive and the WACC is 10%, which project(s) should be chosen?\nd. Plot NPV profiles for the two projects. Identify the projects’ IRRs on the graph.\ne. If the WACC was 5%, would this change your recommendation if the projects were mutually exclusive? If the WACC was 15%, would this change your recommendation? Explain your answers.\nf. The crossover rate is 13.5252%. Explain what this rate is and how it affects the choice between mutually exclusive projects.\ng. Is it possible for conflicts to exist between the NPV and the IRR when independent projects are being evaluated? Explain your answer.\nh. Now look at the regular and discounted paybacks. Which project looks better when judged by the paybacks?\ni. If the payback was the only method a firm used to accept or reject projects, what payback should it choose as the cutoff point, that is, reject projects if their paybacks are not below the chosen cutoff? Is your selected cutoff based on some economic criteria, or is it more or less arbitrary? Are the cutoff criteria equally arbitrary when firms use the NPV and/or the IRR as the criteria? Explain.\nj. Define the MIRR. What’s the difference between the IRR and the MIRR, and which generally gives a better idea of the rate of return on the investment in a project? Explain.\nk. Why do most academics and financial executives regard the NPV as being the single best criterion and better than the IRR? Why do companies still calculate IRRs?',
            givenTable: {
              headers: ['Project ($M)', '0', '1', '2', '3', '4'],
              rows: [
                ['Project A', '−$30', '$5', '$10', '$15', '$20'],
                ['Project B', '−$30', '$20', '$10', '$8', '$6'],
              ],
            },
            parts: [
              { id: 'p23_npva', label: 'a1. A NPV @ 10% ($M)', unit: '$M', expected: 7.74, tolerance: 0.08, decimals: 2 },
              { id: 'p23_irra', label: 'a2. A IRR (%)', unit: '%', expected: 19.19, tolerance: 0.15, decimals: 2 },
              { id: 'p23_mirra', label: 'a3. A MIRR @ 10% (%)', unit: '%', expected: 16.50, tolerance: 0.1, decimals: 2 },
              { id: 'p23_pba', label: 'a4. A Payback (yrs)', unit: 'yrs', expected: 3.00, tolerance: 0.03, decimals: 2 },
              { id: 'p23_dpba', label: 'a5. A Discounted Payback (yrs)', unit: 'yrs', expected: 3.43, tolerance: 0.04, decimals: 2 },
              { id: 'p23_npvb', label: 'a6. B NPV @ 10% ($M)', unit: '$M', expected: 6.55, tolerance: 0.08, decimals: 2 },
              { id: 'p23_irrb', label: 'a7. B IRR (%)', unit: '%', expected: 22.52, tolerance: 0.15, decimals: 2 },
              { id: 'p23_mirrb', label: 'a8. B MIRR @ 10% (%)', unit: '%', expected: 15.57, tolerance: 0.1, decimals: 2 },
              { id: 'p23_pbb', label: 'a9. B Payback (yrs)', unit: 'yrs', expected: 2.00, tolerance: 0.03, decimals: 2 },
              { id: 'p23_dpbb', label: 'a10. B Discounted Payback (yrs)', unit: 'yrs', expected: 2.59, tolerance: 0.04, decimals: 2 },
            ],
            hints: [
              'TV_A = 5(1.10³) + 10(1.10²) + 15(1.10) + 20 = $55.255M; TV_B = 20(1.10³) + 10(1.10²) + 8(1.10) + 6 = $53.52M.',
              'Crossover rate = 13.5252%: below it choose A; above it choose B!',
            ],
            manualFormula: 'Full 5-metric audit + WACC sensitivity (5%, 10%, 15% vs. 13.5252% crossover)',
            solutionSteps: [
              {
                label: 'a1–a5. Project A All 5 Metrics (WACC = 10%)',
                detail: 'PVs: [4.55, 8.26, 11.27, 13.66] → NPV_A = $7.74M. Bracket IRR: 19% (+$0.14M), 20% (−$0.56M) → 19.19%. TV_A = $55.255M → MIRR_A = (55.255/30)^(1/4) − 1 = 16.50%. PB_A = 3.00 yrs; DPB_A = 3 + 5.92/13.66 = 3.43 yrs.',
                result: 'NPV $7.74M · IRR 19.19% · MIRR 16.50% · PB 3.00 · DPB 3.43',
              },
              {
                label: 'a6–a10. Project B All 5 Metrics (WACC = 10%)',
                detail: 'PVs: [18.18, 8.26, 6.01, 4.10] → NPV_B = $6.55M. Bracket IRR: 22% (+$0.23M), 23% (−$0.21M) → 22.52%. TV_B = $53.52M → MIRR_B = (53.52/30)^(1/4) − 1 = 15.57%. PB_B = 2.00 yrs; DPB_B = 2 + 3.55/6.01 = 2.59 yrs.',
                result: 'NPV $6.55M · IRR 22.52% · MIRR 15.57% · PB 2.00 · DPB 2.59',
              },
              {
                label: 'b–k. Decision Synthesis & Theory Checklist',
                detail: '(b) Independent: accept both. (c) Mutually exclusive @ 10%: choose A ($7.74M > $6.55M). (e) At 5%: still A ($13.24M > $9.96M). At 15% (> 13.5252% crossover): switch to B ($3.64M > $3.21M)! (g) No conflict for normal independent projects. (h–i) Paybacks pick B but cutoffs are arbitrary (unlike NPV > 0, IRR > WACC). (j) MIRR assumes reinvestment at WACC, giving a better true return rate than IRR. (k) NPV directly measures shareholder wealth; firms still compute IRRs as intuitive percentage safety margins.',
                result: '5% & 10%: A · 15%: B (crossover = 13.53%)',
              },
            ],
          },
          {
            id: 'cb_c6_num_5',
            title: 'Problem 11-24 · Integrated Case: Allied Components Company (Complete a–i)',
            sourceRef: 'Brigham & Houston 15e · Integrated Case 11-24 (pp. 415–416)',
            difficulty: 'Challenge',
            marks: 18,
            patternTag: 'Integrated Case Complete Audit',
            matchedExampleIndex: 0,
            prompt:
              'ALLIED COMPONENTS COMPANY — BASICS OF CAPITAL BUDGETING: You recently went to work for Allied Components Company, a supplier of auto repair parts used in the after-market with products from Daimler AG, Ford, Toyota, and other automakers. Your boss, the chief financial officer (CFO), has just handed you the estimated cash flows for two proposed projects. Project L involves adding a new item to the firm’s ignition system line; it would take some time to build up the market for this product, so the cash inflows would increase over time. Project S involves an add-on to an existing line, and its cash flows would decrease over time. Both projects have 3-year lives because Allied is planning to introduce entirely new models after 3 years.\n\nDepreciation, salvage values, net operating working capital requirements, and tax effects are all included in these cash flows. The CFO also made subjective risk assessments of each project, and he concluded that both projects have risk characteristics that are similar to the firm’s average project. Allied’s WACC is 10%. You must determine whether one or both of the projects should be accepted.\n\na. What is capital budgeting? Are there any similarities between a firm’s capital budgeting decisions and an individual’s investment decisions?\nb. What is the difference between independent and mutually exclusive projects? Between projects with normal and non-normal cash flows?\nc. 1. Define the term net present value (NPV). What is each project’s NPV? 2. What is the rationale behind the NPV method? According to NPV, which project(s) should be accepted if they are independent? Mutually exclusive? 3. Would the NPVs change if the WACC changed? Explain.\nd. 1. Define the term internal rate of return (IRR). What is each project’s IRR? 2. How is the IRR on a project related to the YTM on a bond? 3. What is the logic behind the IRR method? According to IRR, which project(s) should be accepted if they are independent? Mutually exclusive? 4. Would the projects’ IRRs change if the WACC changed?\ne. 1. Draw NPV profiles for Projects L and S. At what discount rate do the profiles cross? 2. Look at your NPV profile graph without referring to the actual NPVs and IRRs. Which project(s) should be accepted if they are independent? Mutually exclusive? Explain. Are your answers correct at any WACC less than 23.6%?\nf. 1. What is the underlying cause of ranking conflicts between NPV and IRR? 2. What is the reinvestment rate assumption, and how does it affect the NPV versus IRR conflict? 3. Which method is best? Why?\ng. 1. Define the term modified IRR (MIRR). Find the MIRRs for Projects L and S. 2. What are the MIRR’s advantages and disadvantages as compared to the NPV?\nh. 1. What is the payback period? Find the paybacks for Projects L and S. 2. What is the rationale for the payback method? According to the payback criterion, which project(s) should be accepted if the firm’s maximum acceptable payback is 2 years, if Projects L and S are independent? If Projects L and S are mutually exclusive? 3. What is the difference between the regular and discounted payback methods? 4. What are the two main disadvantages of discounted payback? Is the payback method useful in capital budgeting decisions? Explain.\ni. As a separate project (Project P), the firm is considering sponsoring a pavilion at the upcoming World’s Fair. The pavilion would cost $800,000, and it is expected to result in $5 million of incremental cash inflows during its 1 year of operation. However, it would then take another year, and $5 million of costs, to demolish the site and return it to its original condition. Thus, Project P’s expected cash flows (in millions of dollars) look like this: Year 0: −$0.8 | Year 1: $5.0 | Year 2: −$5.0. The project is estimated to be of average risk, so its WACC is 10%. 1. What is Project P’s NPV? What is its IRR? Its MIRR? 2. Draw Project P’s NPV profile. Does Project P have normal or non-normal cash flows? Should this project be accepted? Explain.',
            givenTable: {
              headers: ['Project ($k)', '0', '1', '2', '3'],
              rows: [
                ['Project L', '−$100', '$10', '$60', '$80'],
                ['Project S', '−$100', '$70', '$50', '$20'],
              ],
            },
            parts: [
              { id: 'p24_npvl', label: 'c1. Project L NPV @ 10% ($k)', unit: '$', expected: 18.78, tolerance: 0.15, decimals: 2 },
              { id: 'p24_npvs', label: 'c2. Project S NPV @ 10% ($k)', unit: '$', expected: 19.98, tolerance: 0.15, decimals: 2 },
              { id: 'p24_irrl', label: 'd1. Project L IRR (%)', unit: '%', expected: 18.13, tolerance: 0.15, decimals: 2 },
              { id: 'p24_irrs', label: 'd2. Project S IRR (%)', unit: '%', expected: 23.56, tolerance: 0.15, decimals: 2 },
              { id: 'p24_cross', label: 'e. L & S crossover rate (%)', unit: '%', expected: 8.68, tolerance: 0.15, decimals: 2 },
              { id: 'p24_mirrl', label: 'g1. Project L MIRR @ 10% (%)', unit: '%', expected: 16.50, tolerance: 0.1, decimals: 2 },
              { id: 'p24_mirrs', label: 'g2. Project S MIRR @ 10% (%)', unit: '%', expected: 16.89, tolerance: 0.1, decimals: 2 },
              { id: 'p24_pbl', label: 'h1. Project L payback (yrs)', unit: 'yrs', expected: 2.38, tolerance: 0.03, decimals: 2 },
              { id: 'p24_pbs', label: 'h2. Project S payback (yrs)', unit: 'yrs', expected: 1.60, tolerance: 0.03, decimals: 2 },
              { id: 'p24_p_npv', label: 'i1. Project P NPV @ 10% ($M)', unit: '$M', expected: -0.39, tolerance: 0.03, decimals: 2 },
              { id: 'p24_p_irr1', label: 'i2. Project P lower IRR (%)', unit: '%', expected: 25.00, tolerance: 0.2, decimals: 2 },
              { id: 'p24_p_irr2', label: 'i3. Project P upper IRR (%)', unit: '%', expected: 400.00, tolerance: 0.5, decimals: 2 },
              { id: 'p24_p_mirr', label: 'i4. Project P MIRR @ 10% (%)', unit: '%', expected: 5.60, tolerance: 0.1, decimals: 2 },
            ],
            hints: [
              'Projects L & S are in $ thousands ($k); Project P in part i is in $ millions ($M).',
              'At WACC = 10% (> 8.68% crossover), Project S wins all five criteria! Below 8.68%, NPV flips to L.',
            ],
            manualFormula: 'Full audit of L & S ($k) + ΔCF(L−S) crossover + non-normal Project P ($M)',
            solutionSteps: [
              {
                label: 'c, d & e. NPVs, IRRs & Crossover Rate for L & S ($k)',
                detail: 'NPV_L = −100 + 9.09 + 49.59 + 60.11 = $18.78k; NPV_S = −100 + 63.64 + 41.32 + 15.03 = $19.98k (note NPV changes with WACC, IRR does not!). IRR_L = 18.13%; IRR_S = 23.56%. ΔCF(L − S) = [0, −60, +10, +60] → crossover = 8.68% (bracket 8%: +$0.65k, 9%: −$0.30k). At 10% > 8.68%, S wins; if WACC < 8.68%, L wins on NPV (so “S for any WACC < 23.6%” is FALSE!).',
                result: 'NPV: $18.78k, $19.98k · IRR: 18.13%, 23.56% · Cross: 8.68%',
              },
              {
                label: 'g & h. MIRR & Paybacks (Regular + Discounted)',
                detail: 'TV_L = 10(1.21) + 60(1.10) + 80 = $158.10k → MIRR_L = 16.50%; TV_S = 70(1.21) + 50(1.10) + 20 = $159.70k → MIRR_S = 16.89%. PB_L = 2 + 30/80 = 2.38 yrs (DPB_L = 2.69 yrs); PB_S = 1 + 30/50 = 1.60 yrs (DPB_S = 1.88 yrs). Under a 2-yr cutoff, only S is accepted.',
                result: 'MIRR: 16.50%, 16.89% · PB: 2.38, 1.60 yrs',
              },
              {
                label: 'i. World’s Fair Pavilion (Project P) Non-Normal Check',
                detail: 'Non-normal cash flows (−$0.8M, +$5.0M, −$5.0M) produce TWO IRRs: 25% and 400%. NPV(10%) = −$0.39M and MIRR(10%) = 5.60% (< 10%). Reject Project P! (Qualitative a, b, f: NPV leads because it assumes realistic WACC reinvestment and measures dollar wealth directly.)',
                result: 'Reject P (NPV −$0.39M · IRRs 25%, 400% · MIRR 5.60%)',
              },
            ],
          },
        ],
      },
    },
  ],
  comparisonTable: {
    title: '15e Chapter 11 — Five Capital Budgeting Methods Compared',
    headers: ['Method', 'Reinvestment Rate Assumption', 'Fixes TVM & Full Life?', 'Primary Verdict / Use'],
    rows: [
      {
        feature: 'NPV (Sec. 11-2, Eq. 11.1)',
        columns: ['WACC (realistic)', 'YES — full life discounted at WACC', 'GOLD STANDARD for wealth & ranking'],
      },
      {
        feature: 'IRR (Sec. 11-3, Eq. 11.2)',
        columns: ['IRR itself (often unrealistic)', 'Breaks on non-normal CFs (multiple IRRs)', 'Good hurdle % ONLY for independent normal'],
      },
      {
        feature: 'MIRR (Sec. 11-6, Eq. 11.2a)',
        columns: ['WACC (realistic)', 'YES — always gives single unique rate', 'Fixes reinvestment & multiple IRR; scale caveat'],
      },
      {
        feature: 'Regular Payback (Sec. 11-8)',
        columns: ['N/A (ignores cash flows after PB)', 'NO — ignores TVM and tail cash flows', 'Quick liquidity / risk screen only'],
      },
      {
        feature: 'Discounted Payback (Sec. 11-8)',
        columns: ['WACC (for recovery only)', 'Fixes TVM, still omits tail cash flows', 'Breakeven liquidity screen at WACC'],
      },
    ],
  },
  traps: [
    {
      id: 'cb-trap-irr-conflict',
      title: 'Trap #1: Picking High IRR Over Higher NPV Below the Crossover Rate',
      summary:
        'Accepting Project S (IRR 14.49%, NPV $78.82) instead of Project L (IRR 13.55%, NPV $100.40) when mutually exclusive at 10% WACC.',
      whyItFails:
        'IRR favors small/front-loaded projects, ignoring dollar wealth created in Years 3–4 when capital only costs 10% (< 11.98% crossover).',
      fixSummary:
        'For ANY mutually exclusive conflict at a given WACC, ALWAYS choose the project with higher positive NPV!',
    },
    {
      id: 'cb-trap-mirr-t0',
      title: 'Trap #2: Leaving a Future Negative Cash Flow Inside Terminal Value in MIRR',
      summary:
        'Subtracting a Year-2 (−$250) or Year-7 (−$180) negative flow from Terminal Value instead of discounting it to t = 0 PV of Costs.',
      whyItFails:
        'By textbook definition (15e Ch 11 Eq. 11.2a), PV of Costs sums ALL negative outflows discounted to t = 0 at WACC, while TV compounds ONLY positive inflows to t = N.',
      fixSummary:
        'Negative CF_t → discount to t = 0 into PV of Costs. Positive CF_t → compound to t = N into TV.',
      fixFormulaLatex: '\\text{MIRR} = \\left(\\frac{\\sum CIF_t(1+\\text{WACC})^{N-t}}{\\sum |COF_t|/(1+\\text{WACC})^t}\\right)^{1/N} - 1',
    },
    {
      id: 'cb-trap-multiple-irr',
      title: 'Trap #3: Reporting Only One IRR on a Non-Normal Cash Flow Stream',
      summary:
        'Seeing 2+ sign changes (like Project M [−1.6, +10, −10] or Strip Mine 11-19) and blindly quoting only the smaller root as "the IRR."',
      whyItFails:
        'Multiple sign changes create multiple real roots where NPV = 0 — standard IRR becomes ambiguous and unreliable.',
      fixSummary:
        'Count sign changes first! Whenever 2+ sign changes appear, rely on NPV (and MIRR if a percentage rate is requested).',
    },
    {
      id: 'cb-trap-payback-tail',
      title: 'Trap #4: Rejecting a Positive-NPV Project Because Payback Exceeds Cutoff',
      summary:
        'Rejecting Self-Test Project P (Payback 3.10 yrs, DPB 3.55 yrs) under an arbitrary 3-year payback rule even though NPV = +$256.72.',
      whyItFails:
        'Regular and discounted payback ignore EVERY cash flow occurring after the cutoff year (Project P receives $1,000 in Year 4!).',
      fixSummary:
        'Treat Payback and Discounted Payback strictly as secondary liquidity notes — base the accept/reject verdict on NPV > 0.',
    },
  ],
  examples: [
    {
      id: 'cb-ex-1',
      title: 'Full 5-Metric Capital Budgeting Audit (Ch 11 ST-2 · Projects X & Y)',
      sourceRef: 'Brigham & Houston 15e · Ch 11 ST-2 (App. A Verified)',
      description:
        'Projects X = [-$10,000, $6,500, $3,000, $3,000, $1,000] and Y = [-$10,000, $3,500, $3,500, $3,500, $3,500] at WACC = 12%. Calculate NPV, IRR, MIRR, Payback, and Discounted Payback for each, and test conflict at WACC = 5% vs 12% (crossover = 6.22%).',
      givenData: ['CF_0 = -$10,000 each', 'WACC = 12% (test 5%)', 'Crossover = 6.22%'],
      steps: [
        {
          label: 'Step 1: Project X — NPV, IRR, MIRR, PB & DPB at 12% WACC',
          detail: 'PVs at 12%: 6,500/1.12 = $5,803.57; 3,000/1.12^2 = $2,391.58; 3,000/1.12^3 = $2,135.34; 1,000/1.12^4 = $635.52 → NPV_X = $10,966.01 - $10,000 = $966.01. IRR_X = 18.03%. TV_X = 6,500(1.12)^3 + 3,000(1.12)^2 + 3,000(1.12) + 1,000 = $17,255.23 → MIRR_X = (17,255.23/10,000)^(1/4) - 1 = 14.61%. PB_X = 2 + 500/3,000 = 2.17 yrs; Cum PV at Yr 2 = $8,195.15 → DPB_X = 2 + 1,804.85/2,135.34 = 2.85 yrs.',
          formulaLatex: '\\text{NPV}_X = \\$966.01, \\quad \\text{IRR}_X = 18.03\\%, \\quad \\text{MIRR}_X = 14.61\\%, \\quad \\text{PB}_X = 2.17\\text{ yrs}, \\quad \\text{DPB}_X = 2.85\\text{ yrs}',
          result: 'NPV_X = $966.01, IRR_X = 18.03%, MIRR_X = 14.61%',
        },
        {
          label: 'Step 2: Project Y — NPV, IRR, MIRR, PB & DPB at 12% WACC',
          detail: 'PVIFA(12%, 4) = 3.037349 → NPV_Y = -10,000 + 3,500(3.037349) = $630.72 (PVs = [3,125.00; 2,790.18; 2,491.23; 2,224.31]). Target PVIFA = 10,000/3,500 = 2.85714 → IRR_Y = 14.96%. FVIFA(12%, 4) = 4.779328 → TV_Y = 3,500(4.779328) = $16,727.65 → MIRR_Y = (16,727.65/10,000)^(1/4) - 1 = 13.73%. PB_Y = 10,000/3,500 = 2.86 yrs; Cum PV at Yr 3 = $8,406.41 → DPB_Y = 3 + 1,593.59/2,224.31 = 3.72 yrs.',
          formulaLatex: '\\text{NPV}_Y = \\$630.72, \\quad \\text{IRR}_Y = 14.96\\%, \\quad \\text{MIRR}_Y = 13.73\\%, \\quad \\text{PB}_Y = 2.86\\text{ yrs}, \\quad \\text{DPB}_Y = 3.72\\text{ yrs}',
          result: 'NPV_Y = $630.72, IRR_Y = 14.96%, MIRR_Y = 13.73%',
        },
        {
          label: 'Step 3: Crossover Rate (6.22%) & WACC Regime Conflict Test (12% vs. 5%)',
          detail: 'ΔCF(Y - X) = [0, -3,000, +500, +500, +2,500] solves to crossover IRR = 6.22%. At WACC = 12% (> 6.22%), NO conflict: X wins on all 5 metrics. If WACC drops to 5% (< 6.22%), NPV_Y ($2,410.83) beats NPV_X ($2,325.78), creating a ranking conflict with IRR (18.03% > 14.96%)—so Y wins!',
          formulaLatex: '\\text{WACC} = 12\\% \\implies X \\text{ wins}; \\qquad \\text{WACC} = 5\\% < 6.22\\% \\implies \\text{NPV}_Y = \\$2{,}410.83 > \\text{NPV}_X = \\$2{,}325.78',
          result: 'Choose X at 12%; choose Y at 5%',
        },
      ],
      finalAnswer: 'At 12% choose X ($966.01 > $630.72) · If WACC = 5% (< 6.22%), choose Y on NPV!',
    },
    {
      id: 'cb-ex-2',
      title: 'Integrated Case Study: Allied Components Company (15e Case 11-24)',
      sourceRef: 'Brigham & Houston 15e · Integrated Case 11-24 (Complete 5-Metric Audit)',
      description:
        'Allied Components evaluates mutually exclusive average-risk 3-year projects at WACC = 10% (in $k): Project L = [−100, +10, +60, +80] and Project S = [−100, +70, +50, +20]. Apply all five Ch 11 decision methods, find the crossover rate, and write the CFO recommendation.',
      givenData: ['WACC = 10%', 'Project L = [−100, 10, 60, 80] ($k)', 'Project S = [−100, 70, 50, 20] ($k)'],
      steps: [
        {
          label: 'Step 1: Project L — NPV, IRR, MIRR, PB & DPB at 10%',
          detail: 'PVs: 10/1.10 = 9.09; 60/1.21 = 49.59; 80/1.331 = 60.11 → NPV_L = $18.78k. IRR_L = 18.13%. TV_L = 10(1.21) + 60(1.10) + 80 = $158.10k → MIRR_L = (158.10/100)^(1/3) − 1 = 16.50%. PB_L = 2 + 30/80 = 2.38 yrs; DPB_L = 2 + 41.32/60.11 = 2.69 yrs.',
          formulaLatex: '\\text{NPV}_L = \\$18.78\\text{k}, \\quad \\text{IRR}_L = 18.13\\%, \\quad \\text{MIRR}_L = 16.50\\%, \\quad \\text{PB}_L = 2.38, \\quad \\text{DPB}_L = 2.69',
          result: 'NPV_L = $18.78k',
        },
        {
          label: 'Step 2: Project S — NPV, IRR, MIRR, PB & DPB at 10%',
          detail: 'PVs: 70/1.10 = 63.64; 50/1.21 = 41.32; 20/1.331 = 15.03 → NPV_S = $19.98k. IRR_S = 23.56%. TV_S = 70(1.21) + 50(1.10) + 20 = $159.70k → MIRR_S = (159.70/100)^(1/3) − 1 = 16.89%. PB_S = 1 + 30/50 = 1.60 yrs; DPB_S = 1 + 36.36/41.32 = 1.88 yrs.',
          formulaLatex: '\\text{NPV}_S = \\$19.98\\text{k}, \\quad \\text{IRR}_S = 23.56\\%, \\quad \\text{MIRR}_S = 16.89\\%, \\quad \\text{PB}_S = 1.60, \\quad \\text{DPB}_S = 1.88',
          result: 'NPV_S = $19.98k',
        },
        {
          label: 'Step 3: Crossover Rate & CFO Case-Study Verdict',
          detail: 'ΔCF(L − S) = [0, −60, +10, +60] yields crossover rate = 8.68%. At WACC = 10% (> 8.68%), NO conflict exists — Project S wins on all five criteria! Only if WACC drops below 8.68% does NPV flip to Project L (timing conflict with IRR).',
          formulaLatex: 'r_{\\text{cross}} = 8.68\\% < \\text{WACC} = 10\\% \\implies \\text{Accept Project S (}\\$19.98\\text{k} > \\$18.78\\text{k)}',
          result: 'Recommend Project S at 10% (flip to L below 8.68%)',
        },
      ],
      finalAnswer: 'If independent: accept both S & L. If mutually exclusive at 10%: select Project S ($19.98k > $18.78k).',
    },
  ],
  practiceProblems: [
    {
      id: 'cb_p1',
      title: 'Problem 11-17 · Irregular Multi-Sign Outflows, IRR, MIRR & Crossover',
      sourceRef: '15e Problem 11-17 (App. B Verified)',
      difficulty: 'Challenge',
      marks: 14,
      prompt:
        'A company has an 11% WACC and is considering two mutually exclusive investments (that cannot be repeated) with the cash flows shown in the table below.\na. What is each project’s NPV?\nb. What is each project’s IRR?\nc. What is each project’s MIRR? (Hint: Consider Period 7 as the end of Project B’s life.)\nf. Calculate the crossover rate where the two projects’ NPVs are equal.\nEnter Project A & B NPVs, Project A IRR, MIRR_A, MIRR_B (7 yrs), and the Crossover Rate.',
      givenTable: {
        headers: ['Project', 'Yr 0', 'Yr 1', 'Yr 2', 'Yr 3', 'Yr 4', 'Yr 5', 'Yr 6', 'Yr 7'],
        rows: [
          ['Project A', '-$300', '-$387', '-$193', '-$100', '$600', '$600', '$850', '-$180'],
          ['Project B', '-$405', '$134', '$134', '$134', '$134', '$134', '$134', '$0'],
        ],
      },
      parts: [
        { id: 'npv17_a', label: 'a1. Project A NPV at 11% ($)', unit: '$', expected: 240.64, tolerance: 0.5, decimals: 2 },
        { id: 'npv17_b', label: 'a2. Project B NPV at 11% ($)', unit: '$', expected: 161.89, tolerance: 0.5, decimals: 2 },
        { id: 'irr17_a', label: 'b1. Project A IRR (%)', unit: '%', expected: 18.1, tolerance: 0.2, decimals: 2 },
        { id: 'mirr17_a', label: 'b2. Project A MIRR at 11% (%)', unit: '%', expected: 14.59, tolerance: 0.1, decimals: 2 },
        { id: 'mirr17_b', label: 'b3. Project B MIRR at 11% over 7 yrs (%)', unit: '%', expected: 16.46, tolerance: 0.1, decimals: 2 },
        { id: 'cross17', label: 'c. Crossover rate between A & B (%)', unit: '%', expected: 14.53, tolerance: 0.2, decimals: 2 },
      ],
      hints: [
        'For B’s 7-year MIRR (per 11-17c Hint): compound the 6 inflows ($134 each at t=1..6) ALL THE WAY to Year 7! TV_B = 134×PV→FV factors at t=7 = $1,182.85 → (1182.85/405)^(1/7) - 1 = 16.46%.',
        'At 11% (< 14.53% crossover), A wins on NPV ($240.64 > $161.89); if WACC = 18% (> 14.53%), B wins on NPV!',
      ],
      solutionSteps: [
        {
          label: 'a1. Project A NPV at 11% ($)',
          detail: 'Discount each cash flow at 11%: -300 - 387/1.11 - 193/1.11^2 - 100/1.11^3 + 600/1.11^4 + 600/1.11^5 + 850/1.11^6 - 180/1.11^7 = -300 - 348.65 - 156.64 - 73.12 + 395.24 + 356.07 + 454.44 - 86.70 = $240.64.',
          formulaLatex: '\\text{NPV}_A = -300 - \\frac{387}{1.11} - \\frac{193}{1.11^2} - \\frac{100}{1.11^3} + \\frac{600}{1.11^4} + \\frac{600}{1.11^5} + \\frac{850}{1.11^6} - \\frac{180}{1.11^7} = \\$240.64',
          result: '$240.64',
        },
        {
          label: 'a2. Project B NPV at 11% ($)',
          detail: 'Project B pays a 6-year $134 annuity (Yr 7 CF = $0). PVIFA(11%, 6) = (1 - 1.11^-6)/0.11 = 4.230538. NPV_B = -405 + 134(4.230538) = -405 + 566.89 = $161.89.',
          formulaLatex: '\\text{NPV}_B = -405 + 134\\left[\\frac{1 - 1.11^{-6}}{0.11}\\right] = -405 + 134(4.230538) = \\$161.89',
          result: '$161.89',
        },
        {
          label: 'b1. Project A IRR (%)',
          detail: 'Test r_1 = 18%: NPV_A(18%) = +$2.66. Test r_2 = 19%: NPV_A(19%) = -$24.15. Interpolate: 18% + 1% × [2.66 / (2.66 + 24.15)] = 18.10% (note IRR_B = 23.97% is higher, yet A has higher NPV at 11%!).',
          formulaLatex: '\\text{IRR}_A \\approx 18\\% + 1\\%\\left(\\frac{2.66}{2.66 - (-24.15)}\\right) = 18.10\\%',
          result: '18.10%',
        },
        {
          label: 'b2. Project A MIRR at 11% (%)',
          detail: 'Discount all outflows (t = 0, 1, 2, 3, 7) to t = 0: PV_Costs = 300 + 348.65 + 156.64 + 73.12 + 86.70 = $965.11. Compound positive inflows (t = 4, 5, 6) to t = 7: TV_A = 600(1.11)^3 + 600(1.11)^2 + 850(1.11) = 820.58 + 739.26 + 943.50 = $2,503.34.',
          formulaLatex: '\\text{MIRR}_A = \\left(\\frac{2{,}503.34}{965.11}\\right)^{1/7} - 1 = 14.59\\%',
          result: '14.59%',
        },
        {
          label: 'b3. Project B MIRR at 11% Over 7 Years (%)',
          detail: 'Per the hint, align B to a 7-year horizon (t = 7): compound the six $134 inflows from t = 1..6 to t = 7: TV_B = 134(1.11^6 + 1.11^5 + 1.11^4 + 1.11^3 + 1.11^2 + 1.11) = 134(8.783274) = $1,176.96. PV_Costs_B = $405.',
          formulaLatex: '\\text{MIRR}_B = \\left(\\frac{1{,}176.96}{405}\\right)^{1/7} - 1 = 16.46\\%',
          result: '16.46%',
        },
        {
          label: 'c. Crossover Rate Between Projects A and B (%)',
          detail: 'Compute ΔCF = A - B = [+105, -521, -327, -234, +466, +466, +716, -180]. Test 14%: NPV(ΔCF) = +$10.62; test 15%: -$9.16. Interpolate: 14% + 1% × [10.62 / (10.62 + 9.16)] = 14.54% (exact = 14.53%).',
          formulaLatex: 'r_{\\text{cross}} \\approx 14\\% + 1\\%\\left(\\frac{10.62}{10.62 - (-9.16)}\\right) = 14.54\\% \\;\\;(\\text{exact } 14.53\\%)',
          result: '14.53%',
        },
      ],
    },
    {
      id: 'cb_p2',
      title: 'Problems 11-16 & 11-24 · Scale Differences & Allied Components Co.',
      sourceRef: '15e Problems 11-16 & 11-24 (App. B Verified)',
      difficulty: 'Exam Level',
      marks: 11,
      prompt:
        'Problem 11-16 (NPV Profiles: Scale Differences): A company is considering two mutually exclusive expansion plans. Plan A requires a $40 million expenditure on a large-scale integrated plant that would provide expected cash flows of $6.4 million per year for 20 years. Plan B requires a $12 million expenditure to build a somewhat less efficient, more labor-intensive plant with expected cash flows of $2.72 million per year for 20 years. The firm’s WACC is 10%.\na. Calculate each project’s NPV and IRR. (Enter Plan A NPV and Plan A IRR.)\nc. Calculate the crossover rate where the two projects’ NPVs are equal.\n\nProblem 11-24 (Allied Components Company): Your boss, the CFO, has just handed you the estimated cash flows for two proposed 3-year projects (in thousands of dollars) shown below; Allied’s WACC is 10%. Compute Project S’s NPV ($k) and the crossover rate at which Projects L and S have equal NPV.',
      givenTable: {
        headers: ['Project', 'Year 0', 'Year 1', 'Year 2', 'Year 3'],
        rows: [
          ['Project L', '-$100', '$10', '$60', '$80'],
          ['Project S', '-$100', '$70', '$50', '$20'],
        ],
      },
      parts: [
        { id: 'p16_npva', label: 'A1. Plan A NPV at 10% ($M)', unit: '$', expected: 14.49, tolerance: 0.15, decimals: 2 },
        { id: 'p16_irra', label: 'A2. Plan A IRR (%)', unit: '%', expected: 15.03, tolerance: 0.15, decimals: 2 },
        { id: 'p16_cross', label: 'A3. Plans A & B crossover rate (%)', unit: '%', expected: 11.71, tolerance: 0.15, decimals: 2 },
        { id: 'p24_npvs', label: 'B1. Allied Project S NPV at 10% ($k)', unit: '$', expected: 19.98, tolerance: 0.1, decimals: 2 },
        { id: 'p24_cross', label: 'B2. Allied Projects L & S crossover (%)', unit: '%', expected: 8.68, tolerance: 0.1, decimals: 2 },
      ],
      hints: [
        '11-16 crossover shortcut: ΔCF = [-(40-12) = -28, +(6.4-2.72) = +3.68/yr × 20]! Target PVIFA = 28 / 3.68 = 7.6087 → 11.71%!',
        '11-24 Allied: WACC = 10% > 8.68% crossover, so S wins on BOTH NPV ($19.98k > $18.78k) and IRR (23.56% > 18.13%)!',
      ],
      solutionSteps: [
        {
          label: 'A1. Problem 11-16: Plan A NPV at 10% ($M)',
          detail: 'PVIFA(10%, 20) = (1 - 1.10^-20)/0.10 = 8.513564. Multiply by $6.4M annual cash flow = $54.4868M; subtract $40M initial investment = $14.49M (vs. Plan B = -12 + 2.72 × 8.513564 = $11.16M).',
          formulaLatex: '\\text{NPV}_A = -40 + 6.4(8.513564) = -40 + 54.49 = \\$14.49\\text{M}',
          result: '$14.49M',
        },
        {
          label: 'A2. Problem 11-16: Plan A IRR (%)',
          detail: 'Solve PVIFA(r, 20) = 40 / 6.4 = 6.2500. At 15%: PVIFA = 6.2593 (NPV = +$0.06M). At 16%: PVIFA = 5.9288 (NPV = -$2.06M). Interpolate: 15% + 0.06/(0.06 + 2.06) = 15.03% (vs. IRR_B = 22.26%).',
          formulaLatex: '\\text{PVIFA}(\\text{IRR}_A, 20) = \\frac{40}{6.4} = 6.2500 \\implies \\text{IRR}_A = 15.03\\%',
          result: '15.03%',
        },
        {
          label: 'A3. Problem 11-16: Plans A and B Crossover Rate (%)',
          detail: 'Incremental cash flows ΔCF(A - B) = [-(40 - 12), +(6.40 - 2.72)/yr × 20] = [-$28M, +$3.68M/yr × 20]. Solve PVIFA(r, 20) = 28 / 3.68 = 7.6087. Between 11% (7.9633) and 12% (7.4694), interpolate to 11.71%.',
          formulaLatex: '\\text{PVIFA}(r_{\\text{cross}}, 20) = \\frac{28}{3.68} = 7.6087 \\implies r_{\\text{cross}} = 11.71\\%',
          result: '11.71%',
        },
        {
          label: 'B1. Problem 11-24: Allied Project S NPV at 10% ($k)',
          detail: 'Discount Project S inflows at 10%: 70/1.10 = $63.64k; 50/1.10^2 = $41.32k; 20/1.10^3 = $15.03k. Sum = $119.98k; subtract $100k outlay = $19.98k (> NPV_L = $18.78k).',
          formulaLatex: '\\text{NPV}_S = -100 + \\frac{70}{1.10} + \\frac{50}{1.10^2} + \\frac{20}{1.10^3} = \\$19.98\\text{k}',
          result: '$19.98k',
        },
        {
          label: 'B2. Problem 11-24: Allied Projects L and S Crossover Rate (%)',
          detail: 'ΔCF(L - S) = [0, 10 - 70, 60 - 50, 80 - 20] = [0, -60, +10, +60]. At 8%: -60/1.08 + 10/1.08^2 + 60/1.08^3 = +$0.65k. At 9%: -$0.30k. Interpolate: 8% + 0.65/(0.65 + 0.30) = 8.68%.',
          formulaLatex: 'r_{\\text{cross}} \\approx 8\\% + 1\\%\\left(\\frac{0.65}{0.65 - (-0.30)}\\right) = 8.68\\%',
          result: '8.68%',
        },
      ],
    },
    {
      id: 'cb_p3',
      title: 'Problem 11-22 · Reverse-Solved MIRR Year-2 Outflow',
      sourceRef: '15e Problem 11-22 (App. B Verified)',
      difficulty: 'Challenge',
      marks: 8,
      prompt:
        'Problem 11-22 (MIRR): A project has the cash flows shown in the table below. This project requires two outflows at Years 0 and 2, but the remaining cash flows are positive. Its WACC is 10%, and its MIRR is 14.14%. What is the Year 2 cash outflow magnitude |X|?',
      givenTable: {
        headers: ['Year 0', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
        rows: [['-$500', '$202', '$X (outflow)', '$196', '$350', '$451']],
      },
      parts: [
        { id: 'x22', label: 'Year-2 cash outflow magnitude |X| ($)', unit: '$', expected: 250.01, tolerance: 0.5, decimals: 2 },
      ],
      hints: [
        'TV = 202(1.10)^4 + 196(1.10)^2 + 350(1.10) + 451 = $1,368.91. Then PV_Costs = TV / 1.1414^5 = $706.62 = 500 + |X|/1.10^2 → solve |X|!',
      ],
      manualFormula: 'PV_Costs = TV / (1 + MIRR)^5; |X| = (PV_Costs − 500) × (1.10)^2',
      solutionSteps: [
        {
          label: 'Step 1: Compound Positive Inflows to Terminal Value (t = 5)',
          detail: 'TV = 202(1.10)^4 + 196(1.10)^2 + 350(1.10) + 451 = 295.75 + 237.16 + 385.00 + 451.00 = $1,368.91.',
          formulaLatex: '\\text{TV} = 202(1.10)^4 + 196(1.10)^2 + 350(1.10) + 451 = \\$1{,}368.91',
          result: '$1,368.91',
        },
        {
          label: 'Step 2: Reverse-Solve Year-2 Outflow Magnitude |X|',
          detail: 'Using MIRR = 14.14%: PV_Costs = 1,368.91 / 1.1414^5 = $706.62. Subtract $500 at t = 0: PV(|X|) = 206.62 → |X| = 206.62 × 1.10^2 = $250.01.',
          formulaLatex: '\\text{PV}_{\\text{Costs}} = \\frac{1{,}368.91}{1.1414^5} = 706.62 \\implies |X| = (706.62 - 500) \\times 1.10^2 = \\$250.01',
          result: '$250.01',
        },
      ],
    },
    {
      id: 'cb_p4',
      title: 'Mutually Exclusive Scale vs. IRR Conflicts (M/N & S/L)',
      sourceRef: 'Brigham & Houston 15e, Ch. 11 · Problems 11-7 & 11-11',
      difficulty: 'Core',
      marks: 14,
      prompt:
        'Problem 11-7 (Capital Budgeting Criteria): A firm with a 14% WACC is evaluating two projects for this year’s capital budget. After-tax cash flows, including depreciation, are shown in the table below. (a) Calculate NPV and IRR for both Project M and Project N.\n\nProblem 11-11 (Mutually Exclusive Projects): Project S costs $17,000, and its expected cash flows would be $5,000 per year for 5 years. Mutually exclusive Project L costs $30,000, and its expected cash flows would be $8,750 per year for 5 years. If both projects have a WACC of 12%, find both NPVs to determine which project you would recommend.',
      givenTable: {
        headers: ['Project', 'Year 0', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
        rows: [
          ['Project M', '-$30,000', '$10,000', '$10,000', '$10,000', '$10,000', '$10,000'],
          ['Project N', '-$90,000', '$28,000', '$28,000', '$28,000', '$28,000', '$28,000'],
        ],
      },
      parts: [
        { id: 'cb_p4_a', label: '11-7: Truck M NPV @ 14%', unit: '$', expected: 4330.81, tolerance: 5, decimals: 2 },
        { id: 'cb_p4_b', label: '11-7: Truck N NPV @ 14%', unit: '$', expected: 6126.27, tolerance: 5, decimals: 2 },
        { id: 'cb_p4_c', label: '11-7: Truck M IRR', unit: '%', expected: 19.86, tolerance: 0.05, decimals: 2 },
        { id: 'cb_p4_d', label: '11-7: Truck N IRR', unit: '%', expected: 16.80, tolerance: 0.05, decimals: 2 },
        { id: 'cb_p4_e', label: '11-11: Project S NPV @ 12%', unit: '$', expected: 1023.88, tolerance: 5, decimals: 2 },
        { id: 'cb_p4_f', label: '11-11: Project L NPV @ 12%', unit: '$', expected: 1541.79, tolerance: 5, decimals: 2 },
      ],
      hints: [
        'Both 11-7 and 11-11 are constant annuities: PV = PMT × [(1 − (1+r)^−5)/r], so IRR solves PVIFA(r, 5) = Cost / PMT!',
        'Notice higher NPV always wins mutually exclusive choices (N beats M; L beats S) despite lower IRR!',
      ],
      manualFormula: 'NPV = PMT × PVIFA(WACC, 5) − Cost',
      solutionSteps: [
        {
          label: '11-7: Truck M NPV at 14% ($)',
          detail: 'PVIFA(14%, 5) = (1 - 1.14^-5)/0.14 = 3.433081. PV(Inflows) = $10,000 × 3.433081 = $34,330.81; subtract $30,000 outlay = $4,330.81.',
          formulaLatex: '\\text{NPV}_M = -30{,}000 + 10{,}000(3.433081) = \\$4{,}330.81',
          result: '$4,330.81',
        },
        {
          label: '11-7: Truck N NPV at 14% ($)',
          detail: 'Using PVIFA(14%, 5) = 3.433081: PV(Inflows) = $28,000 × 3.433081 = $96,126.27; subtract $90,000 outlay = $6,126.27 (> NPV_M, so choose Truck N!).',
          formulaLatex: '\\text{NPV}_N = -90{,}000 + 28{,}000(3.433081) = \\$6{,}126.27',
          result: '$6,126.27',
        },
        {
          label: '11-7: Truck M IRR (%)',
          detail: 'Solve PVIFA(r, 5) = 30,000 / 10,000 = 3.0000. At 19%: PVIFA = 3.0576; at 20%: PVIFA = 2.9906. Interpolate: 19% + (3.0576 - 3.0000)/(3.0576 - 2.9906) = 19.86%.',
          formulaLatex: '\\text{PVIFA}(\\text{IRR}_M, 5) = \\frac{30{,}000}{10{,}000} = 3.0000 \\implies \\text{IRR}_M = 19.86\\%',
          result: '19.86%',
        },
        {
          label: '11-7: Truck N IRR (%)',
          detail: 'Solve PVIFA(r, 5) = 90,000 / 28,000 = 3.2143. At 16%: PVIFA = 3.2743; at 17%: PVIFA = 3.1993. Interpolate: 16% + (3.2743 - 3.2143)/(3.2743 - 3.1993) = 16.80% (lower than IRR_M, yet N has higher NPV!).',
          formulaLatex: '\\text{PVIFA}(\\text{IRR}_N, 5) = \\frac{90{,}000}{28{,}000} = 3.2143 \\implies \\text{IRR}_N = 16.80\\%',
          result: '16.80%',
        },
        {
          label: '11-11: Project S NPV at 12% ($)',
          detail: 'PVIFA(12%, 5) = (1 - 1.12^-5)/0.12 = 3.604776. PV(Inflows) = $5,000 × 3.604776 = $18,023.88; subtract $17,000 outlay = $1,023.88.',
          formulaLatex: '\\text{NPV}_S = -17{,}000 + 5{,}000(3.604776) = \\$1{,}023.88',
          result: '$1,023.88',
        },
        {
          label: '11-11: Project L NPV at 12% ($)',
          detail: 'Using PVIFA(12%, 5) = 3.604776: PV(Inflows) = $8,750 × 3.604776 = $31,541.79; subtract $30,000 outlay = $1,541.79 (> NPV_S, so choose Project L!).',
          formulaLatex: '\\text{NPV}_L = -30{,}000 + 8{,}750(3.604776) = \\$1{,}541.79',
          result: '$1,541.79',
        },
      ],
    },
    {
      id: 'cb_p5',
      title: 'Environmental Mitigation Decision & Timing Conflict',
      sourceRef: 'Brigham & Houston 15e, Ch. 11 · Problems 11-8 & 11-10',
      difficulty: 'Exam Level',
      marks: 15,
      prompt:
        'Problem 11-8 (Ethical Considerations): A mining company is considering a new project. Because the mine has received a permit, the project would be legal, but it would cause significant harm to a nearby river. The firm could spend an additional $10 million at Year 0 to mitigate the environmental problem, but it would not be required to do so. Developing the mine (without mitigation) would cost $60 million, and the expected cash inflows would be $20 million per year for 5 years. If the firm does invest in mitigation, the annual inflows would be $21 million. The risk-adjusted WACC is 12%. (a) Calculate the NPV and IRR with and without mitigation.\n\nProblem 11-10 (Mutually Exclusive Projects): A firm with a WACC of 10% is considering the mutually exclusive projects in the table below. Calculate both NPVs to determine which project you would recommend.',
      givenTable: {
        headers: ['Project', 'Year 0', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
        rows: [
          ['Project 1', '-$200', '$75', '$75', '$75', '$190', '$190'],
          ['Project 2', '-$650', '$250', '$250', '$125', '$125', '$125'],
        ],
      },
      parts: [
        { id: 'cb_p5_a', label: '11-8: No-mitigation NPV ($M)', unit: '$M', expected: 12.10, tolerance: 0.05, decimals: 2 },
        { id: 'cb_p5_b', label: '11-8: No-mitigation IRR', unit: '%', expected: 19.86, tolerance: 0.05, decimals: 2 },
        { id: 'cb_p5_c', label: '11-8: With-mitigation NPV ($M)', unit: '$M', expected: 5.70, tolerance: 0.05, decimals: 2 },
        { id: 'cb_p5_d', label: '11-8: With-mitigation IRR', unit: '%', expected: 15.24, tolerance: 0.05, decimals: 2 },
        { id: 'cb_p5_e', label: '11-10: Project 1 NPV @ 10%', unit: '$', expected: 234.26, tolerance: 0.5, decimals: 2 },
        { id: 'cb_p5_f', label: '11-10: Project 2 NPV @ 10%', unit: '$', expected: 40.79, tolerance: 0.5, decimals: 2 },
      ],
      hints: [
        '11-8: PVIFA(12%, 5) = 3.60478. Both options create positive shareholder value (NPV > 0), though mitigation lowers NPV by $6.40M.',
        '11-10: Discount each t=1..5 cash flow by 1.10^t and subtract initial cost.',
      ],
      manualFormula: 'NPV = Σ CF_t / (1 + WACC)^t − CF_0',
      solutionSteps: [
        {
          label: '11-8: No-Mitigation NPV at 12% ($M)',
          detail: 'PVIFA(12%, 5) = 3.604776. PV(Inflows) = $20M × 3.604776 = $72.0955M; subtract $60M cost = $12.10M.',
          formulaLatex: '\\text{NPV}_{\\text{no}} = -60 + 20(3.604776) = \\$12.10\\text{M}',
          result: '$12.10M',
        },
        {
          label: '11-8: No-Mitigation IRR (%)',
          detail: 'Solve PVIFA(r, 5) = 60 / 20 = 3.0000. Between 19% (3.0576) and 20% (2.9906), interpolate: 19% + (3.0576 - 3.0000)/(3.0576 - 2.9906) = 19.86%.',
          formulaLatex: '\\text{PVIFA}(\\text{IRR}_{\\text{no}}, 5) = \\frac{60}{20} = 3.0000 \\implies \\text{IRR}_{\\text{no}} = 19.86\\%',
          result: '19.86%',
        },
        {
          label: '11-8: With-Mitigation NPV at 12% ($M)',
          detail: 'Total Year-0 cost = $60M + $10M = $70M; annual inflow = $21M. NPV = -70 + 21(3.604776) = -70 + 75.7003 = $5.70M (still positive!).',
          formulaLatex: '\\text{NPV}_{\\text{mitig}} = -70 + 21(3.604776) = \\$5.70\\text{M}',
          result: '$5.70M',
        },
        {
          label: '11-8: With-Mitigation IRR (%)',
          detail: 'Solve PVIFA(r, 5) = 70 / 21 = 3.3333. Between 15% (3.3522) and 16% (3.2743), interpolate: 15% + (3.3522 - 3.3333)/(3.3522 - 3.2743) = 15.24%.',
          formulaLatex: '\\text{PVIFA}(\\text{IRR}_{\\text{mitig}}, 5) = \\frac{70}{21} = 3.3333 \\implies \\text{IRR}_{\\text{mitig}} = 15.24\\%',
          result: '15.24%',
        },
        {
          label: '11-10: Project 1 NPV at 10% ($)',
          detail: 'Discount Project 1 inflows at 10%: 75/1.10 = $68.18; 75/1.10^2 = $61.98; 75/1.10^3 = $56.35; 190/1.10^4 = $129.77; 190/1.10^5 = $117.98. Sum = $434.26; subtract $200 = $234.26.',
          formulaLatex: '\\text{NPV}_1 = -200 + \\frac{75}{1.10} + \\frac{75}{1.10^2} + \\frac{75}{1.10^3} + \\frac{190}{1.10^4} + \\frac{190}{1.10^5} = \\$234.26',
          result: '$234.26',
        },
        {
          label: '11-10: Project 2 NPV at 10% ($)',
          detail: 'Discount Project 2 inflows at 10%: 250/1.10 = $227.27; 250/1.10^2 = $206.61; 125/1.10^3 = $93.91; 125/1.10^4 = $85.38; 125/1.10^5 = $77.62. Sum = $690.79; subtract $650 = $40.79 (< $234.26, choose Project 1!).',
          formulaLatex: '\\text{NPV}_2 = -650 + \\frac{250}{1.10} + \\frac{250}{1.10^2} + \\frac{125}{1.10^3} + \\frac{125}{1.10^4} + \\frac{125}{1.10^5} = \\$40.79',
          result: '$40.79',
        },
      ],
    },
    {
      id: 'cb_p6',
      title: 'Least-Cost Outflow Evaluation & Step-CF NPV Back-Solve',
      sourceRef: 'Brigham & Houston 15e, Ch. 11 · Problems 11-14 & 11-20',
      difficulty: 'Challenge',
      marks: 15,
      prompt:
        'Problem 11-14 (Least Cost): Kim Inc. must install a new air conditioning unit in its main plant. Kim must install one or the other of the units; otherwise, the highly profitable plant would have to shut down. Two units are available, HCC and LCC (for high and low capital costs, respectively). HCC has a high capital cost but relatively low operating costs, while LCC has a low capital cost but higher operating costs because it uses more electricity. The costs of the units are shown below. Kim’s WACC is 7%. (a) Compute the PV of total cost (as a positive cost magnitude $) for HCC and LCC at 7%. (c) If the WACC rose to 15%, compute LCC’s PV of total cost ($).\n\nProblem 11-20 (NPV): A project has annual cash flows of $5,000 for the next 10 years and then $9,000 each year for the following 10 years. The IRR of this 20-year project is 8.52%. If the firm’s WACC is 8%, what is the project’s NPV?',
      givenTable: {
        headers: ['Unit', 'Year 0', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
        rows: [
          ['HCC', '-$600,000', '-$50,000', '-$50,000', '-$50,000', '-$50,000', '-$50,000'],
          ['LCC', '-$100,000', '-$175,000', '-$175,000', '-$175,000', '-$175,000', '-$175,000'],
        ],
      },
      parts: [
        { id: 'cb_p6_a', label: '11-14a: HCC PV of total cost @ 7%', unit: '$', expected: 805009.87, tolerance: 25, decimals: 2 },
        { id: 'cb_p6_b', label: '11-14a: LCC PV of total cost @ 7%', unit: '$', expected: 817534.55, tolerance: 25, decimals: 2 },
        { id: 'cb_p6_c', label: '11-14c: LCC PV of total cost @ 15%', unit: '$', expected: 686627.14, tolerance: 25, decimals: 2 },
        { id: 'cb_p6_d', label: '11-20: Project NPV @ 8% WACC', unit: '$', expected: 2698.89, tolerance: 15, decimals: 2 },
      ],
      hints: [
        '11-14: Lower PV of cost wins! At 7%, HCC ($805k < $817.5k) wins; at 15%, LCC ($686.6k < $767.6k) wins.',
        '11-20: Since IRR = 8.52%, PV of all inflows @ 8.52% = Initial Cost CF_0 = 5k×PVIFA(8.52%,10) + 9k×PVIFA(8.52%,10)/1.0852^10 = $58,417.50. Then compute PV @ 8.0% minus $58,417.50!',
      ],
      manualFormula: 'Cost_0 = PV(Inflows @ IRR); NPV = PV(Inflows @ WACC) − Cost_0',
      solutionSteps: [
        {
          label: '11-14a: HCC PV of Total Cost at 7% ($)',
          detail: 'PVIFA(7%, 5) = (1 - 1.07^-5)/0.07 = 4.100197. Add Year-0 capital cost ($600,000) to PV of operating costs: 50,000 × 4.100197 = $205,009.87 → Total PV cost = $805,009.87.',
          formulaLatex: '|PV_{\\text{HCC},7\\%}| = 600{,}000 + 50{,}000(4.100197) = \\$805{,}009.87',
          result: '$805,009.87',
        },
        {
          label: '11-14a: LCC PV of Total Cost at 7% ($)',
          detail: 'Using PVIFA(7%, 5) = 4.100197: add Year-0 capital cost ($100,000) to PV of operating costs: 175,000 × 4.100197 = $717,534.55 → Total PV cost = $817,534.55 (at 7%, HCC wins since $805,010 < $817,535!).',
          formulaLatex: '|PV_{\\text{LCC},7\\%}| = 100{,}000 + 175{,}000(4.100197) = \\$817{,}534.55',
          result: '$817,534.55',
        },
        {
          label: '11-14c: LCC PV of Total Cost at 15% ($)',
          detail: 'PVIFA(15%, 5) = (1 - 1.15^-5)/0.15 = 3.352155. Total PV cost = 100,000 + 175,000(3.352155) = 100,000 + 586,627.14 = $686,627.14 (now beats HCC’s 600,000 + 50,000(3.352155) = $767,607.75!).',
          formulaLatex: '|PV_{\\text{LCC},15\\%}| = 100{,}000 + 175{,}000(3.352155) = \\$686{,}627.14',
          result: '$686,627.14',
        },
        {
          label: '11-20: Recover Initial Cost From IRR (8.52%), Then Compute NPV at 8%',
          detail: 'Since NPV = 0 at IRR = 8.52%, Cost_0 = PV(Inflows @ 8.52%): PVIFA(8.52%, 10) = 6.55551 → Cost_0 = 5,000(6.55551) + 9,000(6.55551)/1.0852^10 = 32,777.53 + 26,046.59 = $58,824.11. At 8% WACC: PVIFA(8%, 10) = 6.71008 → PV(Inflows @ 8%) = 5,000(6.71008) + 9,000(6.71008)/1.08^10 = 33,550.41 + 27,972.59 = $61,523.00 → NPV = 61,523.00 - 58,824.11 = $2,698.89.',
          formulaLatex: '\\text{NPV}_{8\\%} = \\$61{,}523.00 - \\$58{,}824.11 = \\$2{,}698.89',
          result: '$2,698.89',
        },
      ],
    },
    {
      id: 'cb_p7',
      title: 'Full Five-Metric Evaluation + Crossover Rate (11-23)',
      sourceRef: 'Brigham & Houston 15e, Ch. 11 · Problem 11-23',
      difficulty: 'Exam Level',
      marks: 18,
      prompt:
        'Problem 11-23 (Capital Budgeting Criteria): Your division is considering two projects. Its WACC is 10%, and the projects’ after-tax cash flows (in millions of dollars) would be as shown in the table below.\na. Calculate Project A’s NPV, IRR, MIRR, regular payback, and discounted payback; also calculate Project B’s NPV at 10% and the crossover rate between A and B.',
      givenTable: {
        headers: ['Project', 'Year 0', 'Year 1', 'Year 2', 'Year 3', 'Year 4'],
        rows: [
          ['Project A', '-$30', '$5', '$10', '$15', '$20'],
          ['Project B', '-$30', '$20', '$10', '$8', '$6'],
        ],
      },
      parts: [
        { id: 'cb_p7_a', label: 'Project A NPV @ 10% ($M)', unit: '$M', expected: 7.74, tolerance: 0.03, decimals: 2 },
        { id: 'cb_p7_b', label: 'Project A IRR', unit: '%', expected: 19.19, tolerance: 0.08, decimals: 2 },
        { id: 'cb_p7_c', label: 'Project A MIRR', unit: '%', expected: 16.50, tolerance: 0.08, decimals: 2 },
        { id: 'cb_p7_d', label: 'Project A Regular Payback', unit: 'yrs', expected: 3.00, tolerance: 0.03, decimals: 2 },
        { id: 'cb_p7_e', label: 'Project A Discounted Payback', unit: 'yrs', expected: 3.43, tolerance: 0.04, decimals: 2 },
        { id: 'cb_p7_f', label: 'Project B NPV @ 10% ($M)', unit: '$M', expected: 6.55, tolerance: 0.03, decimals: 2 },
        { id: 'cb_p7_g', label: 'Crossover Rate IRR(A − B)', unit: '%', expected: 13.53, tolerance: 0.08, decimals: 2 },
      ],
      hints: [
        'MIRR_A: Terminal Value @ 10% = 5(1.1)^3 + 10(1.1)^2 + 15(1.1) + 20 = $55.255M → (55.255/30)^(1/4) − 1.',
        'Crossover Rate = IRR of ΔCF = A − B = [0, −15, 0, +7, +14]. Note 15 = 7/(1+r)^2 + 14/(1+r)^3!',
      ],
      manualFormula: 'MIRR = (TV / Cost)^(1/4) − 1; Crossover solves NPV_A = NPV_B',
      solutionSteps: [
        {
          label: 'Project A NPV at 10% ($M)',
          detail: 'Discount Project A inflows at 10%: 5/1.10 = $4.5455M; 10/1.10^2 = $8.2645M; 15/1.10^3 = $11.2697M; 20/1.10^4 = $13.6603M. Sum = $37.7400M; subtract $30M outlay = $7.74M.',
          formulaLatex: '\\text{NPV}_A = -30 + \\frac{5}{1.10} + \\frac{10}{1.10^2} + \\frac{15}{1.10^3} + \\frac{20}{1.10^4} = \\$7.74\\text{M}',
          result: '$7.74M',
        },
        {
          label: 'Project A IRR (%)',
          detail: 'Test r_1 = 19%: NPV_A(19%) = +$0.1379M. Test r_2 = 20%: NPV_A(20%) = -$0.5633M. Interpolate: 19% + 0.1379/(0.1379 + 0.5633) = 19.20% (exact = 19.19%).',
          formulaLatex: '\\text{IRR}_A \\approx 19\\% + 1\\%\\left(\\frac{0.1379}{0.1379 - (-0.5633)}\\right) = 19.20\\% \\;\\;(\\text{exact } 19.19\\%)',
          result: '19.19%',
        },
        {
          label: 'Project A MIRR at 10% (%)',
          detail: 'Compound all positive inflows forward to Year 4 at 10%: TV_A = 5(1.10)^3 + 10(1.10)^2 + 15(1.10)^1 + 20 = 6.655 + 12.100 + 16.500 + 20 = $55.255M. Solve (55.255 / 30)^(1/4) - 1 = 16.50%.',
          formulaLatex: '\\text{MIRR}_A = \\left(\\frac{55.255}{30}\\right)^{1/4} - 1 = 16.50\\%',
          result: '16.50%',
        },
        {
          label: 'Project A Regular Payback (yrs)',
          detail: 'Cumulative undiscounted cash flows: Yr 0 = -$30M; Yr 1 = -$25M (+$5M); Yr 2 = -$15M (+$10M); Yr 3 = $0 (+$15M). Initial $30M is recovered exactly at the end of Year 3.',
          formulaLatex: 'PB_A = 3.00\\text{ yrs} \\quad (5 + 10 + 15 = \\$30\\text{M})',
          result: '3.00 yrs',
        },
        {
          label: 'Project A Discounted Payback at 10% (yrs)',
          detail: 'Cumulative PV of inflows at Yr 3 = 4.5455 + 8.2645 + 11.2697 = $24.0797M, leaving $30 - $24.0797 = $5.9203M to recover out of Year 4 PV ($13.6603M).',
          formulaLatex: 'DPB_A = 3 + \\frac{5.9203}{13.6603} = 3.43\\text{ yrs}',
          result: '3.43 yrs',
        },
        {
          label: 'Project B NPV at 10% ($M)',
          detail: 'Discount Project B inflows at 10%: 20/1.10 = $18.1818M; 10/1.10^2 = $8.2645M; 8/1.10^3 = $6.0105M; 6/1.10^4 = $4.0981M. Sum = $36.5549M; subtract $30M = $6.55M (< $7.74M, choose A!).',
          formulaLatex: '\\text{NPV}_B = -30 + \\frac{20}{1.10} + \\frac{10}{1.10^2} + \\frac{8}{1.10^3} + \\frac{6}{1.10^4} = \\$6.55\\text{M}',
          result: '$6.55M',
        },
        {
          label: 'Crossover Rate IRR(A − B) (%)',
          detail: 'ΔCF(A - B) = [0, -15, 0, +7, +14]. Test 13%: NPV(ΔCF) = +$0.1635M; test 14%: -$0.1440M. Interpolate: 13% + 0.1635/(0.1635 + 0.1440) = 13.53%. Below 13.53% (like 10%), A wins on NPV.',
          formulaLatex: 'r_{\\text{cross}} \\approx 13\\% + 1\\%\\left(\\frac{0.1635}{0.1635 - (-0.1440)}\\right) = 13.53\\%',
          result: '13.53%',
        },
      ],
    },
    {
      id: 'cb_p9',
      title: 'Store Lease Renegotiation NPV, Breakeven Rent & Crossover APR',
      sourceRef: 'Brigham & Houston 15e, Ch. 11 · Problem 11-18 (App. B Verified)',
      difficulty: 'Challenge',
      marks: 18,
      prompt:
        'Problem 11-18 (NPV and IRR): A store has 5 years remaining on its lease in a mall. Rent is $2,000 per month, 60 payments remain, and the next payment is due in 1 month. The mall’s owner plans to sell the property in a year and wants rent at that time to be high so that the property will appear more valuable. Therefore, the store has been offered a "great deal" (owner’s words) on a new 5-year lease. The new lease calls for no rent for 9 months, then payments of $2,600 per month for the next 51 months. The lease cannot be broken, and the store’s WACC is 12% (or 1% per month).\na. Compare the PV of total lease cost magnitudes |PV_old| and |PV_new| to determine if the new lease should be accepted. (Hint: Make sure you use 1% per month.)\nb. If the store owner decided to bargain with the mall’s owner over the new lease payment, what new lease payment would make the store owner indifferent between the new and old leases? (Hint: Find FV of the old lease’s original cost at t = 9; then treat this as the PV of a 51-period annuity whose payments represent the rent during months 10 to 60.)\nc. The store owner is not sure of the 12% WACC—it could be higher or lower. At what nominal WACC would the store owner be indifferent between the two leases? (Hint: Calculate the differences between the two payment streams; then find its IRR.)',
      parts: [
        { id: 'cb_p9_a', label: '11-18a: Old lease PV cost magnitude ($)', unit: '$', expected: 89910.08, tolerance: 25, decimals: 2 },
        { id: 'cb_p9_b', label: '11-18a: New lease PV cost magnitude ($)', unit: '$', expected: 94611.45, tolerance: 25, decimals: 2 },
        { id: 'cb_p9_c', label: '11-18b: Indifference Months 10–60 rent ($)', unit: '$', expected: 2470.80, tolerance: 2, decimals: 2 },
        { id: 'cb_p9_d', label: '11-18c: Indifference nominal annual WACC', unit: '%', expected: 22.94, tolerance: 0.2, decimals: 2 },
      ],
      hints: [
        '11-18a: PV_old = 2,000 × PVIFA(1%, 60) = 2,000 × 44.95504. For new lease: discount 51-mo annuity at 1% to t = 9 ($2,600 × 39.79814 = $103,475.15), then discount 9 months back by 1.01^9!',
        '11-18b: Compound old PV $89,910.08 forward 9 months (× 1.01^9 = $98,333.33), then divide by PVIFA(1%, 51) = 39.79814!',
        '11-18c: ΔCF = [+2,000 for Months 1..9, −600 for Months 10..60] → solve monthly IRR (1.9117%) × 12 = 22.94%!',
      ],
      manualFormula: 'PMT_indiff = [PV_old(1.01)^9] / PVIFA(1%, 51); APR_cross = 12 × IRR(ΔCF)',
      solutionSteps: [
        {
          label: '11-18a: Old Lease PV Cost Magnitude at 1%/mo ($)',
          detail: 'Monthly rate = 12% / 12 = 1% per month for 60 months. PVIFA(1%, 60) = (1 - 1.01^-60)/0.01 = 44.955038. Multiply by $2,000/mo = $89,910.08.',
          formulaLatex: '|PV_{\\text{old}}| = 2{,}000\\left[\\frac{1 - 1.01^{-60}}{0.01}\\right] = 2{,}000(44.955038) = \\$89{,}910.08',
          result: '$89,910.08',
        },
        {
          label: '11-18a: New Lease PV Cost Magnitude at 1%/mo ($)',
          detail: 'PVIFA(1%, 51) = (1 - 1.01^-51)/0.01 = 39.798136. Value at t = 9 of 51 payments of $2,600 = 2,600 × 39.798136 = $103,475.15. Discount 9 months back to t = 0: 103,475.15 / 1.01^9 = $94,611.45 (> $89,910.08, reject new lease!).',
          formulaLatex: '|PV_{\\text{new}}| = \\frac{2{,}600(39.798136)}{1.01^9} = \\frac{103{,}475.15}{1.093685} = \\$94{,}611.45',
          result: '$94,611.45',
        },
        {
          label: '11-18b: Indifference Months 10–60 Monthly Rent ($)',
          detail: 'Compound old lease PV ($89,910.08) forward 9 months to t = 9: FV_9 = 89,910.08 × 1.01^9 = $98,333.33. Divide by PVIFA(1%, 51) = 39.798136 → PMT_indiff = 98,333.33 / 39.798136 = $2,470.80/mo.',
          formulaLatex: 'PMT_{\\text{indiff}} = \\frac{89{,}910.08(1.01)^9}{39.798136} = \\frac{98{,}333.33}{39.798136} = \\$2{,}470.80',
          result: '$2,470.80',
        },
        {
          label: '11-18c: Indifference Nominal Annual WACC (%)',
          detail: 'Incremental cash flows (Old - New) = +$2,000/mo in Months 1–9 and -$600/mo in Months 10–60. Setting NPV(ΔCF) = 0 yields monthly IRR = 1.9113% (≈ 1.9117%). Annualize: APR = 12 × 1.9113% = 22.94%.',
          formulaLatex: '\\text{APR}_{\\text{crossover}} = 12 \\times r_{\\text{mo}} = 12 \\times 1.9113\\% = 22.94\\%',
          result: '22.94%',
        },
      ],
    },
    {
      id: 'cb_p10',
      title: 'Non-Normal World’s Fair Pavilion (11-24i), Oil Timing (11-15) & Reverse MIRR (11-21)',
      sourceRef: 'Brigham & Houston 15e, Ch. 11 · Problems 11-24(i), 11-15 & 11-21',
      difficulty: 'Challenge',
      marks: 20,
      prompt:
        'Problem 11-24(i) (World’s Fair Pavilion): As a separate project (Project P), Allied is considering sponsoring a pavilion at the upcoming World’s Fair. The pavilion would cost $800,000 ($0.8M), and it is expected to result in $5 million of incremental cash inflows during its 1 year of operation. However, it would then take another year, and $5 million of costs, to demolish the site and return it to its original condition. The project is estimated to be of average risk, so its WACC is 10%. What is Project P’s NPV ($M), its two IRRs (%), and its MIRR (%)?\n\nProblem 11-15 (NPV Profiles: Timing Differences): An oil-drilling company must choose between two mutually exclusive extraction projects, and each costs $12 million. Under Plan A, all the oil would be extracted in 1 year, producing a cash flow at t = 1 of $14.4 million. Under Plan B, cash flows would be $2.1 million per year for 20 years. The firm’s WACC is 12%. Compute Plan B’s NPV ($M) and the exact crossover rate (%) between Plans A and B.\n\nProblem 11-21 (MIRR): Project A costs $1,000, and its cash flows are the same in Years 1 through 10. Its IRR is 16%, and its WACC is 8%. What is the project’s MIRR?',
      parts: [
        { id: 'cb_p10_a', label: '11-24i: Project P NPV @ 10% ($M)', unit: '$M', expected: -0.39, tolerance: 0.02, decimals: 2 },
        { id: 'cb_p10_b', label: '11-24i: Project P Lower IRR (%)', unit: '%', expected: 25.00, tolerance: 0.1, decimals: 2 },
        { id: 'cb_p10_c', label: '11-24i: Project P Higher IRR (%)', unit: '%', expected: 400.00, tolerance: 0.5, decimals: 2 },
        { id: 'cb_p10_d', label: '11-24i: Project P MIRR @ 10%', unit: '%', expected: 5.60, tolerance: 0.08, decimals: 2 },
        { id: 'cb_p10_e', label: '11-15: Plan B NPV @ 12% ($M)', unit: '$M', expected: 3.69, tolerance: 0.05, decimals: 2 },
        { id: 'cb_p10_f', label: '11-15: Plans A & B Crossover Rate', unit: '%', expected: 16.07, tolerance: 0.15, decimals: 2 },
        { id: 'cb_p10_g', label: '11-21: 10-yr constant-annuity MIRR @ 8%', unit: '%', expected: 11.60, tolerance: 0.08, decimals: 2 },
      ],
      hints: [
        '11-24i: Quadratic −0.8x^2 + 5x − 5 = 0 gives x = 1/(1+IRR) = 0.80 (IRR=25%) and 0.20 (IRR=400%). For MIRR: PV_Costs = 0.8 + 5/1.1^2 = $4.9322M; TV = 5(1.1) = $5.50M!',
        '11-21: First recover PMT = 1,000 / PVIFA(16%, 10) = 1,000 / 4.83323 = $206.90 → TV = 206.90 × FVIFA(8%, 10) = $2,997.29 → (2,997.29/1,000)^(1/10) − 1.',
      ],
      manualFormula: 'MIRR_{24i} = (5.50 / 4.9322)^{0.5} − 1; PMT_{21} = 1,000 / PVIFA(16%, 10)',
      solutionSteps: [
        {
          label: '11-24i: Project P NPV at 10% WACC ($M)',
          detail: 'Discount Project P cash flows [-0.8, +5.0, -5.0] at 10%: -0.8 + 5/1.10 - 5/1.10^2 = -0.8 + 4.5455 - 4.1322 = -$0.3868M ≈ -$0.39M (Reject!).',
          formulaLatex: '\\text{NPV}_P = -0.8 + \\frac{5}{1.10} - \\frac{5}{1.10^2} = -\\$0.39\\text{M}',
          result: '-$0.39M',
        },
        {
          label: '11-24i: Project P Lower IRR (%)',
          detail: 'Set -0.8 + 5x - 5x^2 = 0 where x = 1/(1+IRR). Dividing by -5 gives x^2 - x + 0.16 = (x - 0.80)(x - 0.20) = 0. Root x_1 = 0.80 → IRR_1 = 1/0.80 - 1 = 25.00%.',
          formulaLatex: 'x_1 = 0.80 \\implies \\text{IRR}_1 = \\frac{1}{0.80} - 1 = 25.00\\%',
          result: '25.00%',
        },
        {
          label: '11-24i: Project P Higher IRR (%)',
          detail: 'Second root from (x - 0.80)(x - 0.20) = 0 is x_2 = 0.20 → IRR_2 = 1/0.20 - 1 = 400.00%.',
          formulaLatex: 'x_2 = 0.20 \\implies \\text{IRR}_2 = \\frac{1}{0.20} - 1 = 400.00\\%',
          result: '400.00%',
        },
        {
          label: '11-24i: Project P MIRR at 10% (%)',
          detail: 'Discount both negative outflows (t = 0 and t = 2) at 10%: PV_Costs = 0.8 + 5/1.10^2 = 0.8 + 4.1322 = $4.9322M. Compound Year-1 inflow to Year 2: TV = 5(1.10)^1 = $5.50M. Solve (5.50 / 4.9322)^(1/2) - 1 = 5.60% (< 10%, confirms Reject!).',
          formulaLatex: '\\text{MIRR}_P = \\left(\\frac{5.50}{4.9322}\\right)^{1/2} - 1 = 5.60\\%',
          result: '5.60%',
        },
        {
          label: '11-15: Plan B NPV at 12% ($M)',
          detail: 'PVIFA(12%, 20) = (1 - 1.12^-20)/0.12 = 7.469444. NPV_B = -12 + 2.1(7.469444) = -12 + 15.6858 = $3.69M (> NPV_A = -12 + 14.4/1.12 = $0.86M).',
          formulaLatex: '\\text{NPV}_B = -12 + 2.1(7.469444) = \\$3.69\\text{M}',
          result: '$3.69M',
        },
        {
          label: '11-15: Plans A and B Crossover Rate (%)',
          detail: 'Incremental cash flows ΔCF(B - A) = [0, 2.1 - 14.4, +2.1 × 19] = [0, -12.3, +2.1 × 19]. At 16%: NPV(ΔCF) = +$0.037M; at 17%: -$0.489M. Interpolate: 16% + 0.037/(0.037 + 0.489) = 16.07%.',
          formulaLatex: 'r_{\\text{cross}} \\approx 16\\% + 1\\%\\left(\\frac{0.037}{0.037 - (-0.489)}\\right) = 16.07\\%',
          result: '16.07%',
        },
        {
          label: '11-21: 10-Year Constant-Annuity MIRR at 8% (%)',
          detail: 'First recover the annual cash inflow from IRR = 16%: PVIFA(16%, 10) = 4.833227 → PMT = 1,000 / 4.833227 = $206.90. Compound that 10-yr annuity at WACC = 8%: FVIFA(8%, 10) = 14.486562 → TV = 206.90 × 14.486562 = $2,997.29. Solve (2,997.29 / 1,000)^(1/10) - 1 = 11.60%.',
          formulaLatex: 'PMT = \\frac{1{,}000}{4.833227} = 206.90 \\implies \\text{MIRR} = \\left(\\frac{206.90(14.486562)}{1{,}000}\\right)^{1/10} - 1 = 11.60\\%',
          result: '11.60%',
        },
      ],
    },
    {
      id: 'cb_p11',
      title: 'Problem 11-9 · Electric Utility Pollution Mitigation NPV',
      sourceRef: 'Brigham & Houston 15e, Ch. 11 · Problem 11-9',
      difficulty: 'Exam Level',
      marks: 8,
      prompt:
        'Problem 11-9 (Ethical Considerations): An electric utility is considering a new power plant in northern Arizona (WACC = 17%). Without mitigation, the plant costs $240M and yields $80M/yr for 5 years. Spending an additional $40M at Year 0 ($280M total) to mitigate air pollution increases annual inflows to $84M for 5 years. Compute (a) NPV without mitigation ($M), (b) NPV with mitigation ($M), and (c) IRR with mitigation (%).',
      parts: [
        { id: 'cb_p11_nomit', label: 'a. Plant NPV without mitigation @ 17% ($M)', unit: '$M', expected: 15.95, tolerance: 0.1, decimals: 2 },
        { id: 'cb_p11_f', label: 'b. Plant NPV with mitigation @ 17% ($M)', unit: '$M', expected: -11.25, tolerance: 0.1, decimals: 2 },
        { id: 'cb_p11_irr', label: 'c. Plant IRR with mitigation (%)', unit: '%', expected: 15.24, tolerance: 0.15, decimals: 2 },
      ],
      hints: [
        'PVIFA(17%, 5) = (1 − 1.17^−5)/0.17 = 3.199346.',
        'Without mitigation: −240 + 80(3.199346). With mitigation: −280 + 84(3.199346).',
      ],
      manualFormula: 'NPV = −Cost + PMT × PVIFA(17%, 5)',
      solutionSteps: [
        {
          label: 'a. NPV Without Mitigation at 17% ($M)',
          detail: 'PVIFA(17%, 5) = 3.199346 → −240 + 80(3.199346) = −240 + 255.95 = +$15.95M.',
          formulaLatex: '\\text{NPV}_{\\text{no mit}} = -240 + 80(3.199346) = \\$15.95\\text{M}',
          result: '$15.95M',
        },
        {
          label: 'b. NPV With Mitigation at 17% ($M)',
          detail: 'Spending $40M extra adds $4M/yr: −280 + 84(3.199346) = −280 + 268.75 = −$11.25M.',
          formulaLatex: '\\text{NPV}_{\\text{mit}} = -280 + 84(3.199346) = -\\$11.25\\text{M}',
          result: '-$11.25M',
        },
        {
          label: 'c. IRR With Mitigation (%)',
          detail: 'Target PVIFA = 280 / 84 = 3.33333 → solves to IRR = 15.24% (< 17% WACC).',
          formulaLatex: '\\text{PVIFA}(r, 5) = \\frac{280}{84} = 3.3333 \\implies \\text{IRR} = 15.24\\%',
          result: '15.24%',
        },
      ],
    },
    {
      id: 'cb_p12',
      title: 'High-WACC Regime Flip (11-17d/g) & Profile Sensitivity Matrix (11-6)',
      sourceRef: 'Brigham & Houston 15e, Ch. 11 · Problems 11-17(d, g) & 11-6(a, b, c) Full',
      difficulty: 'Challenge',
      marks: 16,
      prompt:
        'Re-evaluate Problem 11-17’s mutually exclusive investments if the WACC was 18%: (d) Which project would be selected? (g) What is each project’s MIRR at a WACC of 18%?\n\nProblem 11-6 Full: Your division is considering Project A and Project B (cash flows in table below, crossover rate = 7.81%). Compute (a) both projects’ NPVs if WACC = 15% ($M).',
      givenTable: {
        headers: ['Problem / Project', 'Yr 0', 'Yr 1', 'Yr 2', 'Yr 3', 'Yr 4', 'Yr 5', 'Yr 6', 'Yr 7'],
        rows: [
          ['11-17 Project A ($)', '-$300', '-$387', '-$193', '-$100', '$600', '$600', '$850', '-$180'],
          ['11-17 Project B ($)', '-$405', '$134', '$134', '$134', '$134', '$134', '$134', '$0'],
          ['11-6 Project A ($M)', '-$25', '$5', '$10', '$17', '—', '—', '—', '—'],
          ['11-6 Project B ($M)', '-$20', '$10', '$9', '$6', '—', '—', '—', '—'],
        ],
      },
      parts: [
        { id: 'cb_p12_a', label: '11-17d: Project A NPV @ 18% WACC ($)', unit: '$', expected: 2.66, tolerance: 0.3, decimals: 2 },
        { id: 'cb_p12_b', label: '11-17d: Project B NPV @ 18% WACC ($)', unit: '$', expected: 63.68, tolerance: 0.3, decimals: 2 },
        { id: 'cb_p12_c', label: '11-17g: Project A MIRR @ 18% WACC', unit: '%', expected: 18.05, tolerance: 0.1, decimals: 2 },
        { id: 'cb_p12_d', label: '11-17g: Project B 7-yr MIRR @ 18% WACC', unit: '%', expected: 20.49, tolerance: 0.1, decimals: 2 },
        { id: 'cb_p12_e', label: '11-6a: Project A NPV @ 15% ($M)', unit: '$M', expected: -1.91, tolerance: 0.05, decimals: 2 },
        { id: 'cb_p12_f', label: '11-6a: Project B NPV @ 15% ($M)', unit: '$M', expected: -0.55, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        '11-17 at 18%: Notice how long-dated Project A collapses from $240.64 (at 11%) down to $2.66 (at 18%), so Project B ($63.68) takes the lead!',
        '11-17g: At 18%, PV_Costs_A = $843.25, TV_A = $2,693.10; PV_Costs_B = $405, TV_B (t=7) = $1,492.42.',
      ],
      manualFormula: 'Long-term CFs suffer steeper PV drop as WACC rises above crossover',
      solutionSteps: [
        {
          label: '11-17d: Project A NPV at 18% WACC ($)',
          detail: 'Discount Project A cash flows at 18%: -300 - 387/1.18 - 193/1.18^2 - 100/1.18^3 + 600/1.18^4 + 600/1.18^5 + 850/1.18^6 - 180/1.18^7 = -300 - 327.97 - 138.61 - 60.86 + 309.47 + 262.27 + 314.87 - 56.51 = $2.66.',
          formulaLatex: '\\text{NPV}_A(18\\%) = -300 - \\frac{387}{1.18} - \\cdots + \\frac{850}{1.18^6} - \\frac{180}{1.18^7} = \\$2.66',
          result: '$2.66',
        },
        {
          label: '11-17d: Project B NPV at 18% WACC ($)',
          detail: 'PVIFA(18%, 6) = (1 - 1.18^-6)/0.18 = 3.497603. NPV_B(18%) = -405 + 134(3.497603) = -405 + 468.68 = $63.68 (> $2.66, ranking flips to B above the 14.53% crossover!).',
          formulaLatex: '\\text{NPV}_B(18\\%) = -405 + 134(3.497603) = \\$63.68',
          result: '$63.68',
        },
        {
          label: '11-17g: Project A MIRR at 18% WACC (%)',
          detail: 'At 18%, discount all outflows (t = 0, 1, 2, 3, 7): PV_Costs_A = 300 + 327.97 + 138.61 + 60.86 + 56.51 = $883.95. Compound positive inflows (t = 4, 5, 6) to t = 7: TV_A = 600(1.18)^3 + 600(1.18)^2 + 850(1.18)^1 = 985.82 + 835.44 + 1,003.00 = $2,824.26.',
          formulaLatex: '\\text{MIRR}_A(18\\%) = \\left(\\frac{2{,}824.26}{883.95}\\right)^{1/7} - 1 = 18.05\\%',
          result: '18.05%',
        },
        {
          label: '11-17g: Project B 7-Year MIRR at 18% WACC (%)',
          detail: 'PV_Costs_B = $405. Compound all 6 inflows ($134 at t = 1..6) to t = 7 at 18%: TV_B = 134(1.18^6 + 1.18^5 + 1.18^4 + 1.18^3 + 1.18^2 + 1.18) = 134(11.141522) = $1,492.96.',
          formulaLatex: '\\text{MIRR}_B(18\\%) = \\left(\\frac{1{,}492.96}{405}\\right)^{1/7} - 1 = 20.49\\%',
          result: '20.49%',
        },
        {
          label: '11-6a: Project A NPV at 15% ($M)',
          detail: 'Discount Project A inflows at 15% (> IRR_A = 11.10%): -25 + 5/1.15 + 10/1.15^2 + 17/1.15^3 = -25 + 4.3478 + 7.5614 + 11.1778 = -$1.91M (Reject!).',
          formulaLatex: '\\text{NPV}_A(15\\%) = -25 + \\frac{5}{1.15} + \\frac{10}{1.15^2} + \\frac{17}{1.15^3} = -\\$1.91\\text{M}',
          result: '-$1.91M',
        },
        {
          label: '11-6a: Project B NPV at 15% ($M)',
          detail: 'Discount Project B inflows at 15% (> IRR_B = 13.18%): -20 + 10/1.15 + 9/1.15^2 + 6/1.15^3 = -20 + 8.6957 + 6.8053 + 3.9451 = -$0.55M (Reject!).',
          formulaLatex: '\\text{NPV}_B(15\\%) = -20 + \\frac{10}{1.15} + \\frac{9}{1.15^2} + \\frac{6}{1.15^3} = -\\$0.55\\text{M}',
          result: '-$0.55M',
        },
      ],
    },
  ],
};
