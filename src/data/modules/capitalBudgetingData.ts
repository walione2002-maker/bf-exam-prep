import type { ModuleSectionContent } from '../../types';

export const capitalBudgetingData: ModuleSectionContent = {
  id: 'capital-budgeting',
  overview:
    'Capital Budgeting & Unequal Project Lives (Brigham & Houston 15e · Chapter 11 & Section 12-7) teaches the 5 core project evaluation tools tested on the final exam—NPV, IRR, MIRR, Regular Payback, and Discounted Payback—plus how to resolve mutually exclusive conflicts via Crossover Rates and compare unequal-life repeatable projects using Replacement Chains and Equivalent Annual Annuities (EAA).',
  learningGoals: [
    'Compute Net Present Value (NPV) manually at WACC and explain why NPV is the single best measure of shareholder wealth creation.',
    'Compute Internal Rate of Return (IRR) via manual trial-and-error interpolation and diagnose non-normal cash flows that create multiple IRRs (Project M & Problem 11-19).',
    'Construct NPV Profiles, compute exact Crossover Rates (IRR of ΔCF = CF_A - CF_B), and resolve scale/timing ranking conflicts in favor of NPV.',
    'Compute Modified IRR (MIRR) discounting negative cash flows to t = 0 and compounding positive cash flows to Terminal Value at WACC, calculate Regular & Discounted Payback, and apply Sec. 12-7 Replacement Chain & EAA for unequal lives.',
  ],
  analogy: {
    title: 'Two Ways to Buy a Food Truck: Today’s Profit vs. Growth Speedometer',
    headline: 'NPV counts exact spendable profit in today’s dollars; IRR only reads the percentage speed.',
    paragraphs: [
      'Imagine a $100 lemonade stand doubling your money to $200 in 1 year (100% IRR, $82 NPV) versus a $1,000,000 downtown store earning 25% IRR ($136k NPV). A naive IRR filter picks the tiny lemonade stand and leaves tens of thousands of real dollars on the table!',
      'Meanwhile, NPV acts like an accountant translating every future cash inflow and outflow into TODAY’S cash profit after paying your investors’ required WACC. Because capital budgeting’s sole purpose is maximizing total stock value, larger positive NPV ALWAYS wins mutually exclusive battles.',
    ],
    takeaway:
      'Independent normal projects: NPV, IRR, and MIRR agree. Mutually exclusive projects: NPV ALWAYS wins (MIRR fixes reinvestment rate & multiple IRRs, yet NPV wins scale conflicts too; unequal repeatable lives require Replacement Chain or EAA).',
  },
  keyFormulas: [
    {
      label: 'Net Present Value (Eq. 11.1) & IRR Definition (Eq. 11.2)',
      latex: '\\text{NPV} = \\sum_{t=0}^N \\frac{CF_t}{(1 + \\text{WACC})^t}, \\qquad \\sum_{t=0}^N \\frac{CF_t}{(1 + \\text{IRR})^t} = 0',
      note: 'NPV assumes inflows reinvest at WACC; IRR assumes inflows reinvest at IRR',
    },
    {
      label: 'Modified IRR (Eq. 11.2a — Same Formula as Ch 5 Lump-Sum Rate I)',
      latex: '\\text{MIRR} = \\left(\\frac{\\text{TV}}{\\text{PV}_{\\text{Costs}}}\\right)^{1/N} - 1, \\quad \\text{TV} = \\sum_{t=0}^N CIF_t(1+\\text{WACC})^{N-t}, \\quad \\text{PV}_{\\text{Costs}} = \\sum_{t=0}^N \\frac{|COF_t|}{(1+\\text{WACC})^t}',
      note: 'Notice MIRR is literally Ch 5 I = (FV/PV)^(1/N) − 1 applied to total outflows & inflows!',
    },
    {
      label: 'Crossover Rate & Linear Interpolation',
      latex: '\\sum_{t=0}^N \\frac{CF_{A,t} - CF_{B,t}}{(1 + r_{\\text{cross}})^t} = 0 \\qquad r \\approx r_1 + (r_2 - r_1)\\frac{\\text{NPV}_1}{\\text{NPV}_1 - \\text{NPV}_2}',
      note: 'Same bracketing interpolation used for Manual Bond YTM in Ch 10',
    },
    {
      label: 'Equivalent Annual Annuity (Sec. 12-7 — Same as Ch 5 Loan PMT)',
      latex: '\\text{EAA} = \\frac{\\text{NPV}_{1\\text{-cycle}}}{\\text{PVIFA}(\\text{WACC}, n)} = \\frac{\\text{NPV}_{1\\text{-cycle}}}{\\left[\\frac{1 - (1 + \\text{WACC})^{-n}}{\\text{WACC}}\\right]}',
      note: 'Identical to Ch 5 Loan PMT = Loan / PVIFA(r, n); use Chain if replacement cost inflates',
    },
  ],
  mentalModelTitle: '15e Chapter 11 Decision Rules & Sec. 12-7 Unequal-Life Architecture',
  mentalModelPoints: [
    {
      title: '1. Five Core Chapter 11 Criteria (Why NPV Leads)',
      detail:
        'Brigham & Houston 15e Chapter 11 centers on 5 methods: NPV, IRR, MIRR, Regular Payback, and Discounted Payback (Profitability Index is footnoted out of main decision tables). NPV assumes reinvestment at the realistic WACC (opportunity cost of capital), whereas IRR assumes cash flows reinvest at IRR itself.',
    },
    {
      title: '2. Sign Changes & Multiple IRRs (Descartes’ Rule)',
      detail:
        'Normal cash flows have ONLY 1 sign change ([-, +, +, ...]) and 1 unique IRR. Non-normal projects with a late decommissioning outflow (Project M: [-1.6, +10, -10] → 25% & 400%, or Strip Mine 11-19: [-2, +13, -12] → 11.4% & 438.6%) exhibit 2+ IRRs! Switch immediately to NPV or MIRR.',
    },
    {
      title: '3. Sec. 12-7 Unequal Repeatable Lives: Replacement Chain vs. EAA',
      detail:
        'Never compare a 2-year project’s raw NPV against a 4-year repeatable project directly! Repeat the 2-year project at t = 2 (Replacement Chain) or convert each cycle’s NPV into its Equivalent Annual Annuity (EAA). Exception: if replacement equipment cost changes over time (Problem 12-15), ONLY Replacement Chain gives the right answer.',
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
        { symbol: 'CF_t', meaning: 'Expected after-tax incremental cash flow in Year t (CF_0 usually negative)' },
        { symbol: 'WACC', meaning: 'Project risk-adjusted Weighted Average Cost of Capital' },
      ],
      deepExplanation: [
        'Because NPV converts every future cash flow to present dollars using the firm’s true opportunity cost of capital (WACC), positive NPV directly increases the market value of common stock by that exact dollar amount.',
        'When evaluating mutually exclusive projects whose NPVs were already computed using their individual risk-adjusted hurdle rates (15e Q 11-8), always select the higher NPV without double-penalizing risk.',
      ],
      walkthrough: {
        title: 'Franchise Projects S & L at 10% WACC',
        sourceRef: 'Brigham & Houston 15e · Ch 11 Table 11.1',
        scenario:
          'Projects S and L each cost $1,000 at t = 0, face WACC = 10%, and generate Year 1–4 cash inflows: Project S = [$500, $400, $300, $100]; Project L = [$100, $300, $400, $675]. Compute NPV_S and NPV_L manually.',
        steps: [
          {
            label: 'Step 1: Discount Project S (Short-Term Heavy) at 10%',
            detail: '454.55 + 330.58 + 225.39 + 68.30 - 1,000 = $78.82.',
            formulaLatex: '\\text{NPV}_S = -1000 + \\frac{500}{1.1} + \\frac{400}{1.1^2} + \\frac{300}{1.1^3} + \\frac{100}{1.1^4} = \\$78.82',
          },
          {
            label: 'Step 2: Discount Project L (Long-Term Heavy) at 10%',
            detail: '90.91 + 247.93 + 300.53 + 461.03 - 1,000 = $100.40.',
            formulaLatex: '\\text{NPV}_L = -1000 + \\frac{100}{1.1} + \\frac{300}{1.1^2} + \\frac{400}{1.1^3} + \\frac{675}{1.1^4} = \\$100.40',
          },
        ],
        finalAnswer: 'Independent: Accept Both S & L · Mutually Exclusive: Choose Project L ($100.40 > $78.82)',
      },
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
        numerical: {
          id: 'cb_c1_num',
          title: 'Problems 11-1 & 11-6(a) · Manual NPV & Discount-Rate Sensitivity',
          sourceRef: '15e Problems 11-1 & 11-6(a) (App. B Verified)',
          difficulty: 'Core',
          marks: 7,
          prompt:
            'Part A (11-1): Project L costs $65,000 at t = 0, pays $12,000 per year for 9 years, and has WACC = 9%. Compute its NPV ($).\nPart B (11-6a): Project A = [-$25M, $5M, $10M, $17M] and Project B = [-$20M, $10M, $9M, $6M]. Find (b1) NPV_A at 5% WACC ($M) and (b2) NPV_B at 10% WACC ($M).',
          parts: [
            { id: 'npv111', label: 'A. Project L NPV at 9% ($)', unit: '$', expected: 6942.96, tolerance: 5.0, decimals: 2 },
            { id: 'npv_a5', label: 'B1. Project A NPV at 5% ($M)', unit: '$', expected: 3.52, tolerance: 0.05, decimals: 2 },
            { id: 'npv_b10', label: 'B2. Project B NPV at 10% ($M)', unit: '$', expected: 1.04, tolerance: 0.05, decimals: 2 },
          ],
          hints: [
            '11-1 uses ordinary annuity factor: [1 - 1/1.09^9]/0.09 = 5.995247.',
            '11-6a: compute sum CF_t / (1+r)^t directly by hand!',
          ],
          solutionSteps: [
            {
              label: 'Part A (11-1): Annuity NPV',
              detail: 'PVIFA(9%, 9) = (1 - 1.09^-9)/0.09 = 5.995247. PV inflows = 12,000 × 5.995247 = $71,942.96.',
              formulaLatex: '\\text{NPV} = \\$71,942.96 - \\$65,000 = \\$6,942.96',
            },
            {
              label: 'Part B (11-6a): Irregular Cash Flow Discounting',
              detail: 'A@5%: 5/1.05 + 10/1.05^2 + 17/1.05^3 - 25 = 4.762 + 9.070 + 14.685 - 25 = $3.52M. B@10%: 10/1.1 + 9/1.21 + 6/1.331 - 20 = 9.091 + 7.438 + 4.508 - 20 = $1.04M.',
              formulaLatex: '\\text{NPV}_A(5\\%) = \\$3.52\\text{M}, \\qquad \\text{NPV}_B(10\\%) = \\$1.04\\text{M}',
            },
          ],
        },
      },
    },
    {
      id: 'cb-c2',
      number: '02',
      title: 'Internal Rate of Return (IRR) & Multiple IRRs (Sec. 11-3 & 11-4)',
      subtitle: 'Manual bracketing interpolation and diagnosing non-normal cash flows.',
      intuition: [
        'IRR is the exact discount rate where a project breaks even (NPV = 0)—conceptually identical to Yield to Maturity on a bond! Without a financial calculator on paper exams, solve IRR manually by trying two round rates: one giving a small positive NPV (r_low) and one giving a small negative NPV (r_high), then interpolating linearly.',
        'Beware of Section 11-4’s Multiple-IRR Trap: every time a project’s cash flows flip sign (e.g., [-, +, -]), Descartes’ Rule allows another real IRR. In Project M ([-$1.6M, +$10M, -$10M]), BOTH 25% and 400% yield exact NPV = 0! Never rely on IRR when future cash outflows occur—use NPV or MIRR.',
      ],
      formulaLatex: '\\sum_{t=0}^N \\frac{CF_t}{(1 + \\text{IRR})^t} = 0',
      formulaNote: 'Brigham & Houston 15e Equation 11.2 (Independent normal rule: accept if IRR > WACC)',
      symbolLegend: [
        { symbol: 'IRR', meaning: 'Discount rate forcing project Net Present Value to exact $0' },
        { symbol: 'r_low, r_high', meaning: 'Bracketing trial rates yielding NPV_1 > 0 and NPV_2 < 0 for interpolation' },
      ],
      deepExplanation: [
        'For normal independent projects (1 initial outflow followed by inflows), NPV slopes smoothly downward so NPV > 0 whenever IRR > WACC—producing identical accept/reject calls as NPV.',
        'However, IRR relies mathematically on reinvesting intermediate inflows at IRR itself rather than WACC, and non-normal cash flows with land-reclamation outflows at t = N yield multiple real roots where standard IRR rules break down.',
      ],
      walkthrough: {
        title: 'Proof of Multiple IRRs on Non-Normal Project M',
        sourceRef: 'Brigham & Houston 15e · Section 11-4 (Figure 11.1)',
        scenario:
          'Strip-mine Project M has cash flows [-$1.6M, +$10M, -$10M]. Prove algebraically that BOTH 25% and 400% are exact IRRs, and show what happens at WACC = 10% vs. WACC = 100%.',
        steps: [
          {
            label: 'Step 1: Factor the Quadratic in x = 1 / (1 + IRR)',
            detail: 'NPV = -1.6 + 10x - 10x^2 = 0 → divide by -10 → x^2 - x + 0.16 = (x - 0.80)(x - 0.20) = 0!',
            formulaLatex: 'x_1 = 0.80 \\implies \\text{IRR}_1 = \\frac{1}{0.80} - 1 = 25\\%, \\qquad x_2 = 0.20 \\implies \\text{IRR}_2 = \\frac{1}{0.20} - 1 = 400\\%',
          },
          {
            label: 'Step 2: Why Only NPV Tells the Truth',
            detail: 'At WACC = 10%: NPV = -1.6 + 9.09 - 8.26 = -$0.77M (REJECT!). Between 25% and 400% (say 100%): NPV = -1.6 + 5.0 - 2.5 = +$0.90M!',
            formulaLatex: '\\text{Accept ONLY if } 25\\% < \\text{WACC} < 400\\%',
          },
        ],
        finalAnswer: 'Project M has TWO IRRs (25% and 400%); at 10% WACC, NPV = -$0.77M (Reject)',
      },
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
        numerical: {
          id: 'cb_c2_num',
          title: 'Problems 11-2 & 11-19 · Manual Annuity IRR & Quadratic Dual IRRs',
          sourceRef: '15e Problems 11-2 & 11-19',
          difficulty: 'Exam Level',
          marks: 8,
          prompt:
            'Part A (11-2): Project L costs $65,000 and pays $12,000/yr for 9 years. Find its IRR (%) manually by bracketing 11% and 12%.\nPart B (11-19): A strip mine costs $2M at t = 0, pays +$13M at t = 1, and costs -$12M for land restoration at t = 2. Solve the quadratic NPV = 0 to find BOTH IRRs: (b1) lower IRR (%) and (b2) upper IRR (%).',
          parts: [
            { id: 'irr112', label: 'A. Project L IRR (%)', unit: '%', expected: 11.57, tolerance: 0.1, decimals: 2 },
            { id: 'irr19_lo', label: 'B1. Strip mine lower IRR (%)', unit: '%', expected: 11.4, tolerance: 0.15, decimals: 1 },
            { id: 'irr19_hi', label: 'B2. Strip mine upper IRR (%)', unit: '%', expected: 438.6, tolerance: 0.5, decimals: 1 },
          ],
          hints: [
            '11-2: Target PVIFA = 65,000 / 12,000 = 5.4167. Check r=11% (5.5370) and r=12% (5.3282), then interpolate!',
            '11-19: Let x = 1/(1+IRR). Solve 12x^2 - 13x + 2 = 0 with quadratic formula: x = [13 ± sqrt(169 - 96)] / 24 = (13 ± 8.544)/24.',
          ],
          solutionSteps: [
            {
              label: 'Part A (11-2): Linear Interpolation From Annuity Factors',
              detail: 'Target PVIFA = 5.4167. At 11%: 5.5370; at 12%: 5.3282. Fraction = (5.5370 - 5.4167)/(5.5370 - 5.3282) = 0.576 → ~11.58% (exact 11.57%).',
              formulaLatex: '\\text{IRR} \\approx 11\\% + \\frac{5.5370 - 5.4167}{5.5370 - 5.3282} = 11.58\\% \\;\\;(\\text{exact } 11.57\\%)',
            },
            {
              label: 'Part B (11-19): Exact Quadratic Formula for Dual IRRs',
              detail: 'x = (13 + 8.544)/24 = 0.89767 → IRR = 1/0.89767 - 1 = 11.40%. x = (13 - 8.544)/24 = 0.18567 → IRR = 1/0.18567 - 1 = 438.60%.',
              formulaLatex: '\\text{IRR}_1 = 11.4\\%, \\qquad \\text{IRR}_2 = 438.6\\%',
            },
          ],
        },
      },
    },
    {
      id: 'cb-c3',
      number: '03',
      title: 'NPV Profiles, Crossover Rate & Conflicts (Sec. 11-5)',
      subtitle: 'Finding the exact crossover rate where two mutually exclusive projects switch rankings.',
      intuition: [
        'Two mutually exclusive projects can clash (`IRR_A > IRR_B`, yet `NPV_B > NPV_A`) for two classic reasons: (1) TIMING differences (Project S returns cash quickly while Project L returns large cash in Years 3–4—like `S` vs `L` or Problem `11-12`), or (2) SCALE differences (Project A costs `$40M` vs `$12M` in Problem `11-16`).',
        'Whenever WACC sits BELOW the **Crossover Rate** (the IRR of incremental cash flows `ΔCF = CF_L - CF_S`), the longer/larger project has higher NPV even if the shorter/smaller project has higher IRR! Why? Because NPV assumes intermediate inflows reinvest at realistic WACC, whereas IRR assumes unrealistic reinvestment at the higher IRR itself.',
      ],
      formulaLatex: '\\sum_{t=0}^N \\frac{CF_{A,t} - CF_{B,t}}{(1 + r_{\\text{cross}})^t} = 0',
      formulaNote: 'Brigham & Houston 15e Section 11-5 NPV Profiles & Crossover Rate',
      symbolLegend: [
        { symbol: 'r_cross', meaning: 'Discount rate where NPV_A = NPV_B (IRR of incremental cash flows ΔCF)' },
        { symbol: 'ΔCF', meaning: 'Year-by-year difference between Project A and Project B cash flows' },
      ],
      deepExplanation: [
        'A lower WACC discounts distant cash flows gently, tilting NPV profiles steeply in favor of larger or back-loaded projects like Project L; a higher WACC crushes distant inflows faster, favoring quick-return projects like Project S.',
        'Whenever WACC < Crossover Rate, NPV and IRR rank mutually exclusive alternatives oppositely. Always follow the project with higher positive NPV because maximizing total shareholder dollars beats percentage return ratios.',
      ],
      walkthrough: {
        title: 'Table 11.1 Projects S & L Crossover Rate = 11.98%',
        sourceRef: 'Brigham & Houston 15e · Section 11-5 (Figure 11.3)',
        scenario:
          'Project S = [-1000, 500, 400, 300, 100] (IRR = 14.49%) and Project L = [-1000, 100, 300, 400, 675] (IRR = 13.55%). Find their Crossover Rate manually.',
        steps: [
          {
            label: 'Step 1: Subtract Cash Flows Year by Year (ΔCF = L - S)',
            detail: 'ΔCF_0 = 0, ΔCF_1 = -400, ΔCF_2 = -100, ΔCF_3 = +100, ΔCF_4 = +575.',
            formulaLatex: '\\Delta CF = [0,\\; -400,\\; -100,\\; +100,\\; +575]',
          },
          {
            label: 'Step 2: Bracket IRR(ΔCF) by Testing r = 11% and r = 12%',
            detail: 'At 11%: NPV(ΔCF) = +$10.48. At 12%: NPV(ΔCF) = -$0.26. Interpolate to exact 11.98%!',
            formulaLatex: 'r_{\\text{cross}} \\approx 11\\% + \\frac{10.48}{10.48 - (-0.26)}(1\\%) = 11.98\\%',
          },
        ],
        finalAnswer: 'Crossover Rate = 11.98% → Below 11.98% choose L (higher NPV); above choose S',
      },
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
        numerical: {
          id: 'cb_c3_num',
          title: 'Problems 11-6 & 11-12 · Crossover Rate & Ranking Conflict Winner',
          sourceRef: '15e Problems 11-6 & 11-12 (App. B Verified)',
          difficulty: 'Exam Level',
          marks: 8,
          prompt:
            'Part A (11-6): Project A = [-$25M, $5M, $10M, $17M] and Project B = [-$20M, $10M, $9M, $6M]. Find (a1) IRR_A (%) and (a2) IRR_B (%).\nPart B (11-12): Project S = [-$1,000, $870, $250, $25, $25] and Project L = [-$1,000, $0, $250, $400, $845] are mutually exclusive at WACC = 8.5%. Compute (b1) NPV_L ($)—prove it beats NPV_S—and (b2) the IRR (%) of the wealth-maximizing project!',
          parts: [
            { id: 'irr6_a', label: 'A1. Problem 11-6 Project A IRR (%)', unit: '%', expected: 11.1, tolerance: 0.1, decimals: 2 },
            { id: 'irr6_b', label: 'A2. Problem 11-6 Project B IRR (%)', unit: '%', expected: 13.18, tolerance: 0.1, decimals: 2 },
            { id: 'npv12_l', label: 'B1. Problem 11-12 better project NPV_L ($)', unit: '$', expected: 135.26, tolerance: 0.5, decimals: 2 },
            { id: 'irr12_l', label: 'B2. IRR of the better project L (%)', unit: '%', expected: 12.7, tolerance: 0.15, decimals: 2 },
          ],
          hints: [
            '11-6: Remember WACC = 10% > 7.81% crossover gives B higher NPV ($1.04M vs $0.58M) AND higher IRR (13.18% vs 11.10%), whereas at 5% WACC (< 7.81%) A wins on NPV ($3.52M vs $2.87M)!',
            '11-12: Compute BOTH NPVs at 8.5%: NPV_S = $51.82 vs NPV_L = $135.26 → Project L is much better despite IRR_L (12.70%) < IRR_S (12.85%)!',
          ],
          solutionSteps: [
            {
              label: 'Part A (11-6): Manual IRRs of Projects A & B',
              detail: 'Try 10% & 12% on A (+0.58, -0.45 → 11.10%) and 13% & 14% on B (+0.06, -0.25 → 13.18%).',
              formulaLatex: '\\text{IRR}_A = 11.10\\%, \\qquad \\text{IRR}_B = 13.18\\%',
            },
            {
              label: 'Part B (11-12): Conflict Trap—Pick Higher NPV, Then Report Its Own IRR',
              detail: 'At 8.5%: NPV_S = $51.82 vs. NPV_L = $135.26 → Project L maximizes wealth! Its IRR is 12.70% (even though IRR_S = 12.85% is higher!).',
              formulaLatex: '\\text{NPV}_L = \\$135.26 \\;\\; (> \\$51.82), \\qquad \\text{IRR}_L = 12.70\\%',
            },
          ],
        },
      },
    },
    {
      id: 'cb-c4',
      number: '04',
      title: 'Modified Internal Rate of Return (MIRR) (Sec. 11-6)',
      subtitle: 'Reinvesting positive inflows at WACC and collapsing all costs to t = 0.',
      intuition: [
        'Managers love a single percentage return rate, yet regular IRR suffers from two flaws: unrealistic reinvestment at IRR and multiple IRRs when negative cash flows recur later. MIRR fixes BOTH cleanly.',
        'Step 1: Discount EVERY negative cash flow (t = 0 AND any mid-life or ending outflow like Year 7 cleanup) back to t = 0 at WACC to get PV of Costs. Step 2: Compound EVERY positive cash flow forward to the final year N at WACC to get Terminal Value (TV). Step 3: Solve MIRR = (TV / |PV of Costs|)^(1/N) - 1.',
      ],
      formulaLatex: '\\text{MIRR} = \\left(\\frac{\\sum CIF_t(1+\\text{WACC})^{N-t}}{\\sum |COF_t|/(1+\\text{WACC})^t}\\right)^{1/N} - 1',
      formulaNote: 'Brigham & Houston 15e Section 11-6 Modified Internal Rate of Return',
      symbolLegend: [
        { symbol: 'TV', meaning: 'Terminal Value: future value at Year N of all positive inflows compounded at WACC' },
        { symbol: 'PV_Costs', meaning: 'Present value at t = 0 of all negative outflows discounted at WACC' },
      ],
      deepExplanation: [
        'By separating negative cash flows into t = 0 and positive cash flows into t = N, MIRR converts any irregular non-normal project into a single normalized cash flow pair [-PV_Costs, +TV] with strictly one unique solution.',
        'Because intermediate cash flows compound at WACC rather than IRR, MIRR mirrors NPV’s economic reinvestment logic—agreeing with NPV rankings whenever two mutually exclusive projects share the same initial investment scale.',
      ],
      walkthrough: {
        title: 'MIRR With Both Mid-Life & Final-Year Outflows (Problem 11-17 Project A)',
        sourceRef: 'Brigham & Houston 15e · Problem 11-17(c)',
        scenario:
          'Project A has 7-year cash flows [-300, -387, -193, -100, +600, +600, +850, -180] and WACC = 11%. Note the negative Year-7 cleanup flow! Compute MIRR_A.',
        steps: [
          {
            label: 'Step 1: Discount All Negative Cash Flows (t = 0, 1, 2, 3, AND 7) at 11%',
            detail: 'PV_Costs = 300 + 387/1.11 + 193/1.11^2 + 100/1.11^3 + 180/1.11^7 = 300 + 348.65 + 156.64 + 73.12 + 86.70 = $965.11.',
            formulaLatex: '\\text{PV}_{\\text{Costs}} = \\$965.11',
          },
          {
            label: 'Step 2: Compound All Positive Inflows (t = 4, 5, 6) Forward to t = 7 at 11%',
            detail: 'TV = 600(1.11)^3 + 600(1.11)^2 + 850(1.11)^1 = 820.58 + 739.26 + 943.50 = $2,503.34.',
            formulaLatex: '\\text{MIRR}_A = \\left(\\frac{\\$2,503.34}{\\$965.11}\\right)^{1/7} - 1 = 14.59\\%',
          },
        ],
        finalAnswer: 'Project A MIRR at 11% WACC = 14.59% (even with 5 negative cash flows!)',
      },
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
        numerical: {
          id: 'cb_c4_num',
          title: 'Problems 11-3, 11-13 & 11-19(d) · Core MIRR Calculations',
          sourceRef: '15e Problems 11-3, 11-13 & 11-19(d) (App. B Verified)',
          difficulty: 'Exam Level',
          marks: 8,
          prompt:
            'Part A (11-3): Project L costs $65,000 and pays $12,000/yr for 9 years at 9% WACC. Compute MIRR (%).\nPart B (11-13): Mutually exclusive X = [-$1,000, $110, $300, $430, $700] and Y = [-$1,000, $1,100, $90, $55, $50] at 11% WACC. Find the MIRR (%) of the project that maximizes shareholder value!\nPart C (11-19d): Strip mine [-$2M, +$13M, -$12M] at WACC = 10%. Compute its unique MIRR (%).',
          parts: [
            { id: 'mirr3', label: 'A. Project L MIRR (%)', unit: '%', expected: 10.24, tolerance: 0.08, decimals: 2 },
            { id: 'mirr13', label: 'B. Better project MIRR in 11-13 (%)', unit: '%', expected: 14.63, tolerance: 0.08, decimals: 2 },
            { id: 'mirr19', label: 'C. Strip mine MIRR at 10% (%)', unit: '%', expected: 9.54, tolerance: 0.08, decimals: 2 },
          ],
          hints: [
            '11-3: TV = 12,000 × FVIFA(9%, 9) = 12,000 × 13.0210 = $156,252.44 → (156,252.44/65,000)^(1/9) - 1.',
            '11-13: Both NPV_Y ($137.19 > $118.11) AND MIRR_Y (14.63% > 14.14%) pick Y! 11-19d: PV_Costs = 2 + 12/1.21 = $11.9174M, TV = 13(1.1) = $14.30M.',
          ],
          solutionSteps: [
            {
              label: 'Part A (11-3): Project L Terminal Value & 9-Year MIRR',
              detail: 'FVIFA(9%, 9) = (1.09^9 - 1)/0.09 = 13.0210 → TV = $156,252.44.',
              formulaLatex: '\\text{MIRR}_L = \\left(\\frac{156,252.44}{65,000}\\right)^{1/9} - 1 = 10.24\\%',
            },
            {
              label: 'Part B & C (11-13 & 11-19d): Wealth Winner MIRR & Dual-Sign MIRR',
              detail: '11-13: TV_Y = 1100(1.11^3) + 90(1.11^2) + 55(1.11) + 50 = $1,726.32 → MIRR_Y = 14.63%. 11-19d: (14.30/11.9174)^(1/2) - 1 = 9.54% < 10% (matches NPV < 0 Reject!).',
              formulaLatex: '\\text{MIRR}_Y = 14.63\\%, \\qquad \\text{MIRR}_{11\\text{-}19} = 9.54\\%',
            },
          ],
        },
      },
    },
    {
      id: 'cb-c5',
      number: '05',
      title: 'Payback & Discounted Payback Period (Sec. 11-7)',
      subtitle: 'Measuring liquidity recovery time and recognizing all three payback limitations.',
      intuition: [
        'Regular Payback simply asks how many years until cumulative undiscounted cash inflows equal the Year-0 investment: Year Prior + (Unrecovered Balance / Next Year’s Cash Flow). Quick and easy—and great as a rough liquidity or risk screen for capital-constrained small firms (Q 11-7).',
        'Why can’t Regular Payback serve as your primary wealth rule? As 15e Q 11-2 stresses, it has 3 major flaws: (1) ignores Time Value of Money, (2) ignores ALL cash flows after the payback year, and (3) relies on an arbitrary cutoff year. Discounted Payback fixes Flaw #1 by discounting each cash flow at WACC first, yet STILL suffers from Flaws #2 and #3!',
      ],
      formulaLatex: '\\text{Payback} = \\text{Years Before Full Recovery} + \\frac{\\text{Unrecovered Cost at Start of Year}}{\\text{Cash Flow During Recovery Year}}',
      formulaNote: 'Brigham & Houston 15e Section 11-7 (Discounted Payback discounts each CF by (1 + WACC)^t first)',
      symbolLegend: [
        { symbol: 'PB', meaning: 'Years to recover nominal initial cost from undiscounted inflows' },
        { symbol: 'DPB', meaning: 'Years to recover initial cost using discounted cash flows PV(CF_t)' },
      ],
      deepExplanation: [
        'Payback serves as a useful secondary gauge of capital turnover speed and liquidity exposure when small businesses face tight credit rationing (15e Q 11-7).',
        'Even after discounting inflows at WACC for Discounted Payback, ignoring all profits earned AFTER the payback date biases managers against transformative long-horizon projects whose largest inflows arrive late.',
      ],
      walkthrough: {
        title: 'Regular vs. Discounted Payback (Problems 11-4 & 11-5 · Project L)',
        sourceRef: 'Brigham & Houston 15e · Problems 11-4 & 11-5',
        scenario:
          'Project L costs $65,000 and returns $12,000/yr for 9 years at 9% WACC. Compute both Regular Payback and Discounted Payback manually.',
        steps: [
          {
            label: 'Step 1: Regular Payback (Level Annuity Shortcut)',
            detail: 'Each year recovers $12,000. After Year 5 ($60,000 recovered), $5,000 remains in Year 6.',
            formulaLatex: '\\text{Payback} = 5 + \\frac{5,000}{12,000} = 5.42\\text{ years}',
          },
          {
            label: 'Step 2: Discounted Payback at 9% WACC',
            detail: 'Sum PV of Years 1–7 = 12,000 × [(1 - 1.09^-7)/0.09] = $60,395.44. Remaining = $65,000 - $60,395.44 = $4,604.56; Year 8 PV = 12,000/1.09^8 = $6,022.40.',
            formulaLatex: '\\text{Discounted Payback} = 7 + \\frac{4,604.56}{6,022.40} = 7.76\\text{ years}',
          },
        ],
        finalAnswer: 'Regular Payback = 5.42 years · Discounted Payback = 7.76 years',
      },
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
        numerical: {
          id: 'cb_c5_num',
          title: 'Table 11.1 · Regular & Discounted Payback for Projects S & L (10% WACC)',
          sourceRef: '15e Chapter 11 Table 11.1',
          difficulty: 'Core',
          marks: 8,
          prompt:
            'Using 15e Table 11.1 at 10% WACC: Project S = [-1000, 500, 400, 300, 100] and Project L = [-1000, 100, 300, 400, 675]. Compute (a) Regular Payback_S, (b) Regular Payback_L, (c) Discounted Payback_S, and (d) Discounted Payback_L (all in years).',
          parts: [
            { id: 'pb_s', label: 'a. Project S regular payback (yrs)', unit: 'yrs', expected: 2.33, tolerance: 0.05, decimals: 2 },
            { id: 'pb_l', label: 'b. Project L regular payback (yrs)', unit: 'yrs', expected: 3.3, tolerance: 0.05, decimals: 2 },
            { id: 'dpb_s', label: 'c. Project S discounted payback (yrs)', unit: 'yrs', expected: 2.95, tolerance: 0.08, decimals: 2 },
            { id: 'dpb_l', label: 'd. Project L discounted payback (yrs)', unit: 'yrs', expected: 3.78, tolerance: 0.08, decimals: 2 },
          ],
          hints: [
            'S PB: 500 + 400 = 900 after Yr 2; 100/300 = 0.33 → 2.33 yrs.',
            'L DPB: PV(1..3) = 90.91 + 247.93 + 300.53 = 639.37; remaining 360.63 / PV4 (461.03) = 0.78 → 3.78 yrs!',
          ],
          solutionSteps: [
            {
              label: 'a & b. Regular Payback S & L',
              detail: 'S: 2 + 100/300 = 2.33 yrs. L: after Yr 3 = 100+300+400 = 800, 3 + 200/675 = 3.30 yrs.',
              formulaLatex: 'PB_S = 2.33\\text{ yrs}, \\qquad PB_L = 3.30\\text{ yrs}',
            },
            {
              label: 'c & d. Discounted Payback S & L at 10%',
              detail: 'S PVs: [454.55, 330.58, 225.39] → cum Yr 2 = 785.12 → 2 + 214.88/225.39 = 2.95 yrs. L PVs: [90.91, 247.93, 300.53, 461.03] → cum Yr 3 = 639.37 → 3 + 360.63/461.03 = 3.78 yrs.',
              formulaLatex: 'DPB_S = 2.95\\text{ yrs}, \\qquad DPB_L = 3.78\\text{ yrs}',
            },
          ],
        },
      },
    },
    {
      id: 'cb-c6',
      number: '06',
      title: 'Unequal Project Lives: Replacement Chain & EAA (Ch 12 · Sec. 12-7)',
      subtitle: 'Comparing mutually exclusive, repeatable projects with different lifespans.',
      intuition: [
        'Suppose mutually exclusive Machine W lasts 2 years (NPV = $20,661) and Machine WW lasts 4 years (NPV = $23,028), and both can be repeated at the end of their lives (Ch 12 ST-3 Wisconsin Dairy). Picking WW from raw 1-cycle NPVs commits the classic Unequal-Life Error—because Machine W gets replaced at t = 2 and generates ANOTHER cycle of value in Years 3–4!',
        'You have two exact cures in 15e Section 12-7: (1) Replacement Chain (Common Life): replicate shorter projects over the LCM horizon (e.g., two 2-year cycles of W → NPV = $37,736 > $23,028), or (2) Equivalent Annual Annuity (EAA): spread each project’s 1-cycle NPV into a level annual annuity over its own life (`EAA_W = $11,905/yr > EAA_WW = $7,265/yr`). CRITICAL CAVEAT: if replacement costs inflate (like Problem 12-15), use Replacement Chain with explicit inflated costs!',
      ],
      formulaLatex: '\\text{EAA} = \\frac{\\text{NPV}_{1\\text{-cycle}}}{\\text{PVIFA}(\\text{WACC}, n)} = \\frac{\\text{NPV}_{1\\text{-cycle}}}{\\left[\\frac{1 - (1 + \\text{WACC})^{-n}}{\\text{WACC}}\\right]} = \\frac{\\text{NPV}_{1\\text{-cycle}}}{\\left[\\frac{(1 + \\text{WACC})^{-n} - 1}{-\\text{WACC}}\\right]}',
      formulaNote: 'Exact same formula as Ch 5 Amortized Loan PMT = PV / PVIFA(r, n)! (15e Sec. 12-7)',
      symbolLegend: [
        { symbol: 'EAA', meaning: 'Constant annual cash annuity equivalent to one project cycle’s NPV' },
        { symbol: 'LCM', meaning: 'Least Common Multiple horizon for explicit Replacement Chain' },
      ],
      deepExplanation: [
        'When two mutually exclusive projects are NOT repeatable (one-time opportunities), simply pick the higher single-cycle NPV. When they ARE repeatable at the end of their useful lives, raw 1-cycle NPVs unfairly handicap the shorter asset (15e Q 12-13).',
        'Assuming identical real replacement costs, Replacement Chain NPV over the LCM equals EAA discounted over that same LCM—so both approaches yield identical rankings. However, if inflation raises future replacement capital outlay (15e Problem 12-15 Rini Airlines), explicit Replacement Chain is required.',
      ],
      walkthrough: {
        title: 'Wisconsin Dairy Unequal Lives (Ch 12 ST-3)',
        sourceRef: 'Brigham & Houston 15e · Ch 12 ST-3 (App. A Verified)',
        scenario:
          'Wisconsin Dairy evaluates repeatable Machine W (cost $500k, +$300k/yr for 2 yrs) vs. Machine WW (cost $500k, +$165k/yr for 4 yrs) at 10% WACC. Compare raw NPVs, Replacement Chain NPV, and EAAs.',
        steps: [
          {
            label: 'Step 1: Single-Cycle NPVs (Deceptive Raw Comparison)',
            detail: 'W: -500k + 300k(1.73554) = $20,661.16. WW: -500k + 165k(3.16987) = $23,027.80 (WW looks larger at 1 cycle!).',
            formulaLatex: '\\text{NPV}_{W,\\text{1-cycle}} = \\$20,661.16 < \\text{NPV}_{WW} = \\$23,027.80',
          },
          {
            label: 'Step 2: 4-Year Replacement Chain & EAA Verdict (W Wins Clearly!)',
            detail: 'Repeat W at t = 2: Chain NPV_W = 20,661.16 + 20,661.16/1.10^2 = $37,736.49. EAA_W = 20,661.16 / PVIFA(10%,2) = $11,904.76/yr vs EAA_WW = 23,027.80 / PVIFA(10%,4) = $7,264.60/yr.',
            formulaLatex: '\\text{Chain NPV}_W = \\$37,736.49, \\qquad \\text{EAA}_W = \\$11,904.76 > \\text{EAA}_{WW} = \\$7,264.60',
          },
        ],
        finalAnswer: 'Both Replacement Chain ($37,736 vs $23,028) & EAA ($11,905 vs $7,265) pick Machine W',
      },
      commonMistake: {
        trap: 'Comparing raw 1-cycle NPVs on repeatable unequal-life projects, OR forgetting that EAA breaks when replacement prices change due to inflation',
        whyWrong: 'If Plane A’s replacement cost climbs from $95M to $105M in Year 5 (15e Problem 12-15), dividing the first cycle’s NPV by PVIFA hides that $10M inflation hit!',
        howToAvoid: 'Check first: Repeatable? Yes → check if constant cost (EAA or Chain both work) vs changing cost (MUST use explicit Replacement Chain).',
      },
      practice: {
        mcq: {
          id: 'cb_c6_mcq',
          question:
            'A company compares mutually exclusive 6-year and 10-year repeatable machines (15e Q 12-13). If management fails to use Replacement Chain or EAA analysis and compares raw single-cycle NPVs, which bias occurs?',
          options: [
            'Decision is systematically biased toward the LONGER-lived (10-year) machine because the shorter 6-year machine is missing 4 years of repeated cash flows',
            'Decision is biased toward the shorter 6-year machine',
            'There is no bias whenever both projects have the same WACC',
            'Neither—MIRR automatically adjusts for unequal lives',
          ],
          correctIndex: 0,
          explanation:
            'Question 12-13 notes that raw single-cycle NPV puts 10 years of positive cash flows up against only 6 years, unfairly favoring the longer project unless repeated to a 30-year common life or converted to EAA.',
        },
        numerical: {
          id: 'cb_c6_num',
          title: 'Problems 12-5 & 12-14 · Faleye EAA & Overton Clothes Unequal Lives',
          sourceRef: '15e Problems 12-5 & 12-14 (App. B Verified)',
          difficulty: 'Exam Level',
          marks: 9,
          prompt:
            'Part A (12-5 Faleye): Repeatable System A = [-$21k, $6k/yr × 6 yrs] vs. System B = [-$11k, $6k/yr × 3 yrs] at 10% WACC. Compute (a1) EAA_A ($) and (a2) EAA_B ($).\nPart B (12-14 Overton Clothes): Machine 171-3 = [-$171k, $85k/yr × 3 yrs] vs. Machine 356-6 = [-$356k, $102.4k/yr × 6 yrs] at 13% WACC (constant replacement cost). Find (b1) 6-year Chain NPV of 171-3 ($), (b2) NPV of 356-6 ($), and (b3) EAA of winner 356-6 ($).',
          parts: [
            { id: 'eaa_f_a', label: 'A1. Faleye System A EAA ($)', unit: '$', expected: 1178.25, tolerance: 5.0, decimals: 2 },
            { id: 'eaa_f_b', label: 'A2. Faleye System B EAA ($)', unit: '$', expected: 1576.74, tolerance: 5.0, decimals: 2 },
            { id: 'ov_ch171', label: 'B1. Overton 171-3 6-yr Chain NPV ($)', unit: '$', expected: 50280.15, tolerance: 25.0, decimals: 2 },
            { id: 'ov_npv356', label: 'B2. Overton 356-6 NPV ($)', unit: '$', expected: 53349.1, tolerance: 25.0, decimals: 2 },
            { id: 'ov_eaa356', label: 'B3. Overton 356-6 EAA ($)', unit: '$', expected: 13345.45, tolerance: 10.0, decimals: 2 },
          ],
          hints: [
            '12-5: NPV_A = -21k + 6k×4.35526 = $5,131.56 → EAA = 5,131.56 / 4.35526 = $1,178.25. Note shortcut for level inflows: 6,000 - (11,000 / PVIFA(10%,3)) = $1,576.74!',
            '12-14: NPV_171(3yr) = -171k + 85k×2.36115 = $29,697.97 → Chain = 29,697.97(1 + 1/1.13^3) = $50,280.15!',
          ],
          solutionSteps: [
            {
              label: 'Part A (12-5): Faleye Systems EAA',
              detail: 'NPV_A = $5,131.56 → EAA_A = $5,131.56 / 4.35526 = $1,178.25. NPV_B = $3,921.11 → EAA_B = $3,921.11 / 2.48685 = $1,576.74 (pick B!).',
              formulaLatex: '\\text{EAA}_A = \\$1,178.25, \\qquad \\text{EAA}_B = \\$1,576.74',
            },
            {
              label: 'Part B (12-14): Overton Clothes Chain vs. EAA',
              detail: '171-3 single-cycle NPV = $29,697.97 → 6-yr Chain = 29,697.97 + 29,697.97/1.13^3 = $50,280.15 (EAA = $12,577.74). 356-6 NPV = -356k + 102.4k×3.99755 = $53,349.10 (EAA = $13,345.45). Choose 356-6!',
              formulaLatex: '\\text{Chain}_{171\\text{-}3} = \\$50,280.15 < \\text{NPV}_{356\\text{-}6} = \\$53,349.10',
            },
          ],
        },
      },
    },
  ],
  comparisonTable: {
    title: '15e Five Chapter 11 Metrics + Section 12-7 Bridge',
    headers: ['Method', 'Reinvestment Rate Assumption', 'Fixes TVM & Full Life?', 'Primary Verdict / Use'],
    rows: [
      {
        feature: 'NPV (Eq. 11.1)',
        columns: ['WACC (realistic)', 'YES — full life discounted at WACC', 'GOLD STANDARD for wealth & ranking'],
      },
      {
        feature: 'IRR (Eq. 11.2)',
        columns: ['IRR itself (often unrealistic)', 'Breaks on non-normal CFs (multiple IRRs)', 'Good hurdle % ONLY for independent normal'],
      },
      {
        feature: 'MIRR (Sec. 11-6)',
        columns: ['WACC (realistic)', 'YES — always gives single unique rate', 'Fixes reinvestment & multiple IRR; scale caveat'],
      },
      {
        feature: 'Payback / Disc. PB',
        columns: ['N/A (ignores cash flows after PB)', 'Disc. PB fixes TVM, not tail omission', 'Liquidity / small-firm risk screen only'],
      },
      {
        feature: 'Chain & EAA (Sec. 12-7)',
        columns: ['WACC (multi-cycle)', 'Fixes unequal repeatable life spans', 'Chain handles inflation; EAA fast at constant cost'],
      },
    ],
  },
  traps: [
    {
      id: 'cb-trap-irr-conflict',
      title: 'Trap #1: Picking High IRR Over Higher NPV Below the Crossover Rate',
      summary:
        'Accepting Project S (IRR 14.5%, NPV $78.82) instead of Project L (IRR 13.5%, NPV $100.40) when mutually exclusive at 10% WACC.',
      whyItFails:
        'IRR favors small/front-loaded projects, ignoring dollar wealth created in Years 3–4 when capital only costs 10% (< 11.98% crossover).',
      fixSummary:
        'For ANY mutually exclusive conflict at a given WACC, ALWAYS choose the project with higher positive NPV!',
    },
    {
      id: 'cb-trap-mirr-t0',
      title: 'Trap #2: Leaving a Future Negative Cash Flow Inside Terminal Value in MIRR',
      summary:
        'Subtracting a Year-2 (-$250) or Year-7 (-$180) negative flow from Terminal Value instead of discounting it to t = 0 PV of Costs.',
      whyItFails:
        'By textbook definition (15e Ch 11), PV of Costs sums ALL negative outflows discounted to t = 0 at WACC, while TV compounds ONLY positive inflows to t = N.',
      fixSummary:
        'Negative CF_t → discount to t = 0 into PV of Costs. Positive CF_t → compound to t = N into TV.',
      fixFormulaLatex: '\\text{MIRR} = \\left(\\frac{\\sum CIF_t(1+\\text{WACC})^{N-t}}{\\sum |COF_t|/(1+\\text{WACC})^t}\\right)^{1/N} - 1',
    },
    {
      id: 'cb-trap-unequal-raw-npv',
      title: 'Trap #3: Comparing Raw 1-Cycle NPVs on Unequal-Life Repeatable Projects',
      summary:
        'Picking a 4-year machine (NPV $23,028) over a repeatable 2-year machine (1-cycle NPV $20,661) without repeating the shorter asset.',
      whyItFails:
        'Ignoring the Year-2 replacement strips away the 2-year machine’s entire second cycle ($17,075 additional PV), reversing the optimal choice.',
      fixSummary:
        'Use Replacement Chain (or EAA if replacement costs stay constant; NEVER EAA alone when replacement price inflates like 12-15!).',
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
          label: 'Step 1: Project X Metrics at 12% WACC',
          detail: 'NPV_X = $966.01, IRR_X = 18.03%, MIRR_X = 14.61%, PB_X = 2.17 yrs (6500+3000=9500 → 2 + 500/3000), DPB_X = 2.85 yrs.',
          formulaLatex: '\\text{NPV}_X = \\$966.01, \\quad \\text{IRR}_X = 18.03\\%, \\quad \\text{MIRR}_X = 14.61\\%',
        },
        {
          label: 'Step 2: Project Y Metrics at 12% WACC & Ranking Rule',
          detail: 'NPV_Y = $630.72, IRR_Y = 14.96%, MIRR_Y = 13.73%, PB_Y = 2.86 yrs, DPB_Y = 3.72 yrs. At 12% (> 6.22% crossover), NO conflict: X wins on all 5 metrics! If WACC dropped to 5% (< 6.22%), Y’s NPV ($2,410.83) beats X ($2,337.90), creating a conflict—so Y would win!',
          formulaLatex: '\\text{WACC} = 12\\% \\implies X \\text{ wins}; \\qquad \\text{WACC} = 5\\% < 6.22\\% \\implies Y \\text{ wins on NPV}',
        },
      ],
      finalAnswer: 'At 12% choose X ($966.01 > $630.72) · If WACC = 5% (< 6.22%), choose Y on NPV!',
    },
    {
      id: 'cb-ex-2',
      title: 'Inflation-Adjusted Replacement Chain vs. EAA Trap (Problem 12-15 · Rini Airlines)',
      sourceRef: 'Brigham & Houston 15e · Problem 12-15 (Sec. 12-7)',
      description:
        'Rini Airlines will serve a 10-year route and must choose repeatable 5-year Plane A (-$95M initial, $35M/yr, rising to -$105M if replaced at t = 5) or 10-year Plane B (-$112M initial, $25M/yr) at WACC = 9%.',
      givenData: ['Plane A: -$95M at t=0, -$105M at t=5, +$35M/yr × 10', 'Plane B: -$112M at t=0, +$25M/yr × 10', 'WACC = 9%'],
      steps: [
        {
          label: 'Step 1: Why EAA Would Mislead Here',
          detail: 'Plane A’s second cycle costs $10M more ($105M vs $95M) due to inflation, violating EAA’s constant replacement-cost assumption. Build the explicit 10-year Replacement Chain!',
          formulaLatex: 'CF_A = [-95, 35, 35, 35, 35, (35 - 105), 35, 35, 35, 35, 35]',
        },
        {
          label: 'Step 2: Compare 10-Year Replacement Chain NPVs at 9%',
          detail: 'Sum PV of all 10 years of +$35M inflows ($224.62M) minus $95M at t = 0 and -$105M/1.09^5 ($68.24M) at t = 5 = $61.38M vs. Plane B’s $48.44M.',
          formulaLatex: '\\text{NPV}_{A,\\text{chain}} = -95 + 35\\left(\\text{PVIFA}_{9\\%,10}\\right) - \\frac{105}{1.09^5} = \\$61.38\\text{M} \\;\\; (> \\$48.44\\text{M})',
        },
      ],
      finalAnswer: 'Plane A Chain NPV = $61.38M > Plane B $48.44M (Choose Plane A!)',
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
        'A firm with 11% WACC evaluates mutually exclusive, non-repeatable Projects A and B:\n• Project A (t=0..7): [-$300, -$387, -$193, -$100, +$600, +$600, +$850, -$180]\n• Project B (t=0..7): [-$405, $134, $134, $134, $134, $134, $134, $0]\nCompute (a1) NPV_A ($), (a2) NPV_B ($), (b1) IRR_A (%), (b2) MIRR_A at 11% (%), (b3) MIRR_B at 11% over 7 yrs (%), and (c) Crossover Rate (%).',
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
          label: 'a & b1. NPVs & Project A IRR',
          detail: 'NPV_A(11%) = $240.64; NPV_B(11%) = -405 + 134×4.23054 = $161.89. Project A IRR = 18.10% (Project B IRR = 23.97%).',
          formulaLatex: '\\text{NPV}_A = \\$240.64 > \\text{NPV}_B = \\$161.89, \\qquad \\text{IRR}_A = 18.10\\%',
        },
        {
          label: 'b2, b3 & c. MIRR (With Year-7 Alignment) & Crossover',
          detail: 'MIRR_A = (2503.34/965.11)^(1/7) - 1 = 14.59%. MIRR_B = (1182.85/405)^(1/7) - 1 = 16.46%. Solve IRR(A - B) → Crossover = 14.53%.',
          formulaLatex: '\\text{MIRR}_A = 14.59\\%, \\quad \\text{MIRR}_B = 16.46\\%, \\quad r_{\\text{cross}} = 14.53\\%',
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
        'Part A (11-16 Scale Conflict): Plan A = [-$40M, $6.4M/yr × 20 yrs] vs. Plan B = [-$12M, $2.72M/yr × 20 yrs] at 10% WACC. Compute (a1) NPV_A ($M), (a2) IRR_A (%), and (a3) Crossover Rate (%).\nPart B (11-24 Allied Components): Mutually exclusive Project L = [-$100k, $10k, $60k, $80k] and Project S = [-$100k, $70k, $50k, $20k] at 10% WACC. Find (b1) NPV_S ($k) vs NPV_L ($18.78k), and (b2) their Crossover Rate (%).',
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
          label: 'Part A (11-16): Large-Scale Plan A vs. High-IRR Plan B',
          detail: 'PVIFA(10%,20) = 8.51356 → NPV_A = -40 + 6.4(8.51356) = $14.49M (vs B $11.16M, IRR_B 22.26%). ΔCF = [-28, +3.68×20] → PVIFA(r,20) = 7.6087 → r_cross = 11.71%.',
          formulaLatex: '\\text{NPV}_A = \\$14.49\\text{M}, \\quad \\text{IRR}_A = 15.03\\%, \\quad r_{\\text{cross}} = 11.71\\%',
        },
        {
          label: 'Part B (11-24): Allied Components Company',
          detail: 'NPV_S = 70/1.1 + 50/1.21 + 20/1.331 - 100 = $19.98k; NPV_L = $18.78k. ΔCF(L-S) = [0, -60, +10, +60] → r_cross = 8.68%.',
          formulaLatex: '\\text{NPV}_S = \\$19.98\\text{k} \\;\\; (> \\$18.78\\text{k}), \\qquad r_{\\text{cross}} = 8.68\\%',
        },
      ],
    },
    {
      id: 'cb_p3',
      title: 'Problems 11-22 & 12-13 · Reverse-Solved MIRR Outflow & Crockett Unequal Lives',
      sourceRef: '15e Problems 11-22 & 12-13 (App. B Verified)',
      difficulty: 'Challenge',
      marks: 10,
      prompt:
        'Part A (11-22 Reverse MIRR): A 5-year project has cash flows [-$500, $202, X, $196, $350, $451], where X is a NEGATIVE cash outflow at Year 2. WACC = 10% and MIRR = 14.14%. Find the Year-2 cash outflow magnitude |X| ($).\nPart B (12-13 Crockett): Mutually exclusive repeatable Project A = [-$11k, $8k, $10k] (2 yrs) and Project B = [-$11k, $5.5k/yr × 4 yrs] at WACC = 12%. Compute (b1) EAA_A ($), (b2) 4-yr Replacement Chain NPV of A ($), and (b3) EAA_B ($).',
      parts: [
        { id: 'x22', label: 'A. Year-2 cash outflow magnitude |X| ($)', unit: '$', expected: 250.01, tolerance: 0.5, decimals: 2 },
        { id: 'cr_eaa_a', label: 'B1. Crockett Project A EAA ($)', unit: '$', expected: 2434.72, tolerance: 5.0, decimals: 2 },
        { id: 'cr_chain_a', label: 'B2. Crockett Project A 4-yr Chain NPV ($)', unit: '$', expected: 7395.09, tolerance: 10.0, decimals: 2 },
        { id: 'cr_eaa_b', label: 'B3. Crockett Project B EAA ($)', unit: '$', expected: 1878.42, tolerance: 5.0, decimals: 2 },
      ],
      hints: [
        '11-22: TV = 202(1.1)^4 + 196(1.1)^2 + 350(1.1) + 451 = $1,368.78. Then PV_Costs = TV / 1.1414^5 = $706.62 = 500 + |X|/1.10^2 → solve |X|!',
        '12-13: NPV_A(2yr) = $4,114.80 → Chain = 4,114.80(1 + 1/1.12^2) = $7,395.09; EAA_A = 4,114.80 / PVIFA(12%,2) = $2,434.72.',
      ],
      solutionSteps: [
        {
          label: 'Part A (11-22): Algebraic Solve From Terminal Value & MIRR',
          detail: 'TV = 202(1.4641) + 196(1.21) + 350(1.10) + 451 = $1,368.78. PV_Costs = 1,368.78 / (1.1414)^5 = $706.62. Subtract $500 → $206.62 = |X|/1.21.',
          formulaLatex: '|X| = \\$206.62 \\times 1.21 = \\$250.01',
        },
        {
          label: 'Part B (12-13): Crockett Unequal Lives (A Beats B After Repeating)',
          detail: 'NPV_A(1-cycle) = $4,114.80 (< NPV_B = $5,705.42!). Yet Chain_A = $7,395.09 > $5,705.42 and EAA_A = $2,434.72 > EAA_B = $1,878.42!',
          formulaLatex: '\\text{Chain}_A = \\$7,395.09, \\quad \\text{EAA}_A = \\$2,434.72 > \\text{EAA}_B = \\$1,878.42',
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
        'Part A (11-7): WACC = 14%. Truck M costs $30,000 and returns $10,000/yr for 5 years. Mutually exclusive Truck N costs $90,000 and returns $28,000/yr for 5 years. Calculate NPV and IRR for both.\n\nPart B (11-11): WACC = 12%. Project S costs $17,000 and pays $5,000/yr for 5 years; mutually exclusive Project L costs $30,000 and pays $8,750/yr for 5 years. Find both NPVs.',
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
          label: 'Part A (11-7): Truck M vs. Larger Truck N',
          detail: 'PVIFA(14%, 5) = 3.43308. NPV_M = 10k(3.43308) − 30k = $4,330.81 (IRR = 19.86%). NPV_N = 28k(3.43308) − 90k = $6,126.27 (IRR = 16.80%). Choose N!',
          formulaLatex: '\\text{NPV}_N = \\$6,126.27 > \\text{NPV}_M = \\$4,330.81',
        },
        {
          label: 'Part B (11-11): Project S vs. Larger Project L',
          detail: 'PVIFA(12%, 5) = 3.60478. NPV_S = 5k(3.60478) − 17k = $1,023.88; NPV_L = 8.75k(3.60478) − 30k = $1,541.79. Choose L!',
          formulaLatex: '\\text{NPV}_L = \\$1,541.79 > \\text{NPV}_S = \\$1,023.88',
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
        'Part A (11-8): WACC = 12%. A mine costs $60M and yields $20M/yr for 5 years without environmental mitigation, OR costs $70M and yields $21M/yr for 5 years with mitigation. Find NPV ($M) and IRR (%) for both options.\n\nPart B (11-10): WACC = 10%. Mutually exclusive Project 1 has CFs [−200, 75, 75, 75, 190, 190]; Project 2 has CFs [−650, 250, 250, 125, 125, 125]. Calculate NPV of Project 1 and Project 2.',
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
          label: 'Part A (11-8): Mining Mitigation Tradeoff',
          detail: 'No mitig: 20(3.60478) − 60 = $12.10M (IRR 19.86%). With mitig: 21(3.60478) − 70 = $5.70M (IRR 15.24%). Both remain positive-NPV.',
          formulaLatex: '\\text{NPV}_{\\text{no}} = \\$12.10\\text{M}, \\quad \\text{NPV}_{\\text{mitig}} = \\$5.70\\text{M}',
        },
        {
          label: 'Part B (11-10): Back-Loaded Project 1 vs. Front-Loaded Project 2',
          detail: 'NPV_1 = −200 + 75/1.1 + 75/1.21 + 75/1.331 + 190/1.4641 + 190/1.61051 = $234.26 > NPV_2 = $40.79. Choose Project 1.',
          formulaLatex: '\\text{NPV}_1 = \\$234.26 > \\text{NPV}_2 = \\$40.79',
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
        'Part A (11-14): Two mutually exclusive cost-only water systems last 5 years: HCC costs $600,000 upfront + $50,000/yr operating cost; LCC costs $100,000 upfront + $175,000/yr operating cost. Compute the positive PV of Total Cost for HCC at 7% and LCC at 7%, then LCC at 15% (notice the optimal choice flips at 15%!).\n\nPart B (11-20): A 20-year project pays $5,000/yr in Years 1–10 and $9,000/yr in Years 11–20. Its IRR is 8.52% and WACC is 8.0%. Find the project’s NPV at 8.0%.',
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
          label: 'Part A (11-14): Least-Cost Switching Rate',
          detail: '@7%: HCC = 600k + 50k(4.10020) = $805,009.87 < LCC = 100k + 175k(4.10020) = $817,534.55. @15%: LCC = 100k + 175k(3.35216) = $686,627.14 (now beats HCC = $767,607.75!).',
          formulaLatex: '\\text{PV}_{\\text{HCC},7\\%} = \\$805,009.87, \\quad \\text{PV}_{\\text{LCC},15\\%} = \\$686,627.14',
        },
        {
          label: 'Part B (11-20): Recovering Initial Cost From IRR',
          detail: 'Cost = PV(Inflows @ 8.52%) = $32,761.08 + $25,656.42 = $58,417.50. At WACC = 8.0%, PV(Inflows) = $33,550.41 + $27,565.98 = $61,116.39 → NPV = 61,116.39 − 58,417.50 = $2,698.89.',
          formulaLatex: '\\text{NPV}_{8\\%} = \\$61,116.39 - \\$58,417.50 = \\$2,698.89',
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
        'WACC = 10%. Project A has cash flows ($M): [−30, 5, 10, 15, 20]. Project B has cash flows ($M): [−30, 20, 10, 8, 6]. Compute for Project A: NPV, IRR, MIRR, regular Payback, Discounted Payback; plus Project B NPV and the Crossover Rate between A and B.',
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
          label: 'Metrics for Project A (and NPV_B)',
          detail: 'PV_A PVs = [4.545, 8.264, 11.270, 13.660] → NPV_A = $7.74M; NPV_B = $6.55M. Cum undiscounted A = −30, −25, −15, 0 → PB_A = 3.00 yrs; Cum DCF A reaches 0 at 3 + 5.921/13.660 = 3.43 yrs. MIRR_A = (55.255/30)^0.25 − 1 = 16.50%.',
          formulaLatex: '\\text{NPV}_A = \\$7.74\\text{M}, \\quad \\text{IRR}_A = 19.19\\%, \\quad \\text{MIRR}_A = 16.50\\%',
        },
        {
          label: 'Crossover Rate',
          detail: 'ΔCF(A−B) = [0, −15, 0, 7, 14] → r = 13.53%. Below 13.53% (like 10%), choose A; above 13.53%, choose B.',
          formulaLatex: 'r_{\\text{cross}} = 13.53\\%',
        },
      ],
    },
    {
      id: 'cb_p8',
      title: 'Unequal Lives With Rising Replacement Cost (Lesseig 12-16)',
      sourceRef: 'Brigham & Houston 15e, Ch. 12 · Problem 12-16',
      difficulty: 'Challenge',
      marks: 15,
      prompt:
        'Lesseig Corp. needs a machine for 8 years (WACC = 9%). Machine A has a 4-year life, costs $8.9M today, and generates $4.5M/yr after taxes for Years 1–4. If replaced at Year 4, a new Machine A will cost $9.8M and generate $4.7M/yr after taxes for Years 5–8. Machine B has an 8-year life, costs $13.9M today, and generates $4.3M/yr for Years 1–8. Calculate Replacement-Chain NPV_A ($M) and NPV_B ($M). (Important: EAA cannot be used directly for A when replacement cost/CFs change!)',
      parts: [
        { id: 'cb_p8_a', label: 'Machine A 8-year Replacement Chain NPV ($M)', unit: '$M', expected: 9.52, tolerance: 0.05, decimals: 2 },
        { id: 'cb_p8_b', label: 'Machine B 8-year NPV ($M)', unit: '$M', expected: 9.90, tolerance: 0.05, decimals: 2 },
      ],
      hints: [
        'Write the exact 8-year timeline for Machine A: t=0: −8.9; t=1..3: +4.5; t=4: +4.5 − 9.8 = −5.3; t=5..8: +4.7.',
        'For Machine B: −13.9 + 4.3 × PVIFA(9%, 8) where PVIFA(9%, 8) = 5.53482.',
      ],
      manualFormula: 'Write full Year 0..8 timeline when replacement CFs change; NPV = Σ CF_t / 1.09^t',
      solutionSteps: [
        {
          label: 'Machine A Changing Replacement Chain',
          detail: 'Cycle 1 NPV(A) = −8.9 + 4.5×PVIFA(9%,4) = $5.6787M. Cycle 2 NPV at t=4 = −9.8 + 4.7×PVIFA(9%,4) = $5.4267M, discounted by 1.09^4 = $3.8444M. Total NPV_A = 5.6787 + 3.8444 = $9.52M.',
          formulaLatex: '\\text{NPV}_A = \\$5.68\\text{M} + \\frac{\\$5.43\\text{M}}{1.09^4} = \\$9.52\\text{M}',
        },
        {
          label: 'Machine B Direct 8-Year NPV',
          detail: 'NPV_B = −13.9 + 4.3(5.53482) = $9.90M > $9.52M. Choose Machine B!',
          formulaLatex: '\\text{NPV}_B = \\$9.90\\text{M} > \\text{NPV}_A = \\$9.52\\text{M}',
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
        'A retail store has 60 months remaining on its lease paying $2,000/month (first payment due in 1 month). The landlord offers a new 60-month lease: $0 rent for Months 1–9, followed by $2,600/month for Months 10–60. The store’s WACC is 12% nominal APR (1.0% per month). Compute (a) PV of the existing lease’s cost magnitude |PV_old| ($), (b) PV of the proposed lease’s cost magnitude |PV_new| ($), (c) breakeven Months 10–60 monthly rent ($) making the store indifferent, and (d) nominal annual WACC (%) at which the two leases have identical PV.',
      parts: [
        { id: 'cb_p9_a', label: '11-18a: Old lease PV cost magnitude ($)', unit: '$', expected: 89910.08, tolerance: 25, decimals: 2 },
        { id: 'cb_p9_b', label: '11-18a: New lease PV cost magnitude ($)', unit: '$', expected: 94611.45, tolerance: 25, decimals: 2 },
        { id: 'cb_p9_c', label: '11-18b: Indifference Months 10–60 rent ($)', unit: '$', expected: 2470.80, tolerance: 2, decimals: 2 },
        { id: 'cb_p9_d', label: '11-18c: Indifference nominal annual WACC', unit: '%', expected: 22.94, tolerance: 0.2, decimals: 2 },
      ],
      hints: [
        '11-18a: PV_old = 2,000 × PVIFA(1%, 60) = 2,000 × 44.95504. For new lease: discount 51-mo annuity at 1% to t = 9 ($2,600 × 39.80586 = $103,495.24), then discount 9 months back by 1.01^9!',
        '11-18b: Compound old PV $89,910.08 forward 9 months (× 1.01^9 = $98,351.31), then divide by PVIFA(1%, 51) = 39.80586!',
        '11-18c: ΔCF = [+2,000 for Months 1..9, −600 for Months 10..60] → solve monthly IRR (1.9117%) × 12 = 22.94%!',
      ],
      manualFormula: 'PMT_indiff = [PV_old(1.01)^9] / PVIFA(1%, 51); APR_cross = 12 × IRR(ΔCF)',
      solutionSteps: [
        {
          label: 'a & b. Monthly Lease Cost Comparison & Breakeven Rent',
          detail: 'Old cost = 2,000(44.95504) = $89,910.08. New cost = 2,600(39.80586)/1.01^9 = $94,611.45 (reject new lease!). Indifference rent = 89,910.08(1.01^9)/39.80586 = $2,470.80/mo.',
          formulaLatex: '|PV_{\\text{old}}| = \\$89,910.08 < |PV_{\\text{new}}| = \\$94,611.45, \\quad PMT_{\\text{indiff}} = \\$2,470.80',
        },
        {
          label: 'c. Indifference Nominal Annual Discount Rate',
          detail: 'Monthly ΔCF (Old − New saving) = +$2,000 (Mos 1–9) and −$600 (Mos 10–60) solves to 1.9117%/month → 12 × 1.9117% = 22.94% APR.',
          formulaLatex: '\\text{APR}_{\\text{crossover}} = 12 \\times 1.9117\\% = 22.94\\%',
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
        'Part A (11-24i Allied Pavilion): Project P has cash flows ($M): [-$0.8M, +$5.0M, -$5.0M] at WACC = 10%. Compute (1) NPV ($M), (2) Lower IRR (%), (3) Higher IRR (%), and (4) MIRR (%).\nPart B (11-15 Oil Timing): Mutually exclusive Plan A = [-$12M, +$14.4M] (1 yr) and Plan B = [-$12M, +$2.1M/yr × 20 yrs] at WACC = 12%. Compute (1) Plan B NPV ($M) and (2) Crossover Rate (%) between Plan A and Plan B.\nPart C (11-21 Reverse MIRR): A 10-year constant-annuity project costs $1,000, has IRR = 16%, and faces WACC = 8%. Compute (1) annual cash inflow PMT ($) and (2) project MIRR (%).',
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
          label: 'Part A (11-24i): Dual IRRs & Unambiguous MIRR Reject',
          detail: 'NPV = −0.8 + 5/1.1 − 5/1.21 = −$0.3868M ≈ −$0.39M (REJECT!). Dual IRRs = 25% & 400%. MIRR = (5.50 / 4.93223)^0.5 − 1 = 5.60% (< 10% WACC!).',
          formulaLatex: '\\text{NPV} = -\\$0.39\\text{M}, \\quad \\text{IRRs} = 25\\%,\\, 400\\%, \\quad \\text{MIRR} = 5.60\\%',
        },
        {
          label: 'Parts B & C (11-15 & 11-21): Oil Timing Crossover & Reverse Annuity MIRR',
          detail: '11-15: NPV_B = −12 + 2.1×PVIFA(12%,20) = $3.69M (> NPV_A = $0.86M); ΔCF(A−B) = [0, +12.3, −2.1×19] → r_cross = 16.07%. 11-21: PMT = $206.90 → TV = $2,997.29 → MIRR = 11.60%.',
          formulaLatex: 'r_{\\text{cross}} = 16.07\\%, \\qquad \\text{MIRR}_{11\\text{-}21} = 11.60\\%',
        },
      ],
    },
    {
      id: 'cb_p11',
      title: 'Overton Clothes Full Comparison (12-14), Unequal Lives (12-17) & Utility Mitigation (11-9)',
      sourceRef: 'Brigham & Houston 15e, Ch. 11 & 12 · Problems 12-14, 12-17 & 11-9 (App. B Verified)',
      difficulty: 'Challenge',
      marks: 18,
      prompt:
        'Part A (12-14 Overton Full): Repeatable knitting machines at WACC = 13%: Model 171-3 costs $171,000 and pays $85,000/yr for 3 years; Model 356-6 costs $356,000 and pays $102,400/yr for 6 years. Compute (1) 6-yr Replacement Chain NPV of 171-3 ($), (2) 6-yr NPV of winning Model 356-6 ($), and (3) Model 356-6’s EAA ($/yr).\nPart B (12-17): Repeatable mutually exclusive projects at WACC = 10%: Project X = [-$80,000, $40,000, $60,000, $70,000] (3 yrs) vs. Project Y = [-$75,000, $35,000, $35,000, $35,000, $35,000, $5,000] (5 yrs). Compute winning Project X’s (1) 1-cycle NPV ($) and (2) EAA ($/yr).\nPart C (11-9 Utility): At WACC = 17%, a plant costs $240M yielding $80M/yr × 5 yrs (or $280M yielding $84M/yr × 5 yrs with mitigation). Find NPV ($M) with mitigation.',
      parts: [
        { id: 'cb_p11_a', label: '12-14: Model 171-3 6-yr Chain NPV ($)', unit: '$', expected: 49957.09, tolerance: 50, decimals: 2 },
        { id: 'cb_p11_b', label: '12-14: Model 356-6 6-yr NPV ($)', unit: '$', expected: 53349.10, tolerance: 50, decimals: 2 },
        { id: 'cb_p11_c', label: '12-14: Model 356-6 winning EAA ($/yr)', unit: '$', expected: 13345.45, tolerance: 15, decimals: 2 },
        { id: 'cb_p11_d', label: '12-17: Project X 3-yr NPV ($)', unit: '$', expected: 58542.45, tolerance: 50, decimals: 2 },
        { id: 'cb_p11_e', label: '12-17: Project X winning EAA ($/yr)', unit: '$', expected: 23540.79, tolerance: 25, decimals: 2 },
        { id: 'cb_p11_f', label: '11-9: Plant NPV with mitigation @ 17% ($M)', unit: '$M', expected: -11.25, tolerance: 0.1, decimals: 2 },
      ],
      hints: [
        '12-14: Model 171-3 1-cycle NPV = −171k + 85k×PVIFA(13%,3) = $29,507.28 → 6-yr Chain = 29,507.28(1 + 1/1.13^3) = $49,957.09 (< 356-6’s $53,349.10!).',
        '12-17: NPV_X = $58,542.45 → EAA_X = 58,542.45 / PVIFA(10%, 3) = 58,542.45 / 2.48685 = $23,540.79 (beats Y’s EAA $10,301).',
      ],
      manualFormula: 'Chain_3→6 = NPV_3(1 + (1+r)^{-3}); EAA = NPV / PVIFA(r, n)',
      solutionSteps: [
        {
          label: 'Part A (12-14): Overton Replacement Chain & EAA',
          detail: '171-3 Chain NPV = $49,957.09 (EAA = $12,496.89). 356-6 NPV = −356k + 102.4k×PVIFA(13%,6) = $53,349.10 (EAA = $13,345.45, App. B exact match). Choose 356-6!',
          formulaLatex: '\\text{NPV}_{356\\text{-}6} = \\$53,349.10, \\qquad \\text{EAA}_{356\\text{-}6} = \\$13,345.45',
        },
        {
          label: 'Parts B & C (12-17 & 11-9): Project X EAA & Mitigation NPV Loss',
          detail: '12-17: NPV_X = $58,542.45 ÷ 2.48685 = $23,540.79/yr. 11-9: Without mitigation NPV = +$15.95M (19.86% IRR), whereas with mitigation NPV drops to −$11.25M (15.24% < 17%).',
          formulaLatex: '\\text{EAA}_X = \\$23,540.79, \\qquad \\text{NPV}_{11\\text{-}9,\\text{mitig}} = -\\$11.25\\text{M}',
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
        'Part A (11-17d/g Regime Flip): Re-evaluate Problem 11-17’s mutually exclusive investments (Project A = [-300, -387, -193, -100, 600, 600, 850, -180]; Project B = [-405, 134, 134, 134, 134, 134, 134, 0]) if WACC jumps from 11% to 18% (exceeding their 14.53% crossover!). Compute (1) NPV_A at 18% ($), (2) NPV_B at 18% ($), (3) MIRR_A at 18% (%), and (4) MIRR_B over 7 yrs at 18% (%).\nPart B (11-6 Full): Project A = [-$25M, $5M, $10M, $17M] and Project B = [-$20M, $10M, $9M, $6M] (crossover = 7.81%). Compute (1) NPV_A at 15% ($M) and (2) NPV_B at 15% ($M).',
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
          label: 'Part A (11-17d/g): Ranking Reversal at 18% WACC',
          detail: 'At 18% (> 14.53% crossover), NPV_B = $63.68 > NPV_A = $2.66 (B wins!). MIRR_A = (2,693.10/843.25)^(1/7) − 1 = 18.05%; MIRR_B = (1,492.42/405)^(1/7) − 1 = 20.49%.',
          formulaLatex: '\\text{NPV}_B(18\\%) = \\$63.68 > \\text{NPV}_A = \\$2.66',
        },
        {
          label: 'Part B (11-6a): Reject Both Above IRR',
          detail: 'At 15% (> IRR_A 11.10% and > IRR_B 13.18%), both NPVs turn negative: NPV_A = −$1.91M, NPV_B = −$0.55M (App. B exact match). Reject both!',
          formulaLatex: '\\text{NPV}_A = -\\$1.91\\text{M}, \\quad \\text{NPV}_B = -\\$0.55\\text{M}',
        },
      ],
    },
  ],
};
