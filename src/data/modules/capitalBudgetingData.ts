import type { ModuleSectionContent } from '../../types';

export const capitalBudgetingData: ModuleSectionContent = {
  id: 'capital-budgeting',
  overview:
    'Capital Budgeting, Unequal Lives & Project Cash Flows (Brigham & Houston 15e · Chapter 11, Chapter 12 & Appendix 12A) is the final capstone where TVM (Mod 1), Taxes & NOWC (Mod 2), WACC (Mod 5), and Entity DCF (Mod 6) all converge! Master the 5 core project metrics (NPV, IRR, MIRR, Payback, Discounted Payback), Crossover conflicts, Sec. 12-7 Replacement Chain & EAA, and Ch 12 MACRS depreciation & replacement cash flows.',
  learningGoals: [
    'Compute Net Present Value (NPV) manually at WACC (Module 5) and explain why NPV is the single best measure of shareholder wealth creation.',
    'Compute Internal Rate of Return (IRR) via manual trial-and-error interpolation and diagnose non-normal cash flows that create multiple IRRs (Project M & Problem 11-19).',
    'Construct NPV Profiles, compute exact Crossover Rates (IRR of ΔCF = CF_A - CF_B), and resolve scale/timing ranking conflicts in favor of NPV.',
    'Compute MIRR, Regular & Discounted Payback, Sec. 12-7 Replacement Chain & EAA for unequal lives, and Ch 12 / App. 12A MACRS depreciation & replacement cash flows.',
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
      latex: '\\text{EAA} = \\frac{\\text{NPV}_{1\\text{-cycle}}}{\\left[\\frac{(1 + \\text{WACC})^{-n} - 1}{-\\text{WACC}}\\right]}',
      note: 'Same (−n) PVIFA formula as Ch 5 Loan PMT = Loan / PVIFA(r, n); use Chain if cost inflates',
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
      walkthrough: {
        title: 'Franchise Projects S & L at 10% WACC',
        sourceRef: 'Brigham & Houston 15e · Ch 11 Table 11.1',
        scenario:
          'Projects S and L (Table 11.1): "The S stands for short; the L, for long. Project S is a short-term project in the sense that more of its cash inflows come early, while L has more total cash inflows but they come in later in its life. The projects are equally risky, and they both have a 10% cost of capital. Furthermore, the cash flows have been adjusted to reflect depreciation, taxes, and salvage values. The investment outlays shown as CF0 include fixed assets and any necessary investments in working capital, and cash flows come in at the end of the year." After-tax cash flows: Year 0..4 for Project S = (-$1,000, $500, $400, $300, $100) and for Project L = (-$1,000, $100, $300, $400, $675). Compute NPV_S and NPV_L.',
        steps: [
          {
            label: 'Step 1: Discount Project S (Short-Term Heavy) at 10%',
            detail: 'PV_1 = 500/1.10 = $454.55; PV_2 = 400/1.10^2 = $330.58; PV_3 = 300/1.10^3 = $225.39; PV_4 = 100/1.10^4 = $68.30. Sum of PVs = $1,078.82; subtract $1,000 initial outlay to get $78.82.',
            formulaLatex: '\\text{NPV}_S = -1{,}000 + \\frac{500}{1.10} + \\frac{400}{1.10^2} + \\frac{300}{1.10^3} + \\frac{100}{1.10^4} = -1{,}000 + 454.55 + 330.58 + 225.39 + 68.30 = \\$78.82',
            result: '$78.82',
          },
          {
            label: 'Step 2: Discount Project L (Long-Term Heavy) at 10%',
            detail: 'PV_1 = 100/1.10 = $90.91; PV_2 = 300/1.10^2 = $247.93; PV_3 = 400/1.10^3 = $300.53; PV_4 = 675/1.10^4 = $461.03. Sum of PVs = $1,100.40; subtract $1,000 initial outlay to get $100.40.',
            formulaLatex: '\\text{NPV}_L = -1{,}000 + \\frac{100}{1.10} + \\frac{300}{1.10^2} + \\frac{400}{1.10^3} + \\frac{675}{1.10^4} = -1{,}000 + 90.91 + 247.93 + 300.53 + 461.03 = \\$100.40',
            result: '$100.40',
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
            'Problem 11-1 (NPV): Project L costs $65,000, its expected cash inflows are $12,000 per year for 9 years, and its WACC is 9%. What is the project’s NPV?\n\nProblem 11-6 (NPV): Your division is considering two projects with the following cash flows (in millions) shown in the table below. (a) What are the projects’ NPVs assuming the WACC is 5%? 10%? 15%? Enter Project A’s NPV at 5% and Project B’s NPV at 10% ($M).',
          givenTable: {
            headers: ['Project', 'Year 0', 'Year 1', 'Year 2', 'Year 3'],
            rows: [
              ['Project A', '-$25', '$5', '$10', '$17'],
              ['Project B', '-$20', '$10', '$9', '$6'],
            ],
          },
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
              label: 'A. Problem 11-1: Project L Annuity NPV at 9%',
              detail: 'PVIFA(9%, 9) = [1 - 1.09^-9] / 0.09 = 5.995247. Multiply by the $12,000 annual inflow: PV(Inflows) = $12,000 × 5.995247 = $71,942.96. Subtract the $65,000 cost.',
              formulaLatex: '\\text{NPV}_L = -CF_0 + PMT\\left[\\frac{1 - (1+r)^{-n}}{r}\\right] = -65{,}000 + 12{,}000(5.995247) = \\$71{,}942.96 - \\$65{,}000 = \\$6{,}942.96',
              result: '$6,942.96',
            },
            {
              label: 'B1. Problem 11-6(a): Project A NPV at 5% ($M)',
              detail: 'Discount each irregular cash flow at 5%: PV_1 = 5/1.05 = $4.7619M; PV_2 = 10/1.05^2 = $9.0703M; PV_3 = 17/1.05^3 = $14.6852M. Sum = $28.5174M; subtract $25M outlay = $3.5174M.',
              formulaLatex: '\\text{NPV}_A(5\\%) = -25 + \\frac{5}{1.05} + \\frac{10}{1.05^2} + \\frac{17}{1.05^3} = -25 + 4.7619 + 9.0703 + 14.6852 = \\$3.52\\text{M}',
              result: '$3.52M',
            },
            {
              label: 'B2. Problem 11-6(a): Project B NPV at 10% ($M)',
              detail: 'Discount each irregular cash flow at 10%: PV_1 = 10/1.10 = $9.0909M; PV_2 = 9/1.10^2 = $7.4380M; PV_3 = 6/1.10^3 = $4.5079M. Sum = $21.0368M; subtract $20M outlay = $1.0368M.',
              formulaLatex: '\\text{NPV}_B(10\\%) = -20 + \\frac{10}{1.10} + \\frac{9}{1.10^2} + \\frac{6}{1.10^3} = -20 + 9.0909 + 7.4380 + 4.5079 = \\$1.04\\text{M}',
              result: '$1.04M',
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
      walkthrough: {
        title: 'Proof of Multiple IRRs on Non-Normal Project M',
        sourceRef: 'Brigham & Houston 15e · Section 11-4 (Figure 11.1)',
        scenario:
          '"To illustrate multiple IRRs, suppose a firm is considering a potential strip mine (Project M) that has a cost of $1.6 million and will produce a cash flow of $10 million at the end of Year 1. Then at the end of Year 2, the firm must spend $10 million to restore the land to its original condition." Expected cash flows ($M): Year 0 = -$1.6, End of Year 1 = +$10, End of Year 2 = -$10. Solve for Project M’s two IRRs and evaluate NPV at WACC = 10%.',
        steps: [
          {
            label: 'Step 1: Factor the Quadratic in x = 1 / (1 + IRR)',
            detail: 'Set NPV = -1.6 + 10x - 10x^2 = 0 where x = 1/(1+IRR). Dividing by -10 gives x^2 - x + 0.16 = 0, which factors cleanly into (x - 0.80)(x - 0.20) = 0, yielding two positive roots.',
            formulaLatex: 'x^2 - x + 0.16 = (x - 0.80)(x - 0.20) = 0 \\implies \\text{IRR}_1 = \\frac{1}{0.80} - 1 = 25\\%, \\quad \\text{IRR}_2 = \\frac{1}{0.20} - 1 = 400\\%',
            result: '25% and 400%',
          },
          {
            label: 'Step 2: Evaluate NPV Directly at 10% WACC (Why Only NPV Works)',
            detail: 'At WACC = 10%: NPV = -1.6 + 10/1.10 - 10/1.10^2 = -1.6 + 9.0909 - 8.2645 = -$0.7736M ≈ -$0.77M (REJECT!). Between 25% and 400% (e.g., at 100%): NPV = -1.6 + 5.0 - 2.5 = +$0.90M.',
            formulaLatex: '\\text{NPV}(10\\%) = -1.6 + \\frac{10}{1.10} - \\frac{10}{1.10^2} = -\\$0.77\\text{M} \\;\\;(\\text{Accept only if } 25\\% < \\text{WACC} < 400\\%)',
            result: '-$0.77M at 10% (Reject)',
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
            'Problem 11-2 (IRR): Refer to Problem 11-1: Project L costs $65,000, its expected cash inflows are $12,000 per year for 9 years, and its WACC is 9%. What is the project’s IRR?\n\nProblem 11-19 (Multiple IRRs and MIRR): A mining company is deciding whether to open a strip mine, which costs $2 million. Cash inflows of $13 million would occur at the end of Year 1. The land must be returned to its natural state at a cost of $12 million, payable at the end of Year 2. Find both IRRs of this non-normal cash flow stream (solve NPV = 0).',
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
              label: 'A. Problem 11-2: Project L IRR via Annuity Factor Bracketing',
              detail: 'Target PVIFA = 65,000 / 12,000 = 5.4167. Test r_1 = 11%: PVIFA(11%, 9) = 5.5370 (NPV_1 = +$1,444.57). Test r_2 = 12%: PVIFA(12%, 9) = 5.3282 (NPV_2 = -$1,061.00). Interpolate: 11% + (5.5370 - 5.4167)/(5.5370 - 5.3282) × 1% = 11.58% (exact = 11.57%).',
              formulaLatex: '\\text{IRR} \\approx 11\\% + \\frac{5.5370 - 5.4167}{5.5370 - 5.3282}(1\\%) = 11.58\\% \\;\\;(\\text{exact } 11.57\\%)',
              result: '11.57%',
            },
            {
              label: 'B1. Problem 11-19: Strip Mine Lower IRR (%)',
              detail: 'Set NPV = -2 + 13x - 12x^2 = 0 where x = 1/(1+IRR), giving 12x^2 - 13x + 2 = 0. Quadratic formula: x = [13 ± sqrt(169 - 96)] / 24 = (13 ± 8.5440) / 24. Using the plus root: x_1 = 21.5440 / 24 = 0.89767 → IRR_1 = 1/0.89767 - 1 = 11.40%.',
              formulaLatex: 'x_1 = \\frac{13 + \\sqrt{13^2 - 4(12)(2)}}{2(12)} = 0.89767 \\implies \\text{IRR}_1 = \\frac{1}{0.89767} - 1 = 11.4\\%',
              result: '11.4%',
            },
            {
              label: 'B2. Problem 11-19: Strip Mine Upper IRR (%)',
              detail: 'Using the minus root from x = (13 ± 8.5440) / 24: x_2 = 4.4560 / 24 = 0.18567 → IRR_2 = 1/0.18567 - 1 = 438.60%.',
              formulaLatex: 'x_2 = \\frac{13 - \\sqrt{73}}{24} = 0.18567 \\implies \\text{IRR}_2 = \\frac{1}{0.18567} - 1 = 438.6\\%',
              result: '438.6%',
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
      walkthrough: {
        title: 'Table 11.1 Projects S & L Crossover Rate = 11.98%',
        sourceRef: 'Brigham & Houston 15e · Section 11-5 (Figure 11.3)',
        scenario:
          'Using Table 11.1 cash flows—Project S: Year 0 = -$1,000, Year 1 = $500, Year 2 = $400, Year 3 = $300, Year 4 = $100 (IRR = 14.489%); Project L: Year 0 = -$1,000, Year 1 = $100, Year 2 = $300, Year 3 = $400, Year 4 = $675 (IRR = 13.549%)—find the exact crossover rate at which NPV_S = NPV_L.',
        steps: [
          {
            label: 'Step 1: Subtract Cash Flows Year by Year (ΔCF = L - S)',
            detail: 'ΔCF_0 = (-1,000) - (-1,000) = 0; ΔCF_1 = 100 - 500 = -400; ΔCF_2 = 300 - 400 = -100; ΔCF_3 = 400 - 300 = +100; ΔCF_4 = 675 - 100 = +575.',
            formulaLatex: '\\Delta CF = CF_L - CF_S = [0,\\; -400,\\; -100,\\; +100,\\; +575]',
            result: '[0, -400, -100, +100, +575]',
          },
          {
            label: 'Step 2: Bracket IRR(ΔCF) by Testing r = 11% and r = 12%',
            detail: 'At 11%: NPV(ΔCF) = -400/1.11 - 100/1.11^2 + 100/1.11^3 + 575/1.11^4 = -360.36 - 81.16 + 73.12 + 378.77 = +$10.37. At 12%: -357.14 - 79.72 + 71.18 + 365.42 = -$0.26. Interpolate to 11.975% (textbook rounds to 11.98%).',
            formulaLatex: 'r_{\\text{cross}} \\approx 11\\% + \\frac{10.37}{10.37 - (-0.26)}(1\\%) = 11.975\\% \\;\\;(\\approx 11.98\\%)',
            result: '11.98%',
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
            'Problem 11-6 (IRR): Your division is considering two projects with cash flows ($M): Project A = [-$25, $5, $10, $17] and Project B = [-$20, $10, $9, $6]. (b) What are the projects’ IRRs at each WACC (5%, 10%, 15%)?\n\nProblem 11-12 (IRR and NPV): A company is analyzing two mutually exclusive projects, S and L, with the cash flows shown in the table below. The company’s WACC is 8.5%. What is the NPV and IRR of the better project? (Hint: The better project may or may not be the one with the higher IRR.)',
          givenTable: {
            headers: ['Project', 'Year 0', 'Year 1', 'Year 2', 'Year 3', 'Year 4'],
            rows: [
              ['Project S', '-$1,000', '$870', '$250', '$25', '$25'],
              ['Project L', '-$1,000', '$0', '$250', '$400', '$845'],
            ],
          },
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
              label: 'A1. Problem 11-6: Project A IRR (%)',
              detail: 'Using CF_A = [-25, 5, 10, 17]: at r_1 = 10%, NPV_A = -25 + 4.5455 + 8.2645 + 12.7723 = +$0.5823M; at r_2 = 12%, NPV_A = -25 + 4.4643 + 7.9719 + 12.1003 = -$0.4635M. Interpolate: 10% + 2% × [0.5823 / (0.5823 + 0.4635)] = 11.11% (exact = 11.10%).',
              formulaLatex: '\\text{IRR}_A \\approx 10\\% + 2\\%\\left(\\frac{0.5823}{0.5823 - (-0.4635)}\\right) = 11.11\\% \\;\\;(\\text{exact } 11.10\\%)',
              result: '11.10%',
            },
            {
              label: 'A2. Problem 11-6: Project B IRR (%)',
              detail: 'Using CF_B = [-20, 10, 9, 6]: at r_1 = 13%, NPV_B = -20 + 8.8496 + 7.0483 + 4.1583 = +$0.0562M; at r_2 = 14%, NPV_B = -20 + 8.7719 + 6.9252 + 4.0498 = -$0.2530M. Interpolate: 13% + 1% × [0.0562 / (0.0562 + 0.2530)] = 13.18%.',
              formulaLatex: '\\text{IRR}_B \\approx 13\\% + 1\\%\\left(\\frac{0.0562}{0.0562 - (-0.2530)}\\right) = 13.18\\%',
              result: '13.18%',
            },
            {
              label: 'B1. Problem 11-12: Better Project NPV at 8.5% ($)',
              detail: 'Compare both NPVs at 8.5%: NPV_S = -1,000 + 870/1.085 + 250/1.085^2 + 25/1.085^3 + 25/1.085^4 = -1,000 + 801.84 + 212.36 + 19.57 + 18.04 = $51.82. NPV_L = -1,000 + 0 + 250/1.085^2 + 400/1.085^3 + 845/1.085^4 = -1,000 + 212.36 + 313.16 + 609.73 = $135.26. Project L wins ($135.26 > $51.82).',
              formulaLatex: '\\text{NPV}_L = -1{,}000 + \\frac{250}{1.085^2} + \\frac{400}{1.085^3} + \\frac{845}{1.085^4} = \\$135.26 \\;\\; (> \\text{NPV}_S = \\$51.82)',
              result: '$135.26',
            },
            {
              label: 'B2. Problem 11-12: IRR of Better Project L (%)',
              detail: 'Solve NPV_L = 0 for CF_L = [-1,000, 0, 250, 400, 845]. At r_1 = 12%: -1,000 + 199.30 + 284.71 + 537.01 = +$21.02. At r_2 = 13%: -1,000 + 195.79 + 277.22 + 518.25 = -$8.74. Interpolate: 12% + 1% × [21.02 / (21.02 + 8.74)] = 12.71% (exact = 12.70%, even though IRR_S = 12.85%).',
              formulaLatex: '\\text{IRR}_L \\approx 12\\% + 1\\%\\left(\\frac{21.02}{21.02 - (-8.74)}\\right) = 12.71\\% \\;\\;(\\text{exact } 12.70\\%)',
              result: '12.70%',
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
      walkthrough: {
        title: 'MIRR With Both Mid-Life & Final-Year Outflows (Problem 11-17 Project A)',
        sourceRef: 'Brigham & Houston 15e · Problem 11-17(c)',
        scenario:
          'From Problem 11-17: A company has an 11% WACC and is considering Project A with Year 0..7 cash flows of [-$300, -$387, -$193, -$100, $600, $600, $850, -$180]. What is Project A’s MIRR? Note both early and Period-7 negative cash flows.',
        steps: [
          {
            label: 'Step 1: Discount All Negative Cash Flows (t = 0, 1, 2, 3, AND 7) at 11%',
            detail: 'PV_Costs = 300 + 387/1.11 + 193/1.11^2 + 100/1.11^3 + 180/1.11^7 = 300 + 348.65 + 156.64 + 73.12 + 86.70 = $965.11.',
            formulaLatex: '\\text{PV}_{\\text{Costs}} = 300 + \\frac{387}{1.11} + \\frac{193}{1.11^2} + \\frac{100}{1.11^3} + \\frac{180}{1.11^7} = \\$965.11',
            result: '$965.11',
          },
          {
            label: 'Step 2: Compound All Positive Inflows (t = 4, 5, 6) Forward to t = 7 at 11%',
            detail: 'TV = 600(1.11)^3 + 600(1.11)^2 + 850(1.11)^1 = 820.58 + 739.26 + 943.50 = $2,503.34. Solve MIRR = (2,503.34 / 965.11)^(1/7) - 1 = 14.59%.',
            formulaLatex: '\\text{TV} = 2{,}503.34 \\implies \\text{MIRR}_A = \\left(\\frac{2{,}503.34}{965.11}\\right)^{1/7} - 1 = 14.59\\%',
            result: '14.59%',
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
            'Problem 11-3 (MIRR): Refer to Problem 11-1: Project L costs $65,000, its expected cash inflows are $12,000 per year for 9 years, and its WACC is 9%. What is the project’s MIRR?\n\nProblem 11-13 (MIRR): A firm is considering two mutually exclusive projects, X and Y, with the cash flows shown in the table below. The projects are equally risky, and their WACC is 11%. What is the MIRR of the project that maximizes shareholder value?\n\nProblem 11-19(d): Refer to the strip mine (cost $2M at t = 0, +$13M at Year 1, -$12M at Year 2). What is the project’s MIRR at WACC = 10%?',
          givenTable: {
            headers: ['Project', 'Year 0', 'Year 1', 'Year 2', 'Year 3', 'Year 4'],
            rows: [
              ['Project X', '-$1,000', '$110', '$300', '$430', '$700'],
              ['Project Y', '-$1,000', '$1,100', '$90', '$55', '$50'],
            ],
          },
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
              label: 'A. Problem 11-3: Project L MIRR at 9% (%)',
              detail: 'PV_Costs = $65,000 at t = 0. Compound the 9-year annuity at 9%: FVIFA(9%, 9) = (1.09^9 - 1)/0.09 = 13.021036 → TV = $12,000 × 13.021036 = $156,252.44. Solve (156,252.44 / 65,000)^(1/9) - 1 = 10.24%.',
              formulaLatex: '\\text{MIRR}_L = \\left(\\frac{12{,}000 \\times 13.021036}{65{,}000}\\right)^{1/9} - 1 = \\left(\\frac{156{,}252.44}{65{,}000}\\right)^{1/9} - 1 = 10.24\\%',
              result: '10.24%',
            },
            {
              label: 'B. Problem 11-13: Wealth-Maximizing Project MIRR at 11% (%)',
              detail: 'First identify the wealth winner via NPV at 11%: NPV_X = $118.11 vs. NPV_Y = -1,000 + 1,100/1.11 + 90/1.11^2 + 55/1.11^3 + 50/1.11^4 = $137.19, so Project Y wins. TV_Y = 1,100(1.11)^3 + 90(1.11)^2 + 55(1.11)^1 + 50 = 1,504.39 + 110.89 + 61.05 + 50.00 = $1,726.33. MIRR_Y = (1,726.33 / 1,000)^(1/4) - 1 = 14.63%.',
              formulaLatex: '\\text{MIRR}_Y = \\left(\\frac{1{,}726.33}{1{,}000}\\right)^{1/4} - 1 = 14.63\\%',
              result: '14.63%',
            },
            {
              label: 'C. Problem 11-19(d): Strip Mine MIRR at 10% (%)',
              detail: 'Discount both negative outflows (t = 0 and t = 2) at 10%: PV_Costs = 2 + 12/1.10^2 = 2 + 9.9174 = $11.9174M. Compound Year-1 inflow to Year 2: TV = 13(1.10)^1 = $14.30M. Solve (14.30 / 11.9174)^(1/2) - 1 = 9.54% (< 10% WACC, Reject!).',
              formulaLatex: '\\text{MIRR}_{11\\text{-}19} = \\left(\\frac{14.30}{11.9174}\\right)^{1/2} - 1 = 9.54\\%',
              result: '9.54%',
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
      walkthrough: {
        title: 'Regular vs. Discounted Payback (Problems 11-4 & 11-5 · Project L)',
        sourceRef: 'Brigham & Houston 15e · Problems 11-4 & 11-5',
        scenario:
          'Problems 11-4 & 11-5 (refer to 11-1): Project L costs $65,000, its expected cash inflows are $12,000 per year for 9 years, and its WACC is 9%. What is the project’s payback (11-4) and discounted payback (11-5)?',
        steps: [
          {
            label: 'Step 1: Regular Payback (Level Annuity Shortcut)',
            detail: 'Each year recovers $12,000. After Year 5 ($60,000 recovered), $65,000 - $60,000 = $5,000 remains unrecovered entering Year 6.',
            formulaLatex: '\\text{Payback} = 5 + \\frac{65{,}000 - 5(12{,}000)}{12{,}000} = 5 + \\frac{5{,}000}{12{,}000} = 5.42\\text{ years}',
            result: '5.42 yrs',
          },
          {
            label: 'Step 2: Discounted Payback at 9% WACC',
            detail: 'Cumulative PV of Years 1–7 = 12,000 × [(1 - 1.09^-7)/0.09] = 12,000 × 5.032953 = $60,395.44. Remaining balance = $65,000 - $60,395.44 = $4,604.56; Year 8 PV = 12,000 / 1.09^8 = $6,022.40.',
            formulaLatex: '\\text{Discounted Payback} = 7 + \\frac{4{,}604.56}{6{,}022.40} = 7.76\\text{ years}',
            result: '7.76 yrs',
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
            'From Brigham & Houston 15e Table 11.1 (Projects S and L with WACC = 10%), calculate (a) Regular Payback for Project S, (b) Regular Payback for Project L, (c) Discounted Payback for Project S, and (d) Discounted Payback for Project L (all in years).',
          givenTable: {
            headers: ['Project', 'Year 0', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Total Inflows'],
            rows: [
              ['Project S', '-$1,000', '$500', '$400', '$300', '$100', '$1,300'],
              ['Project L', '-$1,000', '$100', '$300', '$400', '$675', '$1,475'],
            ],
          },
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
              label: 'a. Project S Regular Payback (yrs)',
              detail: 'Cumulative undiscounted cash flows: Yr 0 = -$1,000; Yr 1 = -$500 (+$500); Yr 2 = -$100 (+$400). Recover the remaining $100 out of Year 3’s $300 inflow.',
              formulaLatex: 'PB_S = 2 + \\frac{1{,}000 - (500 + 400)}{300} = 2 + \\frac{100}{300} = 2.33\\text{ yrs}',
              result: '2.33 yrs',
            },
            {
              label: 'b. Project L Regular Payback (yrs)',
              detail: 'Cumulative undiscounted cash flows: Yr 0 = -$1,000; Yr 1 = -$900 (+$100); Yr 2 = -$600 (+$300); Yr 3 = -$200 (+$400). Recover the remaining $200 out of Year 4’s $675 inflow.',
              formulaLatex: 'PB_L = 3 + \\frac{1{,}000 - (100 + 300 + 400)}{675} = 3 + \\frac{200}{675} = 3.30\\text{ yrs}',
              result: '3.30 yrs',
            },
            {
              label: 'c. Project S Discounted Payback at 10% (yrs)',
              detail: 'Discounted inflows: PV_1 = 500/1.10 = $454.55; PV_2 = 400/1.10^2 = $330.58; PV_3 = 300/1.10^3 = $225.39. Cumulative PV after Yr 2 = 454.55 + 330.58 = $785.12, leaving $1,000 - $785.12 = $214.88 to recover in Yr 3.',
              formulaLatex: 'DPB_S = 2 + \\frac{214.88}{225.39} = 2.95\\text{ yrs}',
              result: '2.95 yrs',
            },
            {
              label: 'd. Project L Discounted Payback at 10% (yrs)',
              detail: 'Discounted inflows: PV_1 = $90.91; PV_2 = $247.93; PV_3 = $300.53; PV_4 = $461.03. Cumulative PV after Yr 3 = 90.91 + 247.93 + 300.53 = $639.37, leaving $1,000 - $639.37 = $360.63 to recover in Yr 4.',
              formulaLatex: 'DPB_L = 3 + \\frac{360.63}{461.03} = 3.78\\text{ yrs}',
              result: '3.78 yrs',
            },
          ],
        },
      },
    },
    {
      id: 'cb-c6',
      number: '06',
      title: 'Unequal Project Lives: Replacement Chain & Equivalent Annual Annuity (EAA) (Ch 12 · Sec. 12-7)',
      subtitle: 'Comparing mutually exclusive, repeatable projects with different lifespans.',
      intuition: [
        'Suppose mutually exclusive Machine W lasts 2 years (NPV = $20,661) and Machine WW lasts 4 years (NPV = $23,028), and both can be repeated at the end of their lives (Ch 12 ST-3 Wisconsin Dairy). Picking WW from raw 1-cycle NPVs commits the classic Unequal-Life Error—because Machine W gets replaced at t = 2 and generates ANOTHER cycle of value in Years 3–4!',
        'You have two exact cures in 15e Section 12-7: (1) Replacement Chain (Common Life): replicate shorter projects over the LCM horizon (e.g., two 2-year cycles of W → NPV = $37,736 > $23,028), or (2) Equivalent Annual Annuity (EAA): spread each project’s 1-cycle NPV into a level annual annuity over its own life (`EAA_W = $11,905/yr > EAA_WW = $7,265/yr`). CRITICAL CAVEAT: if replacement costs inflate (like Problem 12-15), use Replacement Chain with explicit inflated costs!',
      ],
      formulaLatex: '\\text{EAA} = \\frac{\\text{NPV}_{1\\text{-cycle}}}{\\left[\\frac{(1 + \\text{WACC})^{-n} - 1}{-\\text{WACC}}\\right]}',
      formulaNote: 'Exact same formula as Ch 5 Amortized Loan PMT = PV / PVIFA(r, n)! (15e Sec. 12-7)',
      symbolLegend: [
        {
          symbol: 'EAA',
          fullForm: 'Equivalent Annual Annuity',
          meaning: 'Converts a repeatable project’s 1-cycle NPV into an equivalent constant annual cash flow over its own life n so unequal-lived machines can be compared directly.',
          formula: 'EAA = NPV_{1-cycle} / PVIFA(WACC, n)',
        },
        {
          symbol: 'NPV_{1-cycle}',
          fullForm: 'Single-Cycle Net Present Value',
          meaning: 'Standard NPV of one full installation cycle (over life n years) before repeating.',
        },
        {
          symbol: 'LCM',
          fullForm: 'Least Common Multiple Horizon',
          meaning: 'Shared replacement horizon for the Replacement Chain method (e.g., 6 years for 2-yr vs. 3-yr projects).',
        },
        {
          symbol: 'n & WACC',
          fullForm: 'Single-Cycle Life & Cost of Capital',
          meaning: 'Project life n (e.g., 2 yrs vs. 3 yrs) and discount rate WACC used in PVIFA(WACC, n).',
        },
      ],
      deepExplanation: [
        'When two mutually exclusive projects are NOT repeatable (one-time opportunities), simply pick the higher single-cycle NPV. When they ARE repeatable at the end of their useful lives, raw 1-cycle NPVs unfairly handicap the shorter asset (15e Q 12-13).',
        'Assuming identical real replacement costs, Replacement Chain NPV over the LCM equals EAA discounted over that same LCM—so both approaches yield identical rankings. However, if inflation raises future replacement capital outlay (15e Problem 12-15 Rini Airlines), explicit Replacement Chain is required.',
      ],
      walkthrough: {
        title: 'Wisconsin Dairy Unequal Lives (Ch 12 ST-3)',
        sourceRef: 'Brigham & Houston 15e · Ch 12 ST-3 (App. A Verified)',
        scenario:
          'Wisconsin Dairy Inc. is deciding on its capital budget for the upcoming year. Among the projects being considered are two machines, W and WW. W costs $500,000 and will produce expected after-tax cash flows of $300,000 during the next 2 years. WW also costs $500,000, but it will produce after-tax cash flows of $165,000 during the next 4 years. Both projects have a 10% WACC. Compare (a) independent not repeatable, (b) mutually exclusive not repeatable, and (c) mutually exclusive & repeatable indefinitely via Replacement Chain and EAA.',
        steps: [
          {
            label: 'Step 1: Single-Cycle NPVs (Deceptive Raw Comparison)',
            detail: 'Using PVIFA(10%, 2) = 1.735537 and PVIFA(10%, 4) = 3.169865: NPV_W = -500,000 + 300,000(1.735537) = $20,661.16 vs. NPV_WW = -500,000 + 165,000(3.169865) = $23,027.80 (WW looks larger only because of 2 extra years!).',
            formulaLatex: '\\text{NPV}_{W,\\text{1-cycle}} = \\$20{,}661.16 < \\text{NPV}_{WW} = \\$23{,}027.80',
            result: 'W: $20,661.16 vs. WW: $23,027.80',
          },
          {
            label: 'Step 2: 4-Year Replacement Chain & EAA Verdict (W Wins Clearly!)',
            detail: 'Repeat W at t = 2: Chain NPV_W = 20,661.16 + 20,661.16/1.10^2 = 20,661.16 + 17,075.34 = $37,736.49 (> $23,027.80). By EAA: EAA_W = 20,661.16 / 1.735537 = $11,904.76/yr > EAA_WW = 23,027.80 / 3.169865 = $7,264.60/yr.',
            formulaLatex: '\\text{Chain NPV}_W = 20{,}661.16 + \\frac{20{,}661.16}{1.10^2} = \\$37{,}736.49, \\qquad \\text{EAA}_W = \\$11{,}904.76 > \\text{EAA}_{WW} = \\$7{,}264.60',
            result: 'Chain W: $37,736.49; EAA W: $11,904.76/yr',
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
            'Problem 12-5 (Equivalent Annual Annuity): Faleye Consulting is deciding which of two computer systems to purchase. It can purchase state-of-the-art equipment (System A) for $21,000, which will generate cash flows of $6,000 at the end of each of the next 6 years. Alternatively, the company can spend $11,000 for equipment that can be used for 3 years and will generate cash flows of $6,000 at the end of each year (System B). If the company’s WACC is 10% and both "projects" can be repeated indefinitely, which system should be chosen, and what is its EAA? (Compute both EAA_A and EAA_B.)\n\nProblem 12-14 (Unequal Lives): Overton Clothes Inc. is considering the replacement of its old, fully depreciated knitting machine. Two new models are available: (a) Machine 171-3, which has a cost of $171,000, a 3-year expected life, and after-tax cash flows (labor savings and depreciation) of $85,000 per year, and (b) Machine 356-6, which has a cost of $356,000, a 6-year life, and after-tax cash flows of $102,400 per year. Assume that both projects can be repeated. Knitting machine prices are not expected to rise because inflation will be offset by cheaper components (microprocessors) used in the machines. Assume that Overton’s WACC is 13%. Using the replacement chain and EAA approaches, find 171-3’s 6-year Chain NPV, 356-6’s NPV, and winning 356-6’s EAA.',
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
              label: 'A1. Problem 12-5: Faleye System A EAA (10%, 6 yrs)',
              detail: 'PVIFA(10%, 6) = (1 - 1.10^-6)/0.10 = 4.355261. NPV_A = -21,000 + 6,000(4.355261) = -21,000 + 26,131.56 = $5,131.56. Divide by PVIFA(10%, 6): EAA_A = 5,131.56 / 4.355261 = $1,178.25.',
              formulaLatex: '\\text{EAA}_A = \\frac{-21{,}000 + 6{,}000(4.355261)}{4.355261} = \\frac{5{,}131.56}{4.355261} = \\$1{,}178.25',
              result: '$1,178.25',
            },
            {
              label: 'A2. Problem 12-5: Faleye System B EAA (10%, 3 yrs)',
              detail: 'PVIFA(10%, 3) = (1 - 1.10^-3)/0.10 = 2.486852. NPV_B = -11,000 + 6,000(2.486852) = -11,000 + 14,921.11 = $3,921.11. Divide by PVIFA(10%, 3): EAA_B = 3,921.11 / 2.486852 = $1,576.74 (> $1,178.25, choose System B!).',
              formulaLatex: '\\text{EAA}_B = \\frac{-11{,}000 + 6{,}000(2.486852)}{2.486852} = \\frac{3{,}921.11}{2.486852} = \\$1{,}576.74',
              result: '$1,576.74',
            },
            {
              label: 'B1. Problem 12-14: Overton 171-3 6-Year Replacement Chain NPV (13%)',
              detail: 'PVIFA(13%, 3) = 2.361153. Single-cycle NPV_171 = -171,000 + 85,000(2.361153) = $29,697.97. Repeat Cycle 2 at t = 3: Chain NPV = 29,697.97 + 29,697.97 / 1.13^3 = 29,697.97 + 20,582.18 = $50,280.15.',
              formulaLatex: '\\text{Chain NPV}_{171\\text{-}3} = 29{,}697.97 + \\frac{29{,}697.97}{1.13^3} = \\$50{,}280.15',
              result: '$50,280.15',
            },
            {
              label: 'B2. Problem 12-14: Overton 356-6 6-Year NPV (13%)',
              detail: 'PVIFA(13%, 6) = (1 - 1.13^-6)/0.13 = 3.997550. NPV_356 = -356,000 + 102,400(3.997550) = -356,000 + 409,349.10 = $53,349.10 (> $50,280.15, choose Machine 356-6!).',
              formulaLatex: '\\text{NPV}_{356\\text{-}6} = -356{,}000 + 102{,}400(3.997550) = \\$53{,}349.10',
              result: '$53,349.10',
            },
            {
              label: 'B3. Problem 12-14: Winning Machine 356-6 EAA (13%, 6 yrs)',
              detail: 'Spread Machine 356-6’s 6-year NPV across 6 years using PVIFA(13%, 6) = 3.997550: EAA_356 = 53,349.10 / 3.997550 = $13,345.45/yr (beats 171-3’s EAA of $12,577.74/yr).',
              formulaLatex: '\\text{EAA}_{356\\text{-}6} = \\frac{53{,}349.10}{3.997550} = \\$13{,}345.45',
              result: '$13,345.45',
            },
          ],
        },
      },
    },
    {
      id: 'cb-c7',
      number: '07',
      title: 'Project Cash Flows, App. 12A MACRS & Replacement NPV (Ch 12 & App. 12A)',
      subtitle: 'Building CF_0..CF_N from scratch: opportunity costs, NOWC recovery, MACRS tax shields & after-tax salvage.',
      intuition: [
        'In real exam cases (Ch 12), project cash flows aren’t handed to you—you build them using Module 2’s tax & NOWC rules and discount them at Module 5’s WACC! At t = 0, include Equipment + Shipping/Installation + ΔNOWC + After-Tax Opportunity Cost (e.g. building sale value), while ALWAYS ignoring sunk R&D costs.',
        'In **Appendix 12A**, MACRS accelerates tax deductions (3-yr: 33%, 45%, 15%, 7%; 5-yr: 20%, 32%, 19%, 12%, 11%, 6%) over FULL Cost + Installation **without subtracting salvage value**. Because Remaining Book Value stays positive on early disposal, After-Tax Salvage = SV - T(SV - Remaining BV)—creating either a tax bill (if SV > BV) or a tax-loss refund (if SV < BV, like Bigbee 12-21!).',
      ],
      formulaLatex: '\\text{OCF}_t = \\text{EBITDA}(1 - T) + T(\\text{Depr}_t), \\qquad \\text{AT Salv} = SV - T(SV - BV_{\\text{rem}})',
      formulaNote: 'Brigham & Houston 15e Chapter 12 & Appendix 12A Project Cash Flow Estimation',
      symbolLegend: [
        {
          symbol: 'OCF_t',
          fullForm: 'Operating Cash Flow in Year t',
          meaning: 'After-tax project operating cash flow combining after-tax EBITDA plus the depreciation tax shield T(Depr_t).',
          formula: 'OCF_t = EBITDA(1 − T) + T(Depr_t)',
        },
        {
          symbol: 'EBITDA & T',
          fullForm: 'Operating Earnings Before D&A & Tax Rate',
          meaning: 'Incremental revenue minus cash operating costs (before depreciation), taxed at corporate marginal rate T.',
        },
        {
          symbol: 'MACRS & Depr_t',
          fullForm: 'Modified Accelerated Cost Recovery System & Year-t Depreciation',
          meaning: 'IRS front-loaded tax depreciation schedule (e.g., 3-yr MACRS: 33.33%, 44.45%, 14.81%, 7.41%).',
        },
        {
          symbol: 'Basis',
          fullForm: 'Depreciable Basis',
          meaning: 'Full installed cost = Equipment Price + Shipping + Installation (NEVER subtract salvage value under MACRS!).',
        },
        {
          symbol: 'SV & BV_rem',
          fullForm: 'Salvage Value & Remaining Book Value',
          meaning: 'SV is pre-tax resale price at project end; BV_rem is undepreciated basis left at disposal.',
        },
        {
          symbol: 'AT Salv',
          fullForm: 'After-Tax Salvage Cash Flow',
          meaning: 'Net cash received from selling the asset after paying tax on gain (or receiving tax refund if SV < BV_rem!).',
          formula: 'AT Salv = SV − T(SV − BV_rem)',
        },
        {
          symbol: 'ΔNOWC & |CF_0|',
          fullForm: 'Working Capital Investment & Initial Outlay',
          meaning: 'Initial working capital outlay ΔNOWC is spent at t = 0 inside |CF_0| and recovered dollar-for-dollar in the final year.',
        },
      ],
      deepExplanation: [
        'Under MACRS, half-year convention spreads a 3-year asset across 4 tax years [33%, 45%, 15%, 7%]. Faster Year 1–2 depreciation boosts the PV of Depreciation Tax Shields over Straight-Line (Problem 12-6).',
        'In Replacement Analysis (Darlington 12-20, Bigbee 12-21), evaluate ONLY incremental cash flows: Year-0 outlay includes net sale proceeds and tax gain/loss on the old machine, annual OCF uses ΔEBITDA(1 - T) + T(Depr_new - Depr_old), and terminal year subtracts any forgone after-tax salvage of the old machine.',
      ],
      walkthrough: {
        title: 'Relevant Initial Outlay & Opportunity Cost (Problem 12-1 · Tannen Industries)',
        sourceRef: 'Brigham & Houston 15e · Problem 12-1 (App. B Verified)',
        scenario:
          'Tannen Industries is considering an expansion requiring $18 million for equipment and $2 million for additional net operating working capital (T = 40%). The company spent and expensed $20,000 on research last year, and plans to house the project in an owned building that could be sold today for $1 million after taxes. Find the relevant Year-0 outlay.',
        steps: [
          {
            label: 'Step 1: Exclude Sunk Costs ($20,000 Prior R&D)',
            detail: 'Last year’s $20,000 research expense was already incurred regardless of accept/reject—zero incremental relevance.',
            formulaLatex: '\\text{Sunk R\\&D} = \\$0\\text{ relevant}',
            result: '$0 (excluded)',
          },
          {
            label: 'Step 2: Sum Equipment + ΔNOWC + After-Tax Building Opportunity Cost',
            detail: 'Equipment ($18M) + ΔNOWC ($2M) + forgone after-tax building sale ($1M) = $21.00M.',
            formulaLatex: '|CF_0| = \\text{Equip} + \\Delta\\text{NOWC} + \\text{Opp. Cost} = \\$18\\text{M} + \\$2\\text{M} + \\$1\\text{M} = \\$21.00\\text{M}',
            result: '$21.00M',
          },
        ],
        finalAnswer: 'Relevant Year-0 initial outlay |CF_0| = $21.00M (sunk $20k ignored)',
      },
      commonMistake: {
        trap: 'Subtracting expected Salvage Value from MACRS depreciable basis, or counting sunk costs while ignoring building opportunity costs',
        whyWrong: 'MACRS tables ALWAYS sum to 100% of Cost + Installation (never minus salvage), and opportunity cost is real forgone cash today.',
        howToAvoid: 'Write Basis = Cost + Install (no salvage subtracted!), ignore prior R&D, and include AT building sale value.',
      },
      practice: {
        mcq: {
          id: 'cb_c7_mcq',
          question:
            'In 15e Chapter 12 & Appendix 12A, when replacing an old machine with a new 3-year MACRS machine, which rule is 100% correct?',
          options: [
            'Depreciable basis = New Cost + Installation (without subtracting salvage), sunk past R&D is ignored, and selling the old machine below Book Value creates a Year-0 tax-loss refund',
            'Subtract expected Year-3 Salvage Value before applying [33%, 45%, 15%, 7%] MACRS percentages',
            'Include last year’s R&D expense inside Year-0 CF_0 and ignore building opportunity cost',
            'Selling an old machine below Book Value forces an extra cash tax payment at t = 0',
          ],
          correctIndex: 0,
          explanation:
            'MACRS always depreciates 100% of Cost + Installation, sunk costs are excluded, opportunity costs are included, and selling below BV yields +T(BV − Sale) tax savings.',
        },
        numerical: {
          id: 'cb_c7_num',
          title: 'Problems 12-1 & 12-6 · Initial Project Outlay & MACRS PV Advantage',
          sourceRef: '15e Problems 12-1 & 12-6 (App. B Verified)',
          difficulty: 'Challenge',
          marks: 9,
          prompt:
            'Problem 12-1 (Required Investment): Tannen Industries needs $18 million for equipment and $2 million for additional NOWC (T = 40%). It spent $20,000 on research last year, and will use an owned building salable for $1 million after taxes. Enter the relevant Year-0 outlay |CF_0| ($M).\n\nProblem 12-6 (Depreciation Methods): Charlene is evaluating a 4-year project requiring $800,000 of equipment. Compare 4-year Straight-Line ($200,000/yr) vs. 3-year MACRS [33%, 45%, 15%, 7%]. WACC = 8% and tax rate = 35%. How much higher is the NPV using MACRS ($)?',
          parts: [
            { id: 'tannen_cf0', label: 'A. Tannen relevant Year-0 outlay |CF_0| ($M)', unit: '$M', expected: 21.0, tolerance: 0.05, decimals: 2 },
            { id: 'macrs_adv', label: 'B. PV tax-shield advantage of MACRS ($)', unit: '$', expected: 9478.91, tolerance: 25, decimals: 2 },
          ],
          hints: [
            '12-1: $18M + $2M + $1M opportunity cost = $21.00M ($20k sunk cost ignored).',
            '12-6: Yearly MACRS depr = [$264k, $360k, $120k, $56k] vs SL $200k → ΔDepr = [+64k, +160k, -80k, -144k] × 0.35 → discount at 8%!',
          ],
          solutionSteps: [
            {
              label: 'A. Problem 12-1: Tannen Relevant Year-0 Outlay ($M)',
              detail: 'Include Equipment ($18M) + ΔNOWC ($2M) + After-tax building opportunity cost ($1M) = $21.00M. Exclude last year’s $20,000 sunk R&D expense.',
              formulaLatex: '|CF_0| = \\$18.00\\text{M} + \\$2.00\\text{M} + \\$1.00\\text{M} = \\$21.00\\text{M}',
              result: '$21.00M',
            },
            {
              label: 'B. Problem 12-6: Accelerated MACRS PV Tax-Shield Advantage at 8% ($)',
              detail: 'MACRS depr on $800k = [$264,000; $360,000; $120,000; $56,000] vs. SL $200,000/yr → ΔDepr = [+$64,000; +$160,000; -$80,000; -$144,000]. Multiply by T = 35% → ΔTaxShield = [+$22,400; +$56,000; -$28,000; -$50,400]. Discount at 8%: 22,400/1.08 + 56,000/1.08^2 - 28,000/1.08^3 - 50,400/1.08^4 = 20,740.74 + 48,010.97 - 22,227.30 - 37,045.50 = $9,478.91.',
              formulaLatex: '\\text{NPV}(\\Delta\\text{Shield}) = \\frac{22{,}400}{1.08} + \\frac{56{,}000}{1.08^2} - \\frac{28{,}000}{1.08^3} - \\frac{50{,}400}{1.08^4} = \\$9{,}478.91',
              result: '$9,478.91',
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
    {
      id: 'cb-trap-macrs',
      title: 'Trap #4: Subtracting Salvage Value From MACRS Basis (or Missing Remaining BV)',
      summary:
        'Deducting expected Year-3 Salvage Value from Cost + Installation before applying [33%, 45%, 15%, 7%] MACRS rates.',
      whyItFails:
        'Under IRS MACRS rules (15e App. 12A), you depreciate 100% of Cost + Installation; stopping at Year 3 leaves 7% Book Value so After-Tax Salvage = SV − T(SV − BV_rem).',
      fixSummary:
        'MACRS Basis = Cost + Installation (NEVER minus salvage!). Check BV_rem on disposal.',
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
      title: 'Inflation-Adjusted Replacement Chain vs. EAA Trap (Problem 12-15 · Rini Airlines)',
      sourceRef: 'Brigham & Houston 15e · Problem 12-15 (Sec. 12-7)',
      description:
        'Rini Airlines will serve a 10-year route and must choose repeatable 5-year Plane A (-$95M initial, $35M/yr, rising to -$105M if replaced at t = 5) or 10-year Plane B (-$112M initial, $25M/yr) at WACC = 9%.',
      givenData: ['Plane A: -$95M at t=0, -$105M at t=5, +$35M/yr × 10', 'Plane B: -$112M at t=0, +$25M/yr × 10', 'WACC = 9%'],
      steps: [
        {
          label: 'Step 1: Why EAA Would Mislead Here (Explicit 10-Year Timeline)',
          detail: 'Plane A’s replacement cost rises by $10M ($105M vs. $95M) at t = 5 due to inflation, violating EAA’s constant replacement-cost assumption. Combine Year-5 inflow (+$35M) and Year-5 replacement outlay (-$105M) into net CF_5 = -$70M.',
          formulaLatex: 'CF_A = [-95,\\; 35,\\; 35,\\; 35,\\; 35,\\; (35 - 105),\\; 35,\\; 35,\\; 35,\\; 35,\\; 35]',
          result: 't = 5 net CF_A = -$70M',
        },
        {
          label: 'Step 2: Compare 10-Year Replacement Chain NPVs at 9%',
          detail: 'PVIFA(9%, 10) = 6.417658. Plane A: -95 + 35(6.417658) - 105/1.09^5 = -95 + 224.62 - 68.24 = $61.38M. Plane B: -112 + 25(6.417658) = -112 + 160.44 = $48.44M.',
          formulaLatex: '\\text{NPV}_{A,\\text{chain}} = -95 + 35(6.417658) - \\frac{105}{1.09^5} = \\$61.38\\text{M} \\;\\; (> \\text{NPV}_B = \\$48.44\\text{M})',
          result: 'Plane A: $61.38M > Plane B: $48.44M',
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
      title: 'Problems 11-22 & 12-13 · Reverse-Solved MIRR Outflow & Crockett Unequal Lives',
      sourceRef: '15e Problems 11-22 & 12-13 (App. B Verified)',
      difficulty: 'Challenge',
      marks: 10,
      prompt:
        'Problem 11-22 (MIRR): A project has the cash flows shown in the table below. This project requires two outflows at Years 0 and 2, but the remaining cash flows are positive. Its WACC is 10%, and its MIRR is 14.14%. What is the Year 2 cash outflow magnitude |X|?\n\nProblem 12-13 (Unequal Lives): Crockett Graphic Designs Inc. is considering two mutually exclusive projects. Both projects require an initial investment of $11,000 and are typical average-risk projects for the firm. Project A has an expected life of 2 years with after-tax cash inflows of $8,000 and $10,000 at the end of Years 1 and 2, respectively. Project B has an expected life of 4 years with after-tax cash inflows of $5,500 at the end of each of the next 4 years. The firm’s WACC is 12%.\nb. Assume that the projects can be repeated and that there are no anticipated changes in the cash flows. Use the replacement chain analysis to determine the NPV of the project selected (Project A).\nc. Using the equivalent annual annuity (EAA) method, compute EAA_A and EAA_B.',
      givenTable: {
        headers: ['Year 0', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
        rows: [['-$500', '$202', '$X (outflow)', '$196', '$350', '$451']],
      },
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
          label: 'A. Problem 11-22: Reverse-Solve Year-2 Outflow |X| ($)',
          detail: 'Compound positive inflows (t = 1, 3, 4, 5) to t = 5 at 10%: TV = 202(1.10)^4 + 196(1.10)^2 + 350(1.10)^1 + 451 = 295.75 + 237.16 + 385.00 + 451.00 = $1,368.91. Using MIRR = 14.14%: PV_Costs = 1,368.91 / 1.1414^5 = $706.62. Subtract $500 at t = 0: PV(|X|) = 706.62 - 500 = $206.62 = |X|/1.10^2 → |X| = 206.62 × 1.21 = $250.01.',
          formulaLatex: '\\text{PV}_{\\text{Costs}} = \\frac{1{,}368.91}{1.1414^5} = 706.62 \\implies |X| = (706.62 - 500) \\times 1.10^2 = \\$250.01',
          result: '$250.01',
        },
        {
          label: 'B1. Problem 12-13(c): Crockett Project A EAA at 12% ($)',
          detail: 'First find Project A’s 2-year single-cycle NPV: NPV_A = -11,000 + 8,000/1.12 + 10,000/1.12^2 = -11,000 + 7,142.86 + 7,971.94 = $4,114.80. Divide by PVIFA(12%, 2) = 1.690051 → EAA_A = 4,114.80 / 1.690051 = $2,434.72.',
          formulaLatex: '\\text{EAA}_A = \\frac{4{,}114.80}{1.690051} = \\$2{,}434.72',
          result: '$2,434.72',
        },
        {
          label: 'B2. Problem 12-13(b): Crockett Project A 4-Year Replacement Chain NPV ($)',
          detail: 'Repeat Project A’s $4,114.80 cycle at t = 2 to match Project B’s 4-year horizon: Chain NPV_A = 4,114.80 + 4,114.80/1.12^2 = 4,114.80 + 3,280.29 = $7,395.09 (> NPV_B = $5,705.42).',
          formulaLatex: '\\text{Chain NPV}_A = 4{,}114.80 + \\frac{4{,}114.80}{1.12^2} = \\$7{,}395.09',
          result: '$7,395.09',
        },
        {
          label: 'B3. Problem 12-13(c): Crockett Project B EAA at 12% ($)',
          detail: 'PVIFA(12%, 4) = 3.037349. NPV_B = -11,000 + 5,500(3.037349) = -11,000 + 16,705.42 = $5,705.42. Divide by PVIFA(12%, 4): EAA_B = 5,705.42 / 3.037349 = $1,878.42 (< EAA_A = $2,434.72, so A wins!).',
          formulaLatex: '\\text{EAA}_B = \\frac{5{,}705.42}{3.037349} = \\$1{,}878.42',
          result: '$1,878.42',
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
      id: 'cb_p8',
      title: 'Unequal Lives With Rising Replacement Cost (Lesseig 12-16)',
      sourceRef: 'Brigham & Houston 15e, Ch. 12 · Problem 12-16',
      difficulty: 'Challenge',
      marks: 15,
      prompt:
        'Problem 12-16 (Replacement Chain): The Lesseig Company has an opportunity to invest in one of two mutually exclusive machines that will produce a product the company will need for the next 8 years. Machine A costs $8.9 million but will provide after-tax inflows of $4.5 million per year for 4 years. If Machine A were replaced, its cost would be $9.8 million due to inflation and its cash inflows would increase to $4.7 million due to production efficiencies. Machine B costs $13.9 million and will provide after-tax inflows of $4.3 million per year for 8 years. If the WACC is 9%, find the 8-year NPV of Machine A and Machine B to determine which machine should be acquired.',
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
          label: 'Machine A 8-Year Replacement Chain NPV at 9% ($M)',
          detail: 'PVIFA(9%, 4) = (1 - 1.09^-4)/0.09 = 3.239720. Cycle 1 (t=0..4): NPV_1 = -8.9 + 4.5(3.239720) = $5.6787M. Cycle 2 (t=4..8) valued at t=4: NPV_2 = -9.8 + 4.7(3.239720) = $5.4267M; discount 4 years back to t=0: 5.4267 / 1.09^4 = $3.8444M. Total 8-yr Chain NPV = 5.6787 + 3.8444 = $9.52M.',
          formulaLatex: '\\text{NPV}_{A,\\text{chain}} = \\left[-8.9 + 4.5(3.239720)\\right] + \\frac{-9.8 + 4.7(3.239720)}{1.09^4} = 5.6787 + 3.8444 = \\$9.52\\text{M}',
          result: '$9.52M',
        },
        {
          label: 'Machine B Direct 8-Year NPV at 9% ($M)',
          detail: 'PVIFA(9%, 8) = (1 - 1.09^-8)/0.09 = 5.534819. NPV_B = -13.9 + 4.3(5.534819) = -13.9 + 23.7997 = $9.90M (> $9.52M, choose Machine B!).',
          formulaLatex: '\\text{NPV}_B = -13.9 + 4.3(5.534819) = \\$9.90\\text{M}',
          result: '$9.90M',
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
      title: 'Overton Clothes Full Comparison (12-14), Unequal Lives (12-17) & Utility Mitigation (11-9)',
      sourceRef: 'Brigham & Houston 15e, Ch. 11 & 12 · Problems 12-14, 12-17 & 11-9 (App. B Verified)',
      difficulty: 'Challenge',
      marks: 18,
      prompt:
        'Problem 12-14 (Unequal Lives): Overton Clothes Inc. is considering the replacement of its old, fully depreciated knitting machine. Two new models are available: (a) Machine 171-3, which has a cost of $171,000, a 3-year expected life, and after-tax cash flows (labor savings and depreciation) of $85,000 per year, and (b) Machine 356-6, which has a cost of $356,000, a 6-year life, and after-tax cash flows of $102,400 per year. Assume that both projects can be repeated, and Overton’s WACC is 13%. Find 171-3’s 6-year Chain NPV, 356-6’s 6-year NPV, and winning 356-6’s EAA.\n\nProblem 12-17 (Equivalent Annual Annuity): A firm has two mutually exclusive investment projects to evaluate (cash flows in table below). Projects X and Y are equally risky and may be repeated indefinitely. If the firm’s WACC is 10%, find the NPV and EAA of Project X (the project that adds the most value to the firm).\n\nProblem 11-9 (Ethical Considerations): An electric utility is considering a new power plant in northern Arizona (WACC = 17%). Without mitigation, the plant costs $240M and yields $80M/yr for 5 years. Spending an additional $40M at Year 0 ($280M total) to mitigate air pollution increases annual inflows to $84M for 5 years. Find the NPV ($M) with mitigation.',
      givenTable: {
        headers: ['Time', 'Cash Flow X', 'Cash Flow Y'],
        rows: [
          ['0', '($80,000)', '($75,000)'],
          ['1', '$40,000', '$35,000'],
          ['2', '$60,000', '$35,000'],
          ['3', '$70,000', '$35,000'],
          ['4', '—', '$35,000'],
          ['5', '—', '$5,000'],
        ],
      },
      parts: [
        { id: 'cb_p11_a', label: '12-14: Model 171-3 6-yr Chain NPV ($)', unit: '$', expected: 50280.15, tolerance: 50, decimals: 2 },
        { id: 'cb_p11_b', label: '12-14: Model 356-6 6-yr NPV ($)', unit: '$', expected: 53349.10, tolerance: 50, decimals: 2 },
        { id: 'cb_p11_c', label: '12-14: Model 356-6 winning EAA ($/yr)', unit: '$', expected: 13345.45, tolerance: 15, decimals: 2 },
        { id: 'cb_p11_d', label: '12-17: Project X 3-yr NPV ($)', unit: '$', expected: 58542.45, tolerance: 50, decimals: 2 },
        { id: 'cb_p11_e', label: '12-17: Project X winning EAA ($/yr)', unit: '$', expected: 23540.79, tolerance: 25, decimals: 2 },
        { id: 'cb_p11_f', label: '11-9: Plant NPV with mitigation @ 17% ($M)', unit: '$M', expected: -11.25, tolerance: 0.1, decimals: 2 },
      ],
      hints: [
        '12-14: Model 171-3 1-cycle NPV = −171k + 85k×PVIFA(13%,3) = −171k + 85k×2.3611525 = $29,697.97 → 6-yr Chain = 29,697.97(1 + 1/1.13^3) = $50,280.15 (< 356-6’s $53,349.10!).',
        '12-17: NPV_X = $58,542.45 → EAA_X = 58,542.45 / PVIFA(10%, 3) = 58,542.45 / 2.48685 = $23,540.79 (beats Y’s EAA $10,301).',
      ],
      manualFormula: 'Chain_3→6 = NPV_3(1 + (1+r)^{-3}); EAA = NPV / PVIFA(r, n)',
      solutionSteps: [
        {
          label: '12-14: Model 171-3 6-Year Replacement Chain NPV at 13% ($)',
          detail: 'PVIFA(13%, 3) = 2.361153. Single-cycle NPV_171 = -171,000 + 85,000(2.361153) = $29,697.97. Repeat Cycle 2 at t = 3: Chain NPV = 29,697.97 + 29,697.97/1.13^3 = 29,697.97 + 20,582.18 = $50,280.15.',
          formulaLatex: '\\text{Chain NPV}_{171\\text{-}3} = 29{,}697.97 + \\frac{29{,}697.97}{1.13^3} = \\$50{,}280.15',
          result: '$50,280.15',
        },
        {
          label: '12-14: Model 356-6 6-Year NPV at 13% ($)',
          detail: 'PVIFA(13%, 6) = 3.997550. NPV_356 = -356,000 + 102,400(3.997550) = -356,000 + 409,349.10 = $53,349.10 (> $50,280.15, choose Model 356-6!).',
          formulaLatex: '\\text{NPV}_{356\\text{-}6} = -356{,}000 + 102{,}400(3.997550) = \\$53{,}349.10',
          result: '$53,349.10',
        },
        {
          label: '12-14: Winning Model 356-6 EAA ($/yr)',
          detail: 'Divide Model 356-6’s 6-year NPV by PVIFA(13%, 6) = 3.997550: EAA_356 = 53,349.10 / 3.997550 = $13,345.45/yr (beats 171-3’s EAA of $12,577.74/yr).',
          formulaLatex: '\\text{EAA}_{356\\text{-}6} = \\frac{53{,}349.10}{3.997550} = \\$13{,}345.45',
          result: '$13,345.45',
        },
        {
          label: '12-17: Project X 3-Year NPV at 10% ($)',
          detail: 'Discount Project X inflows at 10%: 40,000/1.10 = $36,363.64; 60,000/1.10^2 = $49,586.78; 70,000/1.10^3 = $52,592.04. Sum = $138,542.45; subtract $80,000 outlay = $58,542.45.',
          formulaLatex: '\\text{NPV}_X = -80{,}000 + \\frac{40{,}000}{1.10} + \\frac{60{,}000}{1.10^2} + \\frac{70{,}000}{1.10^3} = \\$58{,}542.45',
          result: '$58,542.45',
        },
        {
          label: '12-17: Winning Project X EAA ($/yr)',
          detail: 'PVIFA(10%, 3) = (1 - 1.10^-3)/0.10 = 2.486852. Divide Project X’s 3-year NPV by 2.486852: EAA_X = 58,542.45 / 2.486852 = $23,540.79/yr (beats Project Y’s EAA of $10,301/yr).',
          formulaLatex: '\\text{EAA}_X = \\frac{58{,}542.45}{2.486852} = \\$23{,}540.79',
          result: '$23,540.79',
        },
        {
          label: '11-9: Utility Plant NPV With Mitigation at 17% ($M)',
          detail: 'PVIFA(17%, 5) = (1 - 1.17^-5)/0.17 = 3.199346. With mitigation ($280M outlay, $84M/yr inflow): NPV = -280 + 84(3.199346) = -280 + 268.7451 = -$11.25M (compared to +$15.95M without mitigation).',
          formulaLatex: '\\text{NPV}_{11\\text{-}9,\\text{mitig}} = -280 + 84(3.199346) = -\\$11.25\\text{M}',
          result: '-$11.25M',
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
    {
      id: 'tcja_p3',
      title: 'Ch 12 ST-2 · 3-Year MACRS Printer Cartridge Project & After-Tax Salvage NPV',
      sourceRef: '15e Ch 12 ST-2 (App. A Verified)',
      difficulty: 'Challenge',
      marks: 11,
      prompt:
        'Ch 12 ST-2 (Project and Risk Analysis): As a financial analyst, you must evaluate a proposed project to produce printer cartridges. The equipment would cost $55,000, plus $10,000 for installation. Annual sales would be 4,000 units at a price of $50 per cartridge, and the project’s life would be 3 years. Current assets would increase by $5,000 and payables by $3,000. At the end of 3 years, the equipment could be sold for $10,000. Depreciation would be based on the MACRS 3-year class, so the applicable rates would be 33%, 45%, 15%, and 7%. Variable costs would be 70% of sales revenues, fixed costs excluding depreciation would be $30,000 per year, the marginal tax rate is 40%, and the corporate WACC is 11%.\na. What is the required investment, that is, the Year 0 project cash flow magnitude |CF_0|?\nc. What is the Year 2 operating cash flow CF_2, and the Year 3 after-tax salvage value (excluding recovery of NOWC)?\nd. If the project is of average risk, what is its NPV?',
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
          label: 'a. Year-0 Initial Outlay Magnitude |CF_0| ($)',
          detail: 'Equipment ($55,000) + Installation ($10,000) = $65,000 MACRS depreciable basis (do NOT subtract salvage). Add ΔNOWC = ΔCurrent Assets ($5,000) - ΔPayables ($3,000) = $2,000 → |CF_0| = 65,000 + 2,000 = $67,000.',
          formulaLatex: '|CF_0| = \\$55{,}000 + \\$10{,}000 + (\\$5{,}000 - \\$3{,}000) = \\$67{,}000',
          result: '$67,000',
        },
        {
          label: 'b. Year-2 Operating Cash Flow CF_2 ($)',
          detail: 'Annual Sales = 4,000 × $50 = $200,000; Variable costs (70%) = $140,000; Fixed costs = $30,000 → EBITDA = 200,000 - 140,000 - 30,000 = $30,000/yr. Year-2 MACRS Depr = 45% × $65,000 = $29,250. OCF_2 = 30,000(1 - 0.40) + 0.40(29,250) = 18,000 + 11,700 = $29,700.',
          formulaLatex: 'CF_2 = \\text{EBITDA}(1 - T) + T(\\text{Depr}_2) = 30{,}000(0.60) + 0.40(29{,}250) = 18{,}000 + 11{,}700 = \\$29{,}700',
          result: '$29,700',
        },
        {
          label: 'c. After-Tax Salvage Value at Year 3 ($)',
          detail: 'After 3 years of 3-year MACRS (33% + 45% + 15% = 93% depreciated), Remaining Book Value BV_3 = 7% × $65,000 = $4,550. Tax on salvage gain = 0.40 × ($10,000 - $4,550) = 0.40 × $5,450 = $2,180. AT Salvage = $10,000 - $2,180 = $7,820.',
          formulaLatex: '\\text{AT Salvage} = SV - T(SV - BV_3) = 10{,}000 - 0.40(10{,}000 - 4{,}550) = \\$7{,}820',
          result: '$7,820',
        },
        {
          label: 'd. Project NPV at 11% WACC ($)',
          detail: 'Compute OCF_1 = 18,000 + 0.40(65,000 × 33%) = 18,000 + 8,580 = $26,580; OCF_3 = 18,000 + 0.40(65,000 × 15%) = 18,000 + 3,900 = $21,900. Add ATSV ($7,820) + NOWC recovery ($2,000) → CF_3 = $31,720. Discount at 11%: -67,000 + 26,580/1.11 + 29,700/1.11^2 + 31,720/1.11^3 = -67,000 + 23,945.95 + 24,105.19 + 23,193.39 = $4,244.52.',
          formulaLatex: '\\text{NPV} = -67{,}000 + \\frac{26{,}580}{1.11} + \\frac{29{,}700}{1.11^2} + \\frac{31{,}720}{1.11^3} = \\$4{,}244.52',
          result: '$4,244.52',
        },
      ],
    },
    {
      id: 'tcja_p9',
      title: 'Allied Food Products Lemon Juice Integrated Case (Base vs. 5% Inflation · Ch 12-23)',
      sourceRef: 'Brigham & Houston 15e, Ch. 12 · Integrated Case 12-23(a–h)',
      difficulty: 'Challenge',
      marks: 20,
      prompt:
        'Integrated Case 12-23 (Allied Food Products): Allied Food Products is considering expanding into the fruit juice business with a new fresh lemon juice product in an unused, fully depreciated owned building (no alternative use in part c). The required equipment costs $200,000, plus $40,000 for shipping and installation (3-year MACRS: 33%, 45%, 15%, 7%). Inventories rise by $25,000 while accounts payable increase by $5,000 at t = 0 (recovered at t = 4). Expected life is 4 years with Year-4 salvage value = $25,000, unit sales = 100,000/yr at $2.00/unit, cash operating costs = 60% of sales, tax rate = 40%, and WACC = 10%. In part (h), when 5% annual inflation affects revenues and cash operating costs (Table IC 12.2), Project FCFs for Years 1–4 are [$82.1k, $96.1k, $70.0k, $100.1k]. Compute (a) Year-0 outlay |CF_0| ($k), (a) Base Year-2 operating CF ($k), (c) Base-case NPV ($k) and IRR (%), and (h) 5%-Inflation NPV ($k) and MIRR (%).',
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
          label: '12-23a: Total Year-0 Outlay |CF_0| ($k)',
          detail: 'Equipment ($200k) + Shipping & Installation ($40k) = $240k MACRS Basis. Add ΔNOWC = ΔInventories ($25k) - ΔPayables ($5k) = $20k → |CF_0| = 240 + 20 = $260.0k (owned building has no alternative use).',
          formulaLatex: '|CF_0| = 200 + 40 + (25 - 5) = \\$260.0\\text{k}',
          result: '$260.0k',
        },
        {
          label: '12-23a: Base Year-2 Operating Cash Flow ($k)',
          detail: 'Sales = 100k × $2.00 = $200k; Cash operating costs (60%) = $120k → Base EBITDA = $80k/yr. Year-2 MACRS Depr = 45% × $240k = $108.0k. OCF_2 = 80(1 - 0.40) + 0.40(108.0) = 48.0 + 43.2 = $91.2k.',
          formulaLatex: 'OCF_2 = 80(0.60) + 0.40(240 \\times 0.45) = 48.0 + 43.2 = \\$91.2\\text{k}',
          result: '$91.2k',
        },
        {
          label: '12-23c: Base-Case NPV at 10% ($k)',
          detail: 'MACRS Depr = [79.2, 108.0, 36.0, 16.8] ($k) → OCF_{1..4} = 48 + 0.40(Depr) = [79.68, 91.20, 62.40, 54.72]. At t = 4 (BV_4 = 0), add ATSV = 25(1 - 0.40) = $15.0k and NOWC recovery ($20.0k) → CF_4 = $89.72k. Discount at 10%: -260 + 79.68/1.10 + 91.20/1.10^2 + 62.40/1.10^3 + 89.72/1.10^4 = -260 + 72.44 + 75.37 + 46.88 + 61.28 = -$4.03k.',
          formulaLatex: '\\text{NPV}_{\\text{base}} = -260 + \\frac{79.68}{1.10} + \\frac{91.20}{1.10^2} + \\frac{62.40}{1.10^3} + \\frac{89.72}{1.10^4} = -\\$4.03\\text{k}',
          result: '-$4.03k',
        },
        {
          label: '12-23c: Base-Case IRR (%)',
          detail: 'Using Base CFs = [-260, 79.68, 91.20, 62.40, 89.72]: at 9%, NPV = +$1.61k; at 10%, NPV = -$4.03k. Interpolate: 9% + 1.61/(1.61 + 4.03) = 9.29% (exact = 9.28% < 10%, mismatch with nominal WACC!).',
          formulaLatex: '\\text{IRR}_{\\text{base}} \\approx 9\\% + 1\\%\\left(\\frac{1.61}{1.61 - (-4.03)}\\right) = 9.29\\% \\;\\;(\\text{exact } 9.28\\%)',
          result: '9.28%',
        },
        {
          label: '12-23h: 5%-Inflation NPV at 10% ($k)',
          detail: 'Using Table IC 12.2 nominal FCFs [-260, 82.1, 96.1, 70.0, 100.1] ($k): -260 + 82.1/1.10 + 96.1/1.10^2 + 70.0/1.10^3 + 100.1/1.10^4 = -260 + 74.64 + 79.42 + 52.59 + 68.37 = $15.02k (Accept!).',
          formulaLatex: '\\text{NPV}_{\\text{infl}} = -260 + \\frac{82.1}{1.10} + \\frac{96.1}{1.10^2} + \\frac{70.0}{1.10^3} + \\frac{100.1}{1.10^4} = \\$15.02\\text{k}',
          result: '$15.02k',
        },
        {
          label: '12-23h: 5%-Inflation MIRR at 10% (%)',
          detail: 'Compound the 5%-inflated inflows to t = 4 at 10%: TV = 82.1(1.10)^3 + 96.1(1.10)^2 + 70.0(1.10)^1 + 100.1 = 109.28 + 116.28 + 77.00 + 100.10 = $402.66k. Solve (402.66 / 260)^(1/4) - 1 = 11.56%.',
          formulaLatex: '\\text{MIRR}_{\\text{infl}} = \\left(\\frac{402.66}{260}\\right)^{1/4} - 1 = 11.56\\%',
          result: '11.56%',
        },
      ],
    },
    {
      id: 'tcja_p10',
      title: 'Replacement Capital Budgeting: Straight-Line Old vs. MACRS New (12-20 & 12-10)',
      sourceRef: 'Brigham & Houston 15e, Ch. 12 · Problems 12-20 & 12-10 (App. B Verified)',
      difficulty: 'Challenge',
      marks: 20,
      prompt:
        'Problem 12-20 (Replacement Analysis): The Darlington Equipment Company purchased a machine 5 years ago at a cost of $85,000. The machine had an expected life of 10 years at purchase and is depreciated straight-line by $8,500 per year (current BV = $42,500). If not replaced, it can be sold for $15,000 at the end of its useful life. A new machine can be purchased for $170,000 including installation, will reduce cash operating expenses by $40,000 per year over its 5-year life, has zero salvage value, and uses 3-year MACRS [33%, 45%, 15%, 7%]. The old machine can be sold today for $55,000, T = 40%, WACC = 9%. Find (a) Year-0 outlay magnitude |CF_0| ($), (b) incremental Year-1 and Year-5 CFs ($), and (c) NPV ($).\n\nProblem 12-10 (Replacement Analysis): The Dauten Toy Corporation uses a machine purchased 2 years ago (6 years remaining life, current BV = $2,100, straight-line depr = $350/yr, can sell today for $2,500 or $500 at Year 6). A replacement machine costs $8,000, has a 6-year life, $800 Year-6 salvage value, uses 5-year MACRS [20%, 32%, 19%, 12%, 11%, 6%], raises sales $1,000/yr, cuts operating costs $1,500/yr, and raises inventories $2,000 while AP rises $500. Tax rate = 40%, WACC = 11%. Find Dauten’s Year-0 outlay |CF_0| ($) and Replacement NPV ($).',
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
          label: '12-20a: Darlington Year-0 Outlay Magnitude |CF_0| ($)',
          detail: 'New machine (-$170,000) + Old machine sale (+$55,000) - Tax on gain 0.40 × ($55,000 - $42,500 = $12,500 → -$5,000) = -$120,000, so |CF_0| = $120,000.',
          formulaLatex: '|CF_0| = 170{,}000 - 55{,}000 + 0.40(55{,}000 - 42{,}500) = \\$120{,}000',
          result: '$120,000',
        },
        {
          label: '12-20b: Darlington Incremental Year-1 CF ($)',
          detail: 'ΔEBITDA = +$40,000. New Yr-1 MACRS Depr = 33% × $170,000 = $56,100 vs. Old SL Depr = $8,500 → ΔDepr_1 = $47,600. CF_1 = 40,000(1 - 0.40) + 0.40(47,600) = 24,000 + 19,040 = $43,040.',
          formulaLatex: 'CF_1 = 40{,}000(0.60) + 0.40(56{,}100 - 8{,}500) = 24{,}000 + 19{,}040 = \\$43{,}040',
          result: '$43,040',
        },
        {
          label: '12-20b: Darlington Incremental Year-5 CF ($)',
          detail: 'New machine is fully depreciated after Yr 4, so New Depr_5 = $0 vs. Old Depr_5 = $8,500 → ΔDepr_5 = -$8,500 → ΔOCF_5 = 24,000 + 0.40(-8,500) = $20,600. Subtract forgone old Yr-5 after-tax salvage = 15,000(1 - 0.40) = $9,000 → CF_5 = 20,600 - 9,000 = $11,600.',
          formulaLatex: 'CF_5 = [24{,}000 + 0.40(-8{,}500)] - 15{,}000(0.60) = 20{,}600 - 9{,}000 = \\$11{,}600',
          result: '$11,600',
        },
        {
          label: '12-20c: Darlington Replacement NPV at 9% ($)',
          detail: 'Full ΔDepr = [47,600; 68,000; 17,000; 3,400; -8,500] → CF_{1..5} = [43,040; 51,200; 30,800; 25,360; 11,600]. Discount at 9%: -120,000 + 39,486.24 + 43,094.02 + 23,783.25 + 17,965.66 + 7,539.20 = $11,868.37.',
          formulaLatex: '\\text{NPV}_{12\\text{-}20} = -120{,}000 + \\frac{43{,}040}{1.09} + \\frac{51{,}200}{1.09^2} + \\frac{30{,}800}{1.09^3} + \\frac{25{,}360}{1.09^4} + \\frac{11{,}600}{1.09^5} = \\$11{,}868.37',
          result: '$11,868.37',
        },
        {
          label: '12-10: Dauten Year-0 Outlay Magnitude |CF_0| ($)',
          detail: 'New machine (-$8,000) - ΔNOWC ($2,000 - $500 = -$1,500) + Old sale (+$2,500) - Tax on gain 0.40 × ($2,500 - $2,100 = $400 → -$160) = -$7,160, so |CF_0| = $7,160.',
          formulaLatex: '|CF_0| = 8{,}000 + 1{,}500 - 2{,}500 + 0.40(2{,}500 - 2{,}100) = \\$7{,}160',
          result: '$7,160',
        },
        {
          label: '12-10: Dauten Replacement NPV at 11% ($)',
          detail: 'ΔEBITDA = 1,000 + 1,500 = $2,500/yr. New 5-yr MACRS Depr = [1,600; 2,560; 1,520; 960; 880; 480] minus $350 old SL → ΔDepr = [1,250; 2,210; 1,170; 610; 530; 130]. OCF = 1,500 + 0.40(ΔDepr) = [2,000; 2,384; 1,968; 1,744; 1,712; 1,552]. Yr-6 terminal = +1,500 NOWC + 800(0.6) new ATSV - 500(0.6) old ATSV = +$1,680 → CF_6 = $3,232. Discount at 11%: -7,160 + 1,801.80 + 1,934.91 + 1,438.98 + 1,148.83 + 1,015.99 + 1,727.96 = $1,908.47.',
          formulaLatex: '\\text{NPV}_{12\\text{-}10} = -7{,}160 + \\frac{2{,}000}{1.11} + \\frac{2{,}384}{1.11^2} + \\frac{1{,}968}{1.11^3} + \\frac{1{,}744}{1.11^4} + \\frac{1{,}712}{1.11^5} + \\frac{3{,}232}{1.11^6} = \\$1{,}908.47',
          result: '$1,908.47',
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
        'Problem 12-19 (New Project Analysis): Holmes Manufacturing is considering a new machine that costs $250,000 and would reduce pretax manufacturing costs by $90,000 annually. Holmes uses 3-year MACRS [33%, 45%, 15%, 7%], expected salvage at end of 5-year operating life is $23,000, NOWC rises $25,000 initially (recovered at t = 5), T = 40%, WACC = 10%. (a) Calculate Base-case NPV and IRR. (c) Using Worst (p=0.35), Base (p=0.35), and Best (p=0.30) scenarios in the table below, compute E[NPV] and σ_NPV.\n\nProblem 12-21 (Replacement Analysis): Bigbee Bottling Company contemplates replacing an old machine (BV = $600,000, 5 yrs left, $120,000/yr SL depr, $0 Year-5 salvage, can sell NOW for $265,000) with a new $1,175,000 machine (5-year MACRS [20%, 32%, 19%, 12%, 11%, 6%], $145,000 Year-5 salvage, $255,000/yr operating cost savings, T = 35%, WACC = 12%). Find (a) Year-0 net outlay magnitude |CF_0| ($) and (d) Replacement NPV ($).',
      givenTable: {
        headers: ['Scenario', 'Probability', 'Cost Savings', 'Salvage Value', 'NOWC'],
        rows: [
          ['Worst case', '0.35', '$72,000', '$18,000', '$30,000'],
          ['Base case', '0.35', '$90,000', '$23,000', '$25,000'],
          ['Best case', '0.30', '$108,000', '$28,000', '$20,000'],
        ],
      },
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
          label: '12-19a: Holmes Base-Case NPV at 10% ($)',
          detail: 'CF_0 = -(250,000 + 25,000) = -$275,000. 3-yr MACRS Depr = [82,500; 112,500; 37,500; 17,500; 0]. OCF_{1..5} = 90,000(0.60) + 0.40(Depr) = [87,000; 99,000; 69,000; 61,000; 54,000]. At t = 5, add ATSV (23,000 × 0.60 = $13,800) + NOWC ($25,000) → CF_5 = $92,800. Discount at 10%: -275,000 + 79,090.91 + 81,818.18 + 51,840.72 + 41,663.27 + 57,622.04 = $37,035.13.',
          formulaLatex: '\\text{NPV}_{\\text{base}} = -275{,}000 + \\frac{87{,}000}{1.10} + \\frac{99{,}000}{1.10^2} + \\frac{69{,}000}{1.10^3} + \\frac{61{,}000}{1.10^4} + \\frac{92{,}800}{1.10^5} = \\$37{,}035.13',
          result: '$37,035.13',
        },
        {
          label: '12-19a: Holmes Base-Case IRR (%)',
          detail: 'Using Base CFs [-275,000; 87,000; 99,000; 69,000; 61,000; 92,800]: at r_1 = 15%, NPV = +$1,893.97; at r_2 = 16%, NPV = -$4,348.45. Interpolate: 15% + 1,893.97/(1,893.97 + 4,348.45) = 15.30%.',
          formulaLatex: '\\text{IRR}_{\\text{base}} \\approx 15\\% + 1\\%\\left(\\frac{1{,}893.97}{1{,}893.97 - (-4{,}348.45)}\\right) = 15.30\\%',
          result: '15.30%',
        },
        {
          label: '12-19c: Holmes Expected NPV E[NPV] ($)',
          detail: 'Compute scenario NPVs: Worst ($72k savings, $18k SV, $30k NOWC) = -$7,663.52; Base = +$37,035.13; Best ($108k savings, $28k SV, $20k NOWC) = +$81,733.79. Probability-weighted mean: 0.35(-7,663.52) + 0.35(37,035.13) + 0.30(81,733.79) = -2,682.23 + 12,962.30 + 24,520.14 = $34,800.20.',
          formulaLatex: 'E[\\text{NPV}] = 0.35(-7{,}663.52) + 0.35(37{,}035.13) + 0.30(81{,}733.79) = \\$34{,}800.20',
          result: '$34,800.20',
        },
        {
          label: '12-19c: Holmes Scenario Standard Deviation σ_NPV ($)',
          detail: 'Deviations from E[NPV] ($34,800.20): Worst = -42,463.72; Base = +2,234.93; Best = +46,933.59. Variance = 0.35(-42,463.72)^2 + 0.35(2,234.93)^2 + 0.30(46,933.59)^2 = 631,108,653 + 1,748,219 + 660,828,814 = 1,293,685,686. Take square root → σ_NPV = $35,967.84.',
          formulaLatex: '\\sigma_{\\text{NPV}} = \\sqrt{0.35(-42{,}463.72)^2 + 0.35(2{,}234.93)^2 + 0.30(46{,}933.59)^2} = \\$35{,}967.84',
          result: '$35,967.84',
        },
        {
          label: '12-21a: Bigbee Year-0 Outlay Magnitude |CF_0| ($)',
          detail: 'Selling the old machine for $265,000 below its $600,000 BV creates a $335,000 tax loss → tax-loss refund = +0.35($335,000) = +$117,250. Net CF_0 = -$1,175,000 + $265,000 + $117,250 = -$792,750, so |CF_0| = $792,750.',
          formulaLatex: '|CF_0| = 1{,}175{,}000 - 265{,}000 - 0.35(600{,}000 - 265{,}000) = \\$792{,}750',
          result: '$792,750',
        },
        {
          label: '12-21d: Bigbee Replacement NPV at 12% ($)',
          detail: 'New 5-yr MACRS Depr = [235,000; 376,000; 223,250; 141,000; 129,250] (leaving BV_5 = 6% × 1,175,000 = $70,500). ΔDepr = New - $120,000 = [115,000; 256,000; 103,250; 21,000; 9,250]. OCF = 255,000(0.65) + 0.35(ΔDepr) = [206,000; 255,350; 201,887.50; 173,100; 168,987.50]. Yr-5 ATSV = 145,000 - 0.35(145,000 - 70,500) = $118,925 → CF_5 = 168,987.50 + 118,925 = $287,912.50. Discount at 12%: -792,750 + 183,928.57 + 203,563.46 + 143,699.53 + 110,008.18 + 163,369.28 = $11,819.03.',
          formulaLatex: '\\text{NPV}_{12\\text{-}21} = -792{,}750 + \\frac{206{,}000}{1.12} + \\frac{255{,}350}{1.12^2} + \\frac{201{,}887.50}{1.12^3} + \\frac{173{,}100}{1.12^4} + \\frac{287{,}912.50}{1.12^5} = \\$11{,}819.03',
          result: '$11,819.03',
        },
      ],
    },
  ],
};
