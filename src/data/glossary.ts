export interface GlossaryEntry {
  term: string;
  aliases?: string[];
  shortLabel?: string;
  fullForm: string;
  definition: string;
  formula?: string;
  /** Regex patterns (without global flag) for unambiguous prose matching */
  textPatterns?: string[];
  /** Regex patterns (without global flag) for detecting this symbol inside KaTeX LaTeX */
  latexPatterns?: string[];
}

export const FINANCE_GLOSSARY: GlossaryEntry[] = [
  // =========================================================
  // RISK, RETURN & CAPM (Chapter 8 / Ch 2-7)
  // =========================================================
  {
    term: 'r̂_p',
    aliases: ['E[r_p]'],
    shortLabel: 'Portfolio Expected Return',
    fullForm: 'Expected Rate of Return on a Portfolio',
    definition:
      'Weighted average of the expected returns of all assets held in the portfolio (extends single-asset r̂ to N assets).',
    formula: 'r̂_p = Σ w_i · r̂_i',
    textPatterns: ['r\\u0302_p', 'E\\[r_p\\]'],
    latexPatterns: ['\\\\hat\\{r\\}_\\{?p\\}?', 'E\\[r_p\\]'],
  },
  {
    term: 'r̂_i',
    aliases: ['r̂_A', 'r̂_B', 'r̂_L', 'r̂_1', 'r̂_2', 'E[r_HT]', 'E[r_Coll]', 'E[r_X]', 'E[r_Y]'],
    shortLabel: 'Asset Expected Return',
    fullForm: 'Expected Rate of Return on Individual Asset i',
    definition:
      'Probability-weighted expected future return of a specific stock (A, B, L, 1, 2, or i) before combining into a portfolio.',
    textPatterns: ['r\\u0302_(?:i|A|B|L|1|2)', 'E\\[r_(?:HT|Coll|X|Y|A|B|i)\\]'],
    latexPatterns: ['\\\\hat\\{r\\}_\\{?(?:i|A|B|L|1|2)\\}?', 'E\\[r_\\{?(?:\\\\text\\{HT\\}|\\\\text\\{Coll\\}|X|Y|A|B|i)\\}?\\]'],
  },
  {
    term: 'r̂',
    aliases: ['E[r]'],
    shortLabel: 'Expected Return',
    fullForm: 'Expected Rate of Return ("r-hat")',
    definition:
      'Probability-weighted average future return expected from a single investment across all possible economic states.',
    formula: 'r̂ = Σ P_i · r_i',
    textPatterns: ['r\\u0302(?![_A-Za-z0-9])', 'E\\[r\\]'],
    latexPatterns: ['\\\\hat\\{r\\}(?!_)', 'E\\[r\\]'],
  },
  {
    term: 'r̄_p',
    aliases: ['r̄_AB', 'r_AB'],
    shortLabel: 'Hist. Portfolio Avg Return',
    fullForm: 'Historical Portfolio Average Return',
    definition:
      'Arithmetic mean of a portfolio’s realized annual returns over N past periods.',
    textPatterns: ['r\\u0304_(?:p|AB)', 'r_AB'],
    latexPatterns: ['\\\\bar\\{r\\}_\\{?(?:p|AB)\\}?'],
  },
  {
    term: 'r̄',
    aliases: ['r_Avg'],
    shortLabel: 'Hist. Average Return',
    fullForm: 'Historical Arithmetic Average Return ("r-bar")',
    definition:
      'Simple average of N past realized returns — the historical counterpart to forward-looking expected return r̂.',
    formula: 'r̄ = (1 / N) Σ r_t',
    textPatterns: ['r\\u0304(?:_[A-Za-z0-9]+)?', 'r_Avg'],
    latexPatterns: ['\\\\bar\\{r\\}(?:_\\{?(?:\\\\text\\{Avg\\}|[A-Za-z]+)\\}?)?'],
  },
  {
    term: 'Est. σ_p',
    shortLabel: 'Hist. Portfolio Sample SD',
    fullForm: 'Historical Portfolio Sample Standard Deviation',
    definition:
      'Sample volatility of a portfolio computed from its yearly realized returns dividing by (N − 1).',
    textPatterns: ['Est\\.\\s*σ_p'],
    latexPatterns: ['\\\\text\\{Est\\.\\s*\\}\\s*\\\\sigma_\\{?(?:p|AB)\\}?'],
  },
  {
    term: 'Est. σ',
    shortLabel: 'Sample SD (N − 1)',
    fullForm: 'Estimated Historical Sample Standard Deviation',
    definition:
      'Volatility estimated from past calendar returns using (N − 1) degrees of freedom in the denominator (matches Excel STDEV).',
    formula: 'Est. σ = √[Σ(r_t − r̄)² / (N − 1)]',
    textPatterns: ['Est\\.\\s*σ(?:_[A-Za-z0-9]+)?'],
    latexPatterns: ['\\\\text\\{Est\\.\\s*\\}\\s*\\\\sigma(?:_\\{?(?:\\\\text\\{hist\\}|\\\\text\\{Rey\\}|[A-Za-z]+)\\}?)?'],
  },
  {
    term: 'σ_p',
    aliases: ['σ_AB', 'σ_{AB}'],
    shortLabel: 'Portfolio SD',
    fullForm: 'Portfolio Standard Deviation',
    definition:
      'Total standalone volatility of a combined portfolio. Unlike r̂_p, σ_p drops strictly below the weighted average w_1σ_1 + w_2σ_2 whenever correlation ρ_12 < +1.0.',
    formula: 'σ_p = √[w_1²σ_1² + w_2²σ_2² + 2w_1w_2ρ_12σ_1σ_2]',
    textPatterns: ['σ_(?:p|AB|\\{AB\\})'],
    latexPatterns: ['\\\\sigma_\\{?(?:p|AB)\\}?'],
  },
  {
    term: 'σ_1, σ_2',
    aliases: ['σ_A', 'σ_B', 'σ_i', 'σ_HT', 'σ_Rey'],
    shortLabel: 'Individual Asset SD',
    fullForm: 'Standalone Standard Deviation of an Individual Stock',
    definition:
      'Standalone return volatility of Stock 1, 2, A, B, or i before diversification.',
    textPatterns: ['σ_(?:1|2|A|B|i|HT|Rey)'],
    latexPatterns: ['\\\\sigma_\\{?(?:1|2|A|B|i|\\\\text\\{HT\\}|\\\\text\\{Rey\\})\\}?'],
  },
  {
    term: 'σ_M',
    shortLabel: 'Market SD',
    fullForm: 'Market Portfolio Standard Deviation',
    definition:
      'Volatility of the broad market portfolio (~20% non-diversifiable market risk floor remaining after holding 40–50 stocks).',
    textPatterns: ['σ_M'],
    latexPatterns: ['\\\\sigma_\\{?M\\}?'],
  },
  {
    term: 'σ²',
    shortLabel: 'Variance',
    fullForm: 'Return Variance (Squared Deviations)',
    definition:
      'Probability-weighted or sample average of squared return deviations (in %² units); take √σ² to return to standard deviation σ in %.',
    textPatterns: ['σ²'],
    latexPatterns: ['\\\\sigma\\^2'],
  },
  {
    term: 'SD (σ)',
    aliases: ['SD', 'σ'],
    shortLabel: 'Standard Deviation',
    fullForm: 'Standard Deviation (Greek Sigma, σ)',
    definition:
      'Measures total standalone volatility (how widely returns scatter around the mean). Uses P_i for future states and (N − 1) for historical samples.',
    formula: 'σ = √[Σ P_i(r_i − r̂)²]  or  √[Σ(r_t − r̄)² / (N − 1)]',
    textPatterns: ['\\bSD\\b', '(?<!Est\\.\\s)σ(?![_²2A-Za-z0-9])'],
    latexPatterns: ['(?<!\\\\text\\{Est\\. \\} )(?<!\\\\text\\{Est\\. \\})\\\\sigma(?![_\\^])'],
  },
  {
    term: 'ρ_12 (rho)',
    aliases: ['ρ', 'ρ_12', 'ρ_{12}', 'ρ_{i,M}', 'ρ_AB', 'ρ_{AB}'],
    shortLabel: 'Correlation (−1 to +1)',
    fullForm: 'Correlation Coefficient (Greek Rho, ρ)',
    definition:
      'Measures from −1.0 to +1.0 how tightly two assets move together (+1.0 = zero diversification; < +1.0 = risk drops; −1.0 = maximum risk cancellation).',
    textPatterns: ['ρ_(?:12|\\{12\\}|\\{i,M\\}|AB|\\{AB\\})', 'ρ(?![_A-Za-z0-9])'],
    latexPatterns: ['\\\\rho(?:_\\{?(?:12|i,M|AB)\\}?)?'],
  },
  {
    term: 'P_i',
    aliases: ['p_i'],
    shortLabel: 'State Probability',
    fullForm: 'Probability of Economic State i',
    definition:
      'Decimal likelihood that economic demand state i occurs; probabilities across all N states sum to 1.00.',
    textPatterns: ['\\b[Pp]_i\\b'],
    latexPatterns: ['\\b[Pp]_\\{?i\\}?'],
  },
  {
    term: 'P_t, P_{t-1}',
    aliases: ['P_t', 'P_{t-1}'],
    shortLabel: 'Stock Price at Period t',
    fullForm: 'Stock Price at End (t) & Start (t − 1) of Period t',
    definition:
      'Share price at period t (P_t) and prior period t − 1 (P_{t−1}), used in realized returns r_t and expected future stock prices.',
    textPatterns: ['\\bP_t\\b', 'P_\\{t-1\\}'],
    latexPatterns: ['\\bP_t\\b', 'P_\\{t-1\\}'],
  },
  {
    term: 'r_t',
    aliases: ['r_{A,t}', 'r_{p,t}', 'r_{i,t}', 'r_{M,t}'],
    shortLabel: 'Year-t Realized Return',
    fullForm: 'Historical Realized Return in Period t',
    definition:
      'Actual single-period return earned from price change plus dividend: (P_t − P_{t−1} + D_t) / P_{t−1}.',
    textPatterns: ['\\br_(?:t|p,t|\\{?[A-Za-z],t\\}?)'],
    latexPatterns: ['r_\\{?(?:t|[A-Za-z],t)\\}?'],
  },
  {
    term: 'r_i',
    aliases: ['r_A', 'r_B', 'r_X', 'r_Y', 'r_L', 'r_R', 'r_S', 'r_Coll', 'r_HRI', 'r_LRI'],
    shortLabel: 'Asset Return',
    fullForm: 'Return of Asset i (State Return or CAPM Required Return)',
    definition:
      'In probability tables, the return if state i occurs; in CAPM/SML, the required return investors demand for holding Stock i.',
    textPatterns: ['\\br_(?:i|A,i|B,i|p,i|Coll|HRI|LRI|Kish|Mudd|Beale|Foley|Bartman)\\b'],
    latexPatterns: ['r_\\{?(?:i|A,i|B,i|p,i|\\\\text\\{Coll\\}|\\\\text\\{HRI\\}|\\\\text\\{LRI\\}|\\\\text\\{Kish\\}|\\\\text\\{Mudd\\}|\\\\text\\{Beale\\}|\\\\text\\{Foley\\}|\\\\text\\{Bartman\\})\\}?'],
  },
  {
    term: 'w_i',
    aliases: ['w_1', 'w_2', 'w_A', 'w_B', 'w_X', 'w_Y'],
    shortLabel: 'Portfolio Weight',
    fullForm: 'Portfolio Dollar Weight of Asset i',
    definition:
      'Fraction of total portfolio dollars invested in asset i (all weights sum to 1.00).',
    textPatterns: ['\\bw_(?:i|1|2|A|B|X|Y)\\b'],
    latexPatterns: ['\\bw_\\{?(?:i|1|2|A|B|X|Y)\\}?'],
  },
  {
    term: 'CV',
    aliases: ['CV_p', 'CV_A', 'CV_B', 'CV_X', 'CV_Y'],
    shortLabel: 'Risk per Unit Return',
    fullForm: 'Coefficient of Variation',
    definition:
      'Standalone risk per unit of expected return (σ ÷ r̂). Useful when comparing investments with different expected returns — lower CV is better.',
    formula: 'CV = σ / r̂',
    textPatterns: ['\\bCV(?:_(?:p|A|B|X|Y))?\\b'],
    latexPatterns: ['\\bCV(?:_\\{?(?:p|A|B|X|Y)\\}?)?\\b'],
  },
  {
    term: 'Sharpe',
    aliases: ['Sharpe_A', 'Sharpe_B', 'Sharpe_p', 'Sharpe_HT', 'Sharpe_AB'],
    shortLabel: 'Excess Return / SD',
    fullForm: 'Sharpe Ratio',
    definition:
      'Measures excess return earned above the risk-free rate per unit of standard deviation. Higher Sharpe ratio means superior stand-alone risk-adjusted performance.',
    formula: 'Sharpe = (r̂ − r_RF) / σ',
    textPatterns: ['\\bSharpe(?:_(?:A|B|p|HT|AB))?\\b'],
    latexPatterns: ['\\\\text\\{Sharpe\\}(?:_\\{?(?:A|B|p|\\\\text\\{HT\\}|AB)\\}?)?'],
  },
  {
    term: 'b_p',
    aliases: ['b_old', 'b_new', 'b_target', 'b_Kish'],
    shortLabel: 'Portfolio Beta',
    fullForm: 'Portfolio Beta Coefficient',
    definition:
      'Systematic market risk of a portfolio — unlike σ_p, portfolio beta is an exact dollar-weighted average of individual stock betas: Σ w_i b_i.',
    formula: 'b_p = Σ w_i · b_i',
    textPatterns: ['\\bb_(?:p|old|new|target|Kish|50/50|HU)\\b'],
    latexPatterns: ['\\bb_\\{?(?:p|\\\\text\\{old\\}|\\\\text\\{new\\}|\\\\text\\{target\\}|\\\\text\\{Kish\\}|50/50|\\\\text\\{HU\\})\\}?'],
  },
  {
    term: 'b_i',
    aliases: ['b_A', 'b_B', 'b_L', 'b_X', 'b_Y', 'b_Coll', 'b_Bartman', 'b_Rey', 'Beta'],
    shortLabel: 'Systematic Risk (Beta)',
    fullForm: 'Stock Beta Coefficient',
    definition:
      'Measures how strongly a stock moves relative to the broad market (b = 1.0 moves 1-for-1 with market; b > 1 aggressive; b < 1 defensive; b < 0 countercyclical hedge).',
    formula: 'b_i = (σ_i / σ_M) · ρ_{i,M} = Cov(r_i, r_M) / σ_M²',
    textPatterns: ['\\bBeta\\b', '\\bb_(?:i|A|B|C|L|R|S|X|Y|Coll|added|Bartman|Rey|HRI|LRI|M)\\b'],
    latexPatterns: ['\\bb_\\{?(?:i|A|B|C|L|R|S|X|Y|\\\\text\\{Coll\\}|\\\\text\\{Bartman\\}|\\\\text\\{Rey\\}|\\\\text\\{Keller\\}|\\\\text\\{bought\\}|\\\\text\\{sold\\})\\}?'],
  },
  {
    term: 'Cov',
    shortLabel: 'Covariance',
    fullForm: 'Covariance Between Stock & Market Returns',
    definition:
      'Joint co-movement of Stock i and Market returns; dividing Cov(r_i, r_M) by Market Variance (σ_M²) gives regression Beta b_i.',
    textPatterns: ['\\bCov\\b'],
    latexPatterns: ['\\\\text\\{Cov\\}'],
  },
  {
    term: 'RP_M',
    aliases: ['RPM', 'ΔRP_M'],
    shortLabel: 'Market Risk Premium',
    fullForm: 'Market Risk Premium (r_M − r_RF)',
    definition:
      'Extra return investors demand over the risk-free rate for holding an average-risk stock (b = 1.0). Never subtract r_RF again when RP_M is already given!',
    formula: 'RP_M = r_M − r_RF',
    textPatterns: ['(?:Δ)?RP_M\\b', '\\bRPM\\b'],
    latexPatterns: ['(?:\\\\Delta)?RP_M'],
  },
  {
    term: 'r_RF',
    shortLabel: 'Risk-Free Rate',
    fullForm: 'Nominal Risk-Free Rate (T-Bill / Treasury Yield)',
    definition:
      'Return on a default-free government Treasury security (r* + IP), forming the y-intercept of the Security Market Line (SML).',
    formula: 'r_RF = r* + IP',
    textPatterns: ['\\br_RF\\b'],
    latexPatterns: ['r_\\{?RF\\}?'],
  },
  {
    term: 'r_M',
    shortLabel: 'Expected Market Return',
    fullForm: 'Expected / Required Return on the Market Portfolio',
    definition:
      'Total expected return on the broad stock market index (b = 1.0). Subtract r_RF to get the Market Risk Premium RP_M.',
    textPatterns: ['\\br_M\\b'],
    latexPatterns: ['r_\\{?M\\}?(?![A-Za-z0-9,])'],
  },
  {
    term: 'r*',
    shortLabel: 'Real Risk-Free Rate',
    fullForm: 'Real Risk-Free Interest Rate',
    definition:
      'Base inflation-free Treasury yield before adding expected inflation IP (r_RF = r* + IP).',
    textPatterns: ['r\\*'],
    latexPatterns: ['r\\*'],
  },
  {
    term: 'IP / ΔIP',
    aliases: ['ΔIP'],
    shortLabel: 'Inflation Premium',
    fullForm: 'Expected Inflation Premium (and Inflation Shift ΔIP)',
    definition:
      'Average expected inflation built into r_RF. A jump in ΔIP shifts the entire SML upward in parallel (raising every stock’s required return equally).',
    textPatterns: ['ΔIP\\b', '\\bIP\\b'],
    latexPatterns: ['(?:\\\\Delta\\s*)?(?:\\\\text\\{)?\\bIP\\b\\}?'],
  },
  {
    term: 'α_i (Alpha)',
    aliases: ['α', 'α_i', 'α_Coll'],
    shortLabel: 'Alpha (Excess Return)',
    fullForm: 'Alpha — Abnormal Return Above CAPM',
    definition:
      'Greek letter alpha: expected/realized return minus CAPM required return (r̂_i − r_i). Positive α plots above the SML (undervalued).',
    formula: 'α_i = r̂_i − r_i',
    textPatterns: ['α(?:_[A-Za-z0-9]+)?'],
    latexPatterns: ['\\\\alpha(?:_\\{?(?:i|\\\\text\\{Coll\\})\\}?)?'],
  },
  {
    term: 'CAPM',
    shortLabel: 'Capital Asset Pricing Model',
    fullForm: 'Capital Asset Pricing Model',
    definition:
      'Equilibrium model linking a stock’s required return to its systematic market risk (Beta). Only non-diversifiable market risk is rewarded.',
    formula: 'r_i = r_RF + b_i(r_M − r_RF) = r_RF + b_i(RP_M)',
    textPatterns: ['\\bCAPM\\b'],
  },
  {
    term: 'SML',
    shortLabel: 'Security Market Line',
    fullForm: 'Security Market Line',
    definition:
      'Graphical plot of CAPM showing Required Return (y-axis) vs. Beta (x-axis). Intercept is r_RF and slope is the Market Risk Premium (RP_M).',
    formula: 'r_i = r_RF + (RP_M) · b_i',
    textPatterns: ['\\bSML\\b'],
  },
  {
    term: 'EMH',
    shortLabel: 'Efficient Markets Hypothesis',
    fullForm: 'Efficient Markets Hypothesis',
    definition:
      'Theory that stock prices rapidly reflect available info (Weak: past prices; Semistrong: all public info; Strong: all public + private info).',
    textPatterns: ['\\bEMH\\b'],
  },

  // =========================================================
  // TIME VALUE OF MONEY (Chapter 5)
  // =========================================================
  {
    term: 'TVM',
    shortLabel: 'Time Value of Money',
    fullForm: 'Time Value of Money',
    definition:
      'Core finance principle that a dollar today is worth more than a dollar later because today’s dollar can be invested to earn compound interest.',
    textPatterns: ['\\bTVM\\b'],
  },
  {
    term: 'PV',
    aliases: ['PV_0', 'PV_Uneven', 'PV_Perp'],
    shortLabel: 'Present Value',
    fullForm: 'Present Value (Value Today at t = 0)',
    definition:
      'Value today of a future cash flow or stream discounted back at the opportunity cost rate.',
    formula: 'PV = FV_N / (1 + I)^N',
    textPatterns: ['\\bPV(?:_(?:0|Uneven|Perp|semi|qtr|t=5))?\\b'],
    latexPatterns: ['\\bPV(?:_\\{?(?:0|\\\\text\\{Uneven\\}|\\\\text\\{Perp\\}|\\\\text\\{semi\\}|\\\\text\\{qtr\\}|t=5)\\}?)?\\b'],
  },
  {
    term: 'FV',
    aliases: ['FV_N', 'FV_Uneven', 'FV_t'],
    shortLabel: 'Future Value',
    fullForm: 'Future Value (Value at Period N)',
    definition:
      'Amount an investment today (or stream of deposits) grows to at a future date after earning compound interest.',
    formula: 'FV_N = PV(1 + I)^N',
    textPatterns: ['\\bFV(?:_(?:[0-9]+|N|t|Uneven))?\\b'],
    latexPatterns: ['\\bFV(?:_\\{?(?:[0-9]+|N|t|\\\\text\\{Uneven\\})\\}?)?\\b'],
  },
  {
    term: 'PMT',
    aliases: ['PMT_1', 'PMT_3', 'PMT_30', 'PMT_due'],
    shortLabel: 'Periodic Payment',
    fullForm: 'Constant Periodic Payment',
    definition:
      'Equal dollar cash flow paid or received each period in an annuity or amortized loan.',
    textPatterns: ['\\bPMT(?:_(?:1|2|3|30|due|A|D|25))?\\b'],
    latexPatterns: ['\\bPMT(?:_\\{?(?:1|2|3|30|\\\\text\\{due\\}|A|D|25)\\}?)?\\b'],
  },
  {
    term: 'PVA / PVIFA',
    aliases: ['PVA', 'PVIFA', 'PVA_ord', 'PVA_due', 'PVA_Grow'],
    shortLabel: 'Annuity PV / Factor',
    fullForm: 'Present Value of an Annuity (PVIFA = Annuity PV Factor)',
    definition:
      'Today’s value of N equal periodic payments. Multiply ordinary PVA by (1 + I) if payments occur at the beginning of each period (Annuity Due).',
    formula: 'PVA_ord = PMT × [1 − (1 + I)^−N] / I',
    textPatterns: ['\\bPVIFA\\b', '\\bPVA(?:_(?:ord|due|Grow))?\\b'],
    latexPatterns: ['\\\\text\\{PVIFA\\}', '\\bPVA(?:_\\{?(?:\\\\text\\{ord\\}|\\\\text\\{due\\}|\\\\text\\{Grow\\})\\}?)?\\b'],
  },
  {
    term: 'FVA / FVIFA',
    aliases: ['FVA', 'FVIFA', 'FVA_ord', 'FVA_due', 'FVA_Grow'],
    shortLabel: 'Annuity FV / Factor',
    fullForm: 'Future Value of an Annuity (FVIFA = Annuity FV Factor)',
    definition:
      'Accumulated value at period N of N equal periodic payments. Multiply ordinary FVA by (1 + I) for an Annuity Due.',
    formula: 'FVA_ord = PMT × [(1 + I)^N − 1] / I',
    textPatterns: ['\\bFVIFA\\b', '\\bFVA(?:_(?:ord|due|Grow))?\\b'],
    latexPatterns: ['\\\\text\\{FVIFA\\}', '\\bFVA(?:_\\{?(?:\\\\text\\{ord\\}|\\\\text\\{due\\}|\\\\text\\{Grow\\})\\}?)?\\b'],
  },
  {
    term: 'EFF% (EAR)',
    aliases: ['EFF%', 'EAR', 'EFF'],
    shortLabel: 'Effective Annual Rate',
    fullForm: 'Effective Annual Rate (EAR / EFF%)',
    definition:
      'True annual compound interest rate earned or paid after accounting for intra-year compounding (M times/year). Always compare loans using EFF%.',
    formula: 'EFF% = (1 + I_NOM / M)^M − 1',
    textPatterns: ['EFF%', '\\bEAR\\b'],
    latexPatterns: ['\\\\text\\{EFF(?:\\\\%)?\\}'],
  },
  {
    term: 'I_NOM (APR)',
    aliases: ['APR', 'I_NOM'],
    shortLabel: 'Nominal Annual Rate',
    fullForm: 'Annual Percentage Rate (Quoted Nominal Rate)',
    definition:
      'Stated annual interest rate before intra-year compounding (= I_PER × M). Always divide by M before applying to sub-annual periods.',
    formula: 'APR = I_NOM = I_PER × M',
    textPatterns: ['\\bAPR\\b', '\\bI_NOM(?:,[AB])?\\b'],
    latexPatterns: ['I_\\{\\\\text\\{NOM\\}(?:,[AB])?\\}'],
  },
  {
    term: 'I_PER',
    shortLabel: 'Periodic Rate',
    fullForm: 'Periodic Interest Rate per Compounding Period',
    definition:
      'Actual rate applied during one compounding period (month, quarter, half-year): I_NOM ÷ M.',
    formula: 'I_PER = I_NOM / M',
    textPatterns: ['\\bI_PER\\b'],
    latexPatterns: ['I_\\{\\\\text\\{PER\\}\\}'],
  },
  {
    term: 'I',
    shortLabel: 'Interest Rate',
    fullForm: 'Periodic Interest / Discount Rate',
    definition:
      'Compound growth or discount rate per period expressed as a decimal (e.g., 8% = 0.08).',
    latexPatterns: ['(?<!\\\\text\\{)(?<![A-Za-z_\\\\])I(?![A-Za-z_])'],
  },
  {
    term: 'M',
    shortLabel: 'Periods / Year',
    fullForm: 'Compounding Periods per Year',
    definition:
      'Number of compounding periods in 1 year (2 = semiannual, 4 = quarterly, 12 = monthly, 365 = daily).',
    latexPatterns: ['(?<!\\\\text\\{)(?<!_\\{?)(?<![A-Za-z_,\\\\])M(?![A-Za-z_,])'],
  },
  {
    term: 'N',
    aliases: ['N_total'],
    shortLabel: '# of Periods',
    fullForm: 'Total Number of Compounding Periods / Observations',
    definition:
      'Total count of periods (years, sub-annual periods MN, states, or historical observations).',
    latexPatterns: ['(?<!\\\\text\\{)(?<![A-Za-z_\\\\])N(?:_\\{\\\\text\\{total\\}\\})?(?![A-Za-z_])'],
  },
  {
    term: 'BegBal_t / EndBal_t',
    aliases: ['BegBal_t', 'EndBal_t', 'Bal_1'],
    shortLabel: 'Loan Balance',
    fullForm: 'Beginning / Ending Unpaid Loan Principal Balance',
    definition:
      'Remaining principal owed at the start (BegBal_t) or end (EndBal_t) of period t, equal to the PV of remaining (N − t) payments.',
    textPatterns: ['\\b(?:BegBal_t|EndBal_t|Bal_[0-9t]+)\\b'],
    latexPatterns: ['\\\\text\\{(?:BegBal|EndBal|Bal)\\}_[0-9t]'],
  },
  {
    term: 'Int_t / Prin_t',
    aliases: ['Int_t', 'Prin_t'],
    shortLabel: 'Interest vs. Principal',
    fullForm: 'Period-t Interest vs. Principal Repayment',
    definition:
      'Int_t = BegBal_t × I_PER (shrinks over time); Prin_t = PMT − Int_t (grows each period as loan pays down).',
    textPatterns: ['\\b(?:Int_[0-9t]+|Prin_[0-9t]+)\\b'],
    latexPatterns: ['\\\\text\\{(?:Int|Prin)\\}_\\{?[0-9tA-Za-z]+\\}?'],
  },
  {
    term: 'r_real',
    shortLabel: 'Real Return',
    fullForm: 'Exact Inflation-Adjusted Real Return',
    definition:
      'True purchasing-power return after removing inflation g via Fisher’s exact equation: (1 + I)/(1 + g) − 1.',
    formula: 'r_real = (1 + I) / (1 + g) − 1',
    textPatterns: ['\\br_real\\b'],
    latexPatterns: ['r_\\{\\\\text\\{real\\}\\}'],
  },

  // =========================================================
  // TAXES, STATEMENTS, FCF & RATIOS (Chapters 3 & 4)
  // =========================================================
  {
    term: 'T',
    shortLabel: 'Corporate Tax Rate',
    fullForm: 'Marginal Corporate Tax Rate',
    definition:
      'Marginal income tax rate used in interest tax shields (1 − T), NOPAT = EBIT(1 − T), and depreciation tax shields T(Depr_t).',
    latexPatterns: ['\\(1\\s*-\\s*T\\)', '\\bT\\(\\\\text\\{Depr\\}', '\\bT\\(SV\\b'],
  },
  {
    term: 'T_marg',
    shortLabel: 'Marginal Tax Rate',
    fullForm: 'Marginal Corporate / Personal Tax Rate',
    definition:
      'Tax rate paid on the NEXT dollar of income — used in WACC debt tax shields r_d(1 − T) and incremental capital budgeting.',
    textPatterns: ['\\bT_marg\\b'],
    latexPatterns: ['T_\\{\\\\text\\{marg\\}\\}'],
  },
  {
    term: 'T_avg',
    shortLabel: 'Average Tax Rate',
    fullForm: 'Average Tax Rate',
    definition:
      'Total tax bill divided by total taxable income (strictly less than T_marg under progressive brackets until top tier).',
    formula: 'T_avg = Total Tax / Taxable Income',
    textPatterns: ['\\bT_avg\\b'],
    latexPatterns: ['T_\\{\\\\text\\{avg\\}\\}'],
  },
  {
    term: 'NOWC',
    aliases: ['ΔNOWC'],
    shortLabel: 'Net Op. Working Capital',
    fullForm: 'Net Operating Working Capital',
    definition:
      'Investor-funded short-term working capital needed for operations. Excludes Accounts Payable & Accruals, short-term Notes Payable, and any Excess Cash.',
    formula: 'NOWC = Operating CA − (Accounts Payable + Accruals)',
    textPatterns: ['(?:Δ)?NOWC\\b'],
    latexPatterns: ['(?:\\\\Delta)?\\\\text\\{NOWC\\}'],
  },
  {
    term: 'NWC',
    shortLabel: 'GAAP Net Working Capital',
    fullForm: 'Net Working Capital (GAAP Accounting)',
    definition:
      'Total Current Assets minus Total Current Liabilities (includes Notes Payable, unlike NOWC).',
    formula: 'NWC = Total CA − Total CL',
    textPatterns: ['\\bNWC\\b'],
    latexPatterns: ['\\\\text\\{NWC\\}'],
  },
  {
    term: 'NOPAT',
    shortLabel: 'Net Op. Profit After Tax',
    fullForm: 'Net Operating Profit After Taxes',
    definition:
      'After-tax operating profit a firm would earn with zero debt, isolating core business profitability.',
    formula: 'NOPAT = EBIT × (1 − T)',
    textPatterns: ['\\bNOPAT\\b'],
    latexPatterns: ['\\\\text\\{NOPAT\\}'],
  },
  {
    term: 'FCF',
    aliases: ['FCF_t', 'FCF_1'],
    shortLabel: 'Free Cash Flow',
    fullForm: 'Free Cash Flow',
    definition:
      'Cash flow actually available to all investors (bondholders + stockholders) after paying operating taxes and funding new fixed & working capital.',
    formula: 'FCF = EBIT(1 − T) − ΔNOWC − ΔNFA',
    textPatterns: ['\\bFCF(?:_[0-9t]+)?\\b'],
    latexPatterns: ['(?:\\\\text\\{FCF\\}|FCF)(?:_\\{?[0-9t]+\\}?)?'],
  },
  {
    term: 'EBIT',
    shortLabel: 'Operating Income',
    fullForm: 'Earnings Before Interest and Taxes (Operating Income)',
    definition:
      'Operating profit from core operations before subtracting financing interest expense and income taxes.',
    textPatterns: ['\\bEBIT\\b'],
    latexPatterns: ['\\\\text\\{EBIT\\}'],
  },
  {
    term: 'EBITDA',
    shortLabel: 'Op. Cash Proxy',
    fullForm: 'Earnings Before Interest, Taxes, Depreciation & Amortization',
    definition:
      'Operating cash proxy before non-cash depreciation/amortization, interest, and taxes; used in EV/EBITDA valuation and project OCF.',
    textPatterns: ['\\bEBITDA\\b'],
    latexPatterns: ['\\\\text\\{EBITDA\\}'],
  },
  {
    term: 'EBT',
    shortLabel: 'Taxable Income',
    fullForm: 'Earnings Before Taxes',
    definition:
      'Profit remaining after deducting interest expense from EBIT, directly subject to income taxes.',
    formula: 'EBT = EBIT − Interest = Net Income / (1 − T)',
    textPatterns: ['\\bEBT\\b'],
    latexPatterns: ['\\\\text\\{EBT\\}'],
  },
  {
    term: 'ROIC',
    shortLabel: 'Return on Invested Capital',
    fullForm: 'Return on Invested Capital',
    definition:
      'After-tax operating return earned on all investor-supplied capital (Notes Payable + Long-Term Debt + Preferred + Common Equity). Value grows when ROIC > WACC.',
    formula: 'ROIC = NOPAT / Total Invested Capital',
    textPatterns: ['\\bROIC\\b'],
    latexPatterns: ['\\\\text\\{ROIC\\}'],
  },
  {
    term: 'EVA',
    shortLabel: 'Economic Value Added',
    fullForm: 'Economic Value Added',
    definition:
      'Single-year dollar economic profit after deducting the full dollar capital charge (Total Invested Capital × WACC).',
    formula: 'EVA = EBIT(1 − T) − (Total Invested Capital × WACC)',
    textPatterns: ['\\bEVA\\b'],
    latexPatterns: ['\\\\text\\{EVA\\}'],
  },
  {
    term: 'MVA',
    shortLabel: 'Market Value Added',
    fullForm: 'Market Value Added',
    definition:
      'Cumulative shareholder wealth created above total book common equity contributed by investors.',
    formula: 'MVA = (Shares × Stock Price) − Book Common Equity',
    textPatterns: ['\\bMVA\\b'],
    latexPatterns: ['\\\\text\\{MVA\\}'],
  },
  {
    term: 'ROE',
    shortLabel: 'Return on Equity',
    fullForm: 'Return on Common Equity',
    definition:
      'Net income per dollar of common stockholders’ book equity; decomposed by DuPont into PM × TAT × EM.',
    formula: 'ROE = Net Income / Common Equity = PM × TAT × EM',
    textPatterns: ['\\bROE\\b'],
    latexPatterns: ['\\\\text\\{ROE\\}'],
  },
  {
    term: 'ROA',
    shortLabel: 'Return on Assets',
    fullForm: 'Return on Total Assets',
    definition:
      'Net income generated per dollar of total firm assets (= PM × TAT).',
    formula: 'ROA = Net Income / Total Assets',
    textPatterns: ['\\bROA\\b'],
    latexPatterns: ['\\\\text\\{ROA\\}'],
  },
  {
    term: 'BEP',
    shortLabel: 'Basic Earning Power',
    fullForm: 'Basic Earning Power Ratio',
    definition:
      'Raw operating earning power of a firm’s assets before debt leverage and taxes: EBIT / Total Assets.',
    formula: 'BEP = EBIT / Total Assets',
    textPatterns: ['\\bBEP\\b'],
    latexPatterns: ['\\\\text\\{BEP\\}'],
  },
  {
    term: 'TAT',
    aliases: ['TATO'],
    shortLabel: 'Total Assets Turnover',
    fullForm: 'Total Assets Turnover',
    definition:
      'Dollars of sales generated per dollar of total assets (= Sales / Total Assets).',
    textPatterns: ['\\bTATO?\\b'],
    latexPatterns: ['\\\\text\\{TATO?\\}'],
  },
  {
    term: 'EM',
    shortLabel: 'Equity Multiplier',
    fullForm: 'Equity Multiplier (Financial Leverage)',
    definition:
      'DuPont leverage multiplier showing total assets per dollar of common equity (= Total Assets / Common Equity).',
    textPatterns: ['\\bEM\\b'],
    latexPatterns: ['\\\\text\\{EM\\}'],
  },
  {
    term: 'PM',
    shortLabel: 'Profit Margin',
    fullForm: 'Net Profit Margin',
    definition:
      'Percentage of each sales dollar remaining as Net Income after all expenses, interest, and taxes.',
    textPatterns: ['\\bPM\\b'],
    latexPatterns: ['\\\\text\\{PM\\}'],
  },
  {
    term: 'DSO',
    shortLabel: 'Days Sales Outstanding',
    fullForm: 'Days Sales Outstanding',
    definition:
      'Average days to collect cash after a credit sale (365-day year in Brigham & Houston 15e).',
    formula: 'DSO = Accounts Receivable / (Annual Sales / 365)',
    textPatterns: ['\\bDSO\\b'],
  },
  {
    term: 'EV',
    shortLabel: 'Enterprise Value',
    fullForm: 'Enterprise Value',
    definition:
      'Total market value of a firm’s operating business: Equity Market Cap + Total Debt (Notes + LT Debt) − Cash & Equivalents.',
    textPatterns: ['\\bEV\\b'],
    latexPatterns: ['\\\\text\\{EV\\}'],
  },
  {
    term: 'NOL',
    shortLabel: 'Net Operating Loss',
    fullForm: 'Net Operating Loss',
    definition:
      'Negative taxable income; in 15e, carried back 2 prior years for an immediate tax refund and forward up to 20 years.',
    textPatterns: ['\\bNOLs?\\b'],
    latexPatterns: ['\\\\text\\{NOL Rule\\}'],
  },
  {
    term: 'Inv TO',
    shortLabel: 'Inventory Turnover (Sales/Inv)',
    fullForm: 'Inventory Turnover (15e Ch 4 uses Sales ÷ Inventories)',
    definition:
      'Brigham & Houston 15e Ch 4 defines Inventory Turnover using Sales in the numerator (NOT Cost of Goods Sold).',
    formula: 'Inv TO = Sales / Inventories',
    textPatterns: ['\\bInv TO\\b'],
    latexPatterns: ['\\\\text\\{Inv TO\\}'],
  },
  {
    term: 'AP',
    shortLabel: 'Accounts Payable',
    fullForm: 'Accounts Payable',
    definition:
      'Spontaneous vendor trade credit; subtracted inside NOWC and EXCLUDED from WACC capital weights.',
    textPatterns: ['\\bAP\\b'],
  },
  {
    term: 'AR',
    shortLabel: 'Accounts Receivable',
    fullForm: 'Accounts Receivable',
    definition:
      'Uncollected customer credit sales included in Operating Current Assets.',
    textPatterns: ['\\bAR\\b'],
  },
  {
    term: 'NFA',
    aliases: ['ΔNFA'],
    shortLabel: 'Net Fixed Assets',
    fullForm: 'Net Fixed Assets (Net Plant & Equipment)',
    definition:
      'Long-term property, plant, and equipment net of accumulated depreciation; ΔNFA enters Free Cash Flow.',
    textPatterns: ['(?:Δ)?NFA\\b'],
    latexPatterns: ['(?:\\\\Delta)?\\\\text\\{NFA\\}'],
  },
  {
    term: 'EPS',
    shortLabel: 'Earnings Per Share',
    fullForm: 'Earnings Per Share',
    definition:
      'Net income available to common stockholders divided by common shares outstanding.',
    textPatterns: ['\\bEPS(?:_[0-9]+)?\\b'],
    latexPatterns: ['\\\\text\\{EPS\\}(?:_\\{?[0-9]+\\}?)?'],
  },
  {
    term: 'P/E',
    shortLabel: 'Price / Earnings',
    fullForm: 'Price-to-Earnings Ratio',
    definition:
      'Market share price per dollar of earnings per share (P_0 / EPS).',
    textPatterns: ['\\bP/E\\b'],
    latexPatterns: ['\\\\text\\{P/E\\}'],
  },
  {
    term: 'M/B',
    shortLabel: 'Market / Book',
    fullForm: 'Market-to-Book Ratio',
    definition:
      'Stock market price divided by book value per share (P_0 / BVPS).',
    textPatterns: ['\\bM/B\\b'],
    latexPatterns: ['\\\\text\\{M/B\\}'],
  },
  {
    term: 'BVPS',
    shortLabel: 'Book Value / Share',
    fullForm: 'Book Value Per Share',
    definition:
      'Accounting common equity divided by common shares outstanding.',
    textPatterns: ['\\bBVPS\\b'],
  },

  // =========================================================
  // STOCKS, CORPORATE VALUATION & COST OF CAPITAL (Chapters 9 & 10)
  // =========================================================
  {
    term: 'DDM',
    shortLabel: 'Dividend Discount Model',
    fullForm: 'Dividend Discount Model (Gordon Growth Model)',
    definition:
      'Prices a common share as the present value of all expected future dividends discounted at r_s: P̂_0 = D_1 / (r_s − g).',
    textPatterns: ['\\bDDM\\b'],
  },
  {
    term: 'D_0',
    shortLabel: 'Last Paid Dividend',
    fullForm: 'Most Recent Dividend Already Paid (at t = 0)',
    definition:
      'Dividend just paid ("last year’s dividend") — must multiply by (1 + g) to get D_1 before pricing!',
    textPatterns: ['\\bD_0\\b'],
    latexPatterns: ['\\bD_0\\b'],
  },
  {
    term: 'D_1',
    shortLabel: 'Next Expected Dividend',
    fullForm: 'Next Year’s Expected Dividend (at t = 1)',
    definition:
      'Dividend expected at end of Year 1 (= D_0(1 + g)); goes directly into the Gordon Growth numerator.',
    textPatterns: ['\\bD_1\\b'],
    latexPatterns: ['\\bD_1\\b'],
  },
  {
    term: 'D_t / D_N',
    aliases: ['D_t', 'D_N', 'D_{N+1}'],
    shortLabel: 'Year-t Dividend',
    fullForm: 'Projected Dividend in Year t or Horizon Year N',
    definition:
      'Forecast annual dividend during nonconstant growth (D_t) or at the end of the nonconstant horizon (D_N).',
    textPatterns: ['\\bD_(?:t|N|[2-9]|N\\+1|\\{N\\+1\\})\\b'],
    latexPatterns: ['\\bD_\\{?(?:t|N|[2-9]|N\\+1)\\}?'],
  },
  {
    term: 'P̂_0 / P_0',
    aliases: ['P_0', 'P̂_0'],
    shortLabel: 'Stock Price Today',
    fullForm: 'Intrinsic Value (P̂_0) or Current Market Price (P_0)',
    definition:
      'Fair present value per share today (P̂_0) or actual current market trading price (P_0).',
    textPatterns: ['P\\u0302_0', '\\bP_0\\b'],
    latexPatterns: ['(?:\\\\hat\\{P\\}|P)_0'],
  },
  {
    term: 'P̂_N / HV_N',
    aliases: ['P_N', 'P̂_N', 'HV_N', 'HV'],
    shortLabel: 'Horizon / Terminal Value',
    fullForm: 'Horizon (Continuing) Value at Year N',
    definition:
      'Lump-sum value standing AT Year N representing all constant-growth cash flows from Year N+1 forever: D_{N+1}/(r_s − g) or FCF_N(1+g)/(WACC − g).',
    textPatterns: ['P\\u0302_(?:N|[1-9])', '\\bP_(?:N|eq|[1-9])\\b', '\\bHV(?:_(?:N|[0-9]+))?\\b'],
    latexPatterns: ['(?:\\\\hat\\{P\\}|P)_\\{?(?:N|eq|[1-9]|0,\\\\text\\{new\\})\\}?', '\\bHV(?:_\\{?(?:N|[0-9]+)\\}?)?\\b'],
  },
  {
    term: 'DY / CGY',
    aliases: ['DY', 'CGY', 'DY_1', 'CGY_1'],
    shortLabel: 'Dividend vs. Cap Gains Yield',
    fullForm: 'Dividend Yield (D_1 / P_0) & Capital Gains Yield (g)',
    definition:
      'Two components summing to expected stock return r̂_s = DY + CGY.',
    textPatterns: ['\\b(?:DY|CGY)(?:_[0-9]+)?\\b'],
    latexPatterns: ['\\\\text\\{(?:DY|CGY)\\}(?:_\\{?[0-9]+\\}?)?'],
  },
  {
    term: 'V_p / D_p / D_q',
    aliases: ['V_p', 'D_p', 'D_q'],
    shortLabel: 'Preferred Price & Dividend',
    fullForm: 'Preferred Stock Value (V_p) & Annual/Quarterly Dividend (D_p / D_q)',
    definition:
      'Perpetual preferred price V_p = D_p / r_p, where annual dividend D_p = 4 × quarterly dividend D_q.',
    textPatterns: ['\\b[VD]_[pq]\\b'],
    latexPatterns: ['\\b[VD]_\\{?[pq]\\}?'],
  },
  {
    term: 'V_op',
    aliases: ['Vop'],
    shortLabel: 'Value of Operations',
    fullForm: 'Corporate Value of Operations',
    definition:
      'Present value of expected future Free Cash Flows (plus Horizon Value HV_N) discounted at WACC.',
    formula: 'V_op = Σ FCF_t/(1 + WACC)^t + HV_N/(1 + WACC)^N',
    textPatterns: ['\\bV_?op\\b'],
    latexPatterns: ['V_\\{?(?:op|\\\\text\\{op\\})\\}?'],
  },
  {
    term: 'NonOp',
    shortLabel: 'Nonoperating Assets',
    fullForm: 'Nonoperating Assets (Excess Cash / Marketable Securities)',
    definition:
      'Assets outside core operations added to V_op before subtracting Debt and Preferred Stock to find Common Equity Value.',
    textPatterns: ['\\bNonOp\\b'],
    latexPatterns: ['\\\\text\\{NonOp\\}'],
  },
  {
    term: 'WACC',
    shortLabel: 'Weighted Avg Cost of Capital',
    fullForm: 'Weighted Average Cost of Capital',
    definition:
      'Blended after-tax marginal cost of Debt, Preferred, and Common Equity used as the corporate hurdle rate.',
    formula: 'WACC = w_d·r_d(1 − T) + w_p·r_p + w_c·r_s',
    textPatterns: ['\\bWACC(?:_(?:RE|new|Low|High))?\\b'],
    latexPatterns: ['\\\\text\\{WACC\\}(?:_\\{?(?:RE|\\\\text\\{new\\}|\\\\text\\{Low\\}|\\\\text\\{High\\}|[^}]+)\\}?)?'],
  },
  {
    term: 'YTM',
    shortLabel: 'Bond Yield to Maturity',
    fullForm: 'Yield to Maturity',
    definition:
      'Current market required annual return on corporate bonds (used as pre-tax r_d in WACC — never use old coupon rate!).',
    textPatterns: ['\\bYTM\\b'],
  },
  {
    term: 'r_{d,AT} / r_d',
    aliases: ['r_d', 'r_{d,AT}'],
    shortLabel: 'Cost of Debt (Pre/After-Tax)',
    fullForm: 'Pre-Tax Cost of Debt (r_d) & After-Tax Cost r_d(1 − T)',
    definition:
      'Market YTM on new debt (r_d) reduced by corporate interest tax deductibility: r_{d,AT} = r_d(1 − T).',
    textPatterns: ['\\br_d(?:,AT)?\\b', 'r_\\{d,AT\\}'],
    latexPatterns: ['r_\\{?d(?:,\\\\text\\{AT\\})?\\}?'],
  },
  {
    term: 'r_p',
    shortLabel: 'Cost of Preferred Stock',
    fullForm: 'Component Cost of Preferred Stock',
    definition:
      'Preferred dividend divided by net preferred proceeds P_p(1 − F_p). Receives NO corporate tax shield!',
    formula: 'r_p = D_p / [P_p(1 − F_p)]',
    textPatterns: ['\\br_p\\b'],
    latexPatterns: ['r_\\{?p\\}?(?![0-9])'],
  },
  {
    term: 'r_s / r̂_s',
    aliases: ['r_s', 'r̂_s'],
    shortLabel: 'Common Equity Return',
    fullForm: 'Required (r_s) / Expected (r̂_s) Return on Common Stock',
    definition:
      'Required or expected annual return on common equity / retained earnings (via CAPM, DCF D_1/P_0 + g, or Bond-Yield + RP).',
    textPatterns: ['r\\u0302_s', '\\br_s\\b'],
    latexPatterns: ['(?:\\\\hat\\{r\\}|r)_\\{?s(?:,\\\\text\\{DCF\\})?\\}?'],
  },
  {
    term: 'r_e',
    shortLabel: 'Cost of New Common Stock',
    fullForm: 'Cost of Newly Issued External Common Stock (With Flotation F)',
    definition:
      'Higher cost of selling brand-new common shares after deducting underwriting fee F from P_0.',
    formula: 'r_e = D_1 / [P_0(1 − F)] + g',
    textPatterns: ['\\br_e\\b'],
    latexPatterns: ['r_\\{?e\\}?'],
  },
  {
    term: 'F / F_p',
    aliases: ['F_p', 'P_{p,net}'],
    shortLabel: 'Flotation Cost %',
    fullForm: 'Underwriting Flotation Cost Percentage',
    definition:
      'Percentage investment-banker fee deducted from gross issuing price when issuing new preferred (F_p) or common (F) stock.',
    textPatterns: ['\\bF_p\\b', 'P_\\{?p,net\\}?'],
    latexPatterns: ['F_p', '(?<![A-Za-z_\\\\])F(?![A-Za-z_])', 'P_\\{p,\\\\text\\{net\\}\\}'],
  },
  {
    term: 'w_d, w_p, w_c',
    aliases: ['w_d', 'w_p', 'w_c'],
    shortLabel: 'Capital Structure Weights',
    fullForm: 'Target Weights of Debt (w_d), Preferred (w_p) & Common Equity (w_c)',
    definition:
      'Target (or market-value) fractions of investor-supplied capital summing to 1.00 (exclude AP & Accruals).',
    textPatterns: ['\\bw_[dpc]\\b'],
    latexPatterns: ['\\bw_[dpc]\\b'],
  },
  {
    term: 'BP_RE',
    shortLabel: 'Retained Earnings Breakpoint',
    fullForm: 'Retained Earnings Breakpoint',
    definition:
      'Total capital budget a firm can finance before running out of internal Retained Earnings and stepping up from r_s to r_e.',
    formula: 'BP_RE = Addition to Retained Earnings / w_c',
    textPatterns: ['\\bBP_RE\\b'],
    latexPatterns: ['BP_\\{?RE\\}?'],
  },
  {
    term: 'DCF',
    shortLabel: 'Discounted Cash Flow',
    fullForm: 'Discounted Cash Flow Method',
    definition:
      'Constant-growth valuation method solving required equity return as Dividend Yield + Growth: r_s = D_1 / P_0 + g.',
    textPatterns: ['\\bDCF\\b'],
  },
  {
    term: 'CAGR',
    shortLabel: 'Compound Annual Growth',
    fullForm: 'Compound Annual Growth Rate',
    definition:
      'True geometric annual growth rate over N years accounting for compounding: (FV / PV)^(1/N) − 1.',
    textPatterns: ['\\bCAGR\\b'],
  },
  {
    term: 'g',
    aliases: ['g_super', 'g_n', 'g_L'],
    shortLabel: 'Growth / Inflation Rate',
    fullForm: 'Annual Growth or Inflation Rate',
    definition:
      'Annual percentage growth rate of dividends, FCFs, deposits, or inflated costs.',
    textPatterns: ['\\bg_(?:super|n|L)\\b'],
    latexPatterns: ['(?<!\\\\text\\{)(?<![A-Za-z_\\\\])g(?:_\\{?(?:\\\\text\\{super\\}|n|L)\\}?)?(?![A-Za-z_])'],
  },

  // =========================================================
  // CAPITAL BUDGETING (Chapters 11 & 12)
  // =========================================================
  {
    term: 'NPV',
    shortLabel: 'Net Present Value',
    fullForm: 'Net Present Value',
    definition:
      'Present value of all future project inflows minus initial outlay, discounted at WACC. Measures dollar wealth created; always wins ranking conflicts.',
    formula: 'NPV = Σ CF_t / (1 + WACC)^t',
    textPatterns: ['\\bNPV(?:_[A-Za-z0-9-]+)?\\b'],
    latexPatterns: ['(?:\\\\text\\{NPV\\}|NPV)(?:_\\{?[^}]+\\}?)?'],
  },
  {
    term: 'IRR',
    shortLabel: 'Internal Rate of Return',
    fullForm: 'Internal Rate of Return',
    definition:
      'Discount rate forcing a project’s NPV to equal $0. Can fail on scale/timing conflicts or yield multiple IRRs on non-normal cash flows.',
    formula: 'Σ CF_t / (1 + IRR)^t = 0',
    textPatterns: ['\\bIRRs?\\b'],
    latexPatterns: ['\\\\text\\{IRR\\}(?:_\\{?[0-9A-Za-z]+\\}?)?'],
  },
  {
    term: 'MIRR',
    shortLabel: 'Modified IRR',
    fullForm: 'Modified Internal Rate of Return',
    definition:
      'Superior percentage return discounting all outflows to t = 0 at WACC (PV_Costs), compounding inflows to Year N at WACC (TV), and solving (TV / PV_Costs)^(1/N) − 1.',
    formula: 'MIRR = (TV / PV_Costs)^(1/N) − 1',
    textPatterns: ['\\bMIRR\\b'],
    latexPatterns: ['\\\\text\\{MIRR\\}(?:_\\{?[A-Za-z0-9-]+\\}?)?'],
  },
  {
    term: 'r_cross',
    shortLabel: 'Crossover Rate',
    fullForm: 'NPV Profile Crossover Rate',
    definition:
      'Discount rate where two mutually exclusive projects have equal NPV (the IRR of their incremental cash flows ΔCF).',
    textPatterns: ['\\br_cross\\b'],
    latexPatterns: ['r_\\{\\\\text\\{cross\\}\\}'],
  },
  {
    term: 'CF_t / CF_0',
    aliases: ['CF_t', 'CF_0'],
    shortLabel: 'Cash Flow at Period t',
    fullForm: 'Cash Flow at Time t (and Initial Outlay CF_0)',
    definition:
      'Specific dollar cash flow arriving at end of period t; CF_0 is the initial cash outlay at t = 0.',
    textPatterns: ['(?<![A-Z])CF_(?:[0-9t]+|\\{?[AB],t\\}?)\\b'],
    latexPatterns: ['(?<![A-Z])CF_\\{?(?:[0-9t]+|[AB],t)\\}?'],
  },
  {
    term: 'ΔCF',
    shortLabel: 'Incremental Cash Flow',
    fullForm: 'Incremental Cash Flow Difference (CF_A − CF_B)',
    definition:
      'Year-by-year cash flow difference between two mutually exclusive projects used to solve the crossover rate r_cross.',
    textPatterns: ['ΔCF\\b'],
    latexPatterns: ['\\\\Delta\\s*CF'],
  },
  {
    term: 'CIF_t / COF_t / TV / PV_Costs',
    aliases: ['CIF_t', 'COF_t', 'PV_Costs'],
    shortLabel: 'MIRR Inflows / Outflows',
    fullForm: 'MIRR Cash Inflows (TV) vs. Outflows (PV_Costs)',
    definition:
      'Positive inflows CIF_t compound to Year N at WACC into Terminal Value (TV); negative outflows |COF_t| discount to t = 0 at WACC into PV_Costs.',
    textPatterns: ['\\b(?:CIF_t|COF_t|PV_Costs)\\b'],
    latexPatterns: ['CIF_t', 'COF_t', '\\\\text\\{PV\\}_\\{\\\\text\\{Costs\\}\\}', '\\\\text\\{TV\\}'],
  },
  {
    term: 'PB / DPB',
    aliases: ['PB', 'DPB'],
    shortLabel: 'Payback / Disc. Payback',
    fullForm: 'Regular Payback (PB) vs. Discounted Payback Period (DPB)',
    definition:
      'Years to recover initial cost from undiscounted cash flows (PB) vs. discounted present-value cash flows (DPB).',
    textPatterns: ['\\b(?:DPB|PB)(?:_[SL])?\\b'],
    latexPatterns: ['(?:DPB|PB)_\\{?[SL]\\}?', '\\\\text\\{(?:Payback|Discounted Payback)\\}'],
  },
  {
    term: 'PI',
    shortLabel: 'Profitability Index',
    fullForm: 'Profitability Index',
    definition:
      'Present value of future cash inflows divided by initial cost (1 + NPV / |CF_0|).',
    formula: 'PI = PV(Future Cash Flows) / Initial Cost',
    textPatterns: ['\\bPI\\b'],
  },
  {
    term: 'EAA',
    shortLabel: 'Equivalent Annual Annuity',
    fullForm: 'Equivalent Annual Annuity',
    definition:
      'Converts a repeatable project’s 1-cycle NPV into an equivalent constant annual cash flow over its own life n for unequal-life comparison.',
    formula: 'EAA = NPV / PVIFA(WACC, n)',
    textPatterns: ['\\bEAA\\b'],
    latexPatterns: ['\\\\text\\{EAA\\}(?:_\\{?[^}]+\\}?)?'],
  },
  {
    term: 'LCM',
    shortLabel: 'Least Common Multiple',
    fullForm: 'Least Common Multiple Replacement Horizon',
    definition:
      'Common horizon (e.g., 6 years for 2-yr vs. 3-yr assets) used to compare unequal-lived projects via Replacement Chain.',
    textPatterns: ['\\bLCM\\b'],
  },
  {
    term: 'MACRS',
    shortLabel: 'Accelerated Tax Depr.',
    fullForm: 'Modified Accelerated Cost Recovery System',
    definition:
      'IRS front-loaded tax depreciation schedule (e.g., 3-yr MACRS: 33.33%, 44.45%, 14.81%, 7.41%) creating early tax shields.',
    textPatterns: ['\\bMACRS\\b'],
  },
  {
    term: 'OCF_t / Depr_t',
    aliases: ['OCF', 'OCF_t', 'Depr', 'Depr_t'],
    shortLabel: 'Operating CF & Depr.',
    fullForm: 'Project Operating Cash Flow & Depreciation Tax Shield',
    definition:
      'OCF_t = EBITDA(1 − T) + T(Depr_t), adding the non-cash depreciation tax savings back to after-tax operating profit.',
    textPatterns: ['\\bOCF(?:_[0-9t]+)?\\b', '\\bDepr(?:_[0-9t]+)?\\b'],
    latexPatterns: ['(?:\\\\text\\{OCF\\}|OCF)(?:_\\{?[0-9t]+\\}?)?', '\\\\text\\{Depr\\}(?:_\\{?[0-9t]+\\}?)?'],
  },
  {
    term: 'SV / BV_rem / AT Salv',
    aliases: ['SV', 'BV_rem', 'AT Salv'],
    shortLabel: 'Salvage & Book Value',
    fullForm: 'Salvage Value (SV), Remaining Book Value (BV_rem) & After-Tax Salvage',
    definition:
      'Net disposal cash flow = SV − T(SV − BV_rem). Selling below remaining book value generates a tax-loss refund!',
    textPatterns: ['\\b(?:SV|BV_rem|BV_[0-9]+|AT Salv)\\b'],
    latexPatterns: ['\\bSV\\b', 'BV_\\{?(?:\\\\text\\{rem\\}|[0-9]+)\\}?', '\\\\text\\{AT Salv(?:age)?\\}'],
  },
];

// Fast lookup map by lowercase term and alias
const GLOSSARY_MAP: Record<string, GlossaryEntry> = {};
for (const entry of FINANCE_GLOSSARY) {
  GLOSSARY_MAP[entry.term.toLowerCase()] = entry;
  for (const alias of entry.aliases ?? []) {
    GLOSSARY_MAP[alias.toLowerCase()] = entry;
  }
}

export function getGlossaryEntryByTerm(term: string): GlossaryEntry | undefined {
  return GLOSSARY_MAP[term.toLowerCase()];
}

const MAX_CACHE_ENTRIES = 1000;
function cacheSet<K, V>(map: Map<K, V>, key: K, value: V): void {
  if (map.size >= MAX_CACHE_ENTRIES) {
    const firstKey = map.keys().next().value;
    if (firstKey !== undefined) map.delete(firstKey);
  }
  map.set(key, value);
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

interface CompiledProsePattern {
  regexSource: string;
  entry: GlossaryEntry;
  priority: number;
}

const COMPILED_PROSE_PATTERNS: CompiledProsePattern[] = [];
for (const entry of FINANCE_GLOSSARY) {
  if (entry.textPatterns && entry.textPatterns.length > 0) {
    for (const pat of entry.textPatterns) {
      COMPILED_PROSE_PATTERNS.push({
        regexSource: pat,
        entry,
        priority: pat.length,
      });
    }
  } else {
    for (const tok of [entry.term, ...(entry.aliases ?? [])]) {
      if (tok.length >= 2 && /^[A-Za-z0-9_/%-]+$/.test(tok)) {
        COMPILED_PROSE_PATTERNS.push({
          regexSource: `(?<![A-Za-z0-9_])${escapeRegex(tok)}(?![A-Za-z0-9_])`,
          entry,
          priority: tok.length,
        });
      }
    }
  }
}

COMPILED_PROSE_PATTERNS.sort((a, b) => b.priority - a.priority);

const MASTER_PROSE_REGEX = new RegExp(
  `(${COMPILED_PROSE_PATTERNS.map((p) => p.regexSource).join('|')})(?![A-Za-z0-9_\\u0302\\u0304])`,
  'g'
);

const SINGLE_PROSE_REGEXES = COMPILED_PROSE_PATTERNS.map((p) => ({
  re: new RegExp(`^(?:${p.regexSource})$`),
  entry: p.entry,
}));

const PROSE_TOKEN_CACHE = new Map<string, GlossaryEntry | null>();

function resolveProseTokenEntry(token: string): GlossaryEntry | undefined {
  const direct = GLOSSARY_MAP[token.toLowerCase()];
  if (direct) return direct;

  if (PROSE_TOKEN_CACHE.has(token)) {
    return PROSE_TOKEN_CACHE.get(token) ?? undefined;
  }

  for (const item of SINGLE_PROSE_REGEXES) {
    if (item.re.test(token)) {
      cacheSet(PROSE_TOKEN_CACHE, token, item.entry);
      return item.entry;
    }
  }
  cacheSet(PROSE_TOKEN_CACHE, token, null);
  return undefined;
}

interface TextSegment {
  kind: 'text' | 'term';
  value: string;
  entry?: GlossaryEntry;
}

const TOKENIZE_CACHE = new Map<string, TextSegment[]>();
const TEXT_TERMS_CACHE = new Map<string, GlossaryEntry[]>();
const LATEX_TERMS_CACHE = new Map<string, GlossaryEntry[]>();

/**
 * Splits prose into plain text and matched symbol/abbreviation segments for inline Quick-Tips.
 */
export function tokenizeGlossaryText(text: string): TextSegment[] {
  if (!text) return [];
  const cached = TOKENIZE_CACHE.get(text);
  if (cached) return cached;

  const out: TextSegment[] = [];
  let lastIdx = 0;
  MASTER_PROSE_REGEX.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = MASTER_PROSE_REGEX.exec(text)) !== null) {
    if (match[0].length === 0) {
      MASTER_PROSE_REGEX.lastIndex++;
      continue;
    }
    const matched = match[1];
    const entry = resolveProseTokenEntry(matched);
    if (!entry) continue;

    // Prevent matching inside a preceding alphanumeric or Greek token
    if (match.index > 0) {
      const prevChar = text[match.index - 1];
      if (/[A-Za-z0-9_σραΔ]/.test(prevChar)) continue;
    }

    if (match.index > lastIdx) {
      out.push({ kind: 'text', value: text.slice(lastIdx, match.index) });
    }
    out.push({ kind: 'term', value: matched, entry });
    lastIdx = MASTER_PROSE_REGEX.lastIndex;
  }

  if (lastIdx < text.length) {
    out.push({ kind: 'text', value: text.slice(lastIdx) });
  }
  cacheSet(TOKENIZE_CACHE, text, out);
  return out;
}

/**
 * Extracts unique glossary entries mentioned anywhere inside a block of prose.
 */
export function extractGlossaryTermsFromText(text: string): GlossaryEntry[] {
  if (!text) return [];
  const cached = TEXT_TERMS_CACHE.get(text);
  if (cached) return cached;

  const seen = new Set<string>();
  const found: GlossaryEntry[] = [];
  for (const seg of tokenizeGlossaryText(text)) {
    if (seg.kind === 'term' && seg.entry && !seen.has(seg.entry.term)) {
      seen.add(seg.entry.term);
      found.push(seg.entry);
    }
  }
  cacheSet(TEXT_TERMS_CACHE, text, found);
  return found;
}

const COMPILED_LATEX_PATTERNS = FINANCE_GLOSSARY.filter(
  (e) => e.latexPatterns && e.latexPatterns.length > 0
).map((entry) => ({
  entry,
  regexes: entry.latexPatterns!.map((p) => new RegExp(p)),
}));

/**
 * Extracts glossary entries for symbols/abbreviations appearing inside a KaTeX LaTeX string.
 * Only inspects symbolic math; pure numeric equations return [].
 */
export function extractGlossaryEntriesFromLatex(latex: string): GlossaryEntry[] {
  if (!latex) return [];
  const cached = LATEX_TERMS_CACHE.get(latex);
  if (cached) return cached;

  const seen = new Set<string>();
  const found: GlossaryEntry[] = [];

  for (const { entry, regexes } of COMPILED_LATEX_PATTERNS) {
    if (seen.has(entry.term)) continue;
    for (const re of regexes) {
      if (re.test(latex)) {
        seen.add(entry.term);
        found.push(entry);
        break;
      }
    }
  }
  cacheSet(LATEX_TERMS_CACHE, latex, found);
  return found;
}
