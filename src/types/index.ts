export type ModuleTier = 'overview' | 'core' | 'bridge' | 'practice';

export type ModuleId =
  | 'command-center'
  | 'tvm'
  | 'risk-return'
  | 'stocks-valuation'
  | 'cost-of-capital'
  | 'capital-budgeting'
  | 'cheat-sheet'
  | 'concept-quiz'
  | 'trap-hunter'
  | 'mock-finals';

export interface ModuleMeta {
  id: ModuleId;
  number: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  tier: ModuleTier;
  chapterRef: string;
  whiteboardRef?: string;
  weightLabel?: string;
  requires?: string;
  unlocks?: string;
  whyHere?: string;
  keywords: string[];
}

export interface AnalogyBox {
  title: string;
  headline: string;
  paragraphs: string[];
  takeaway: string;
}

export interface FormulaCard {
  label: string;
  latex: string;
  note: string;
}

export interface MentalModelPoint {
  title: string;
  detail: string;
  formulaLatex?: string;
  notes?: string;
}

export interface ComparisonRow {
  feature: string;
  columns: string[];
}

export interface ExamTrap {
  id: string;
  title: string;
  summary: string;
  whyItFails: string;
  fixSummary: string;
  fixFormulaLatex?: string;
}

export interface WorkedStep {
  label: string;
  detail: string;
  formulaLatex?: string;
  result?: string;
}

export interface WorkedExampleBlock {
  id: string;
  title: string;
  sourceRef: string;
  description: string;
  givenData: string[];
  steps: WorkedStep[];
  finalAnswer: string;
  manualFormula?: string;
}

export type AnswerUnit =
  | '$'
  | '$M'
  | '%'
  | '% pts'
  | 'yrs'
  | 'mos'
  | 'x'
  | 'ratio'
  | 'shares'
  | 'M sh'
  | '';

export interface NumericalInputPart {
  id: string;
  label: string;
  unit: AnswerUnit;
  expected: number;
  tolerance: number;
  decimals?: number;
  placeholder?: string;
}

export interface PracticeProblemBlock {
  id: string;
  title: string;
  sourceRef: string;
  difficulty: 'Core' | 'Exam Level' | 'Challenge';
  marks: number;
  prompt: string;
  givenTable?: {
    headers: string[];
    rows: string[][];
  };
  parts: NumericalInputPart[];
  hints: string[];
  manualFormula?: string;
  solutionSteps: WorkedStep[];
  patternTag?: string;
  matchedExampleIndex?: number;
}

export interface FormulaDefinition {
  symbol: string;
  fullForm?: string;
  meaning: string;
  formula?: string;
}

export interface ConceptWalkthrough {
  title: string;
  patternTag?: string;
  sourceRef: string;
  scenario: string;
  givenTable?: {
    headers: string[];
    rows: string[][];
  };
  steps: WorkedStep[];
  finalAnswer: string;
  manualFormula?: string;
}

export interface ConceptQuickMcq {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ConceptPractice {
  mcq: ConceptQuickMcq;
  numericals: PracticeProblemBlock[];
}

export interface ConceptSection {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  intuition: string[];
  deepExplanation: string[];
  formulaLatex?: string;
  formulaNote?: string;
  symbolLegend?: FormulaDefinition[];
  walkthroughs: ConceptWalkthrough[];
  commonMistake: {
    trap: string;
    whyWrong: string;
    howToAvoid: string;
  };
  practice: ConceptPractice;
}

export interface ModuleSectionContent {
  id: ModuleId;
  overview: string;
  learningGoals: string[];
  analogy: AnalogyBox;
  keyFormulas: FormulaCard[];
  mentalModelTitle: string;
  mentalModelPoints: MentalModelPoint[];
  conceptSections?: ConceptSection[];
  comparisonTable?: {
    title: string;
    headers: string[];
    rows: ComparisonRow[];
  };
  secondaryTable?: {
    title: string;
    headers: string[];
    rows: ComparisonRow[];
  };
  rubricWarning?: {
    title: string;
    message: string;
  };
  traps: ExamTrap[];
  examples: WorkedExampleBlock[];
  practiceProblems: PracticeProblemBlock[];
}

export interface MockExamQuestion {
  id: string;
  number: number;
  title: string;
  topicTag: string;
  marks: number;
  prompt: string;
  givenTable?: {
    headers: string[];
    rows: string[][];
  };
  parts: NumericalInputPart[];
  hints: string[];
  manualFormula?: string;
  solutionSteps: WorkedStep[];
  rubricCriteria: string[];
}

export interface MockExamSpec {
  id: string;
  number: number;
  title: string;
  domain: string;
  totalMarks: number;
  durationMinutes: number;
  difficulty: string;
  scenario: string;
  topicsTested: string[];
  pacingGuide: { window: string; target: string }[];
  questions: MockExamQuestion[];
}

export interface TrapDrillItem {
  id: string;
  number: number;
  title: string;
  topic: string;
  chapterRef: string;
  symptom: string;
  flawedWork: string;
  flawedAnswer: string;
  questionPrompt: string;
  expectedAnswer: number;
  unit: AnswerUnit;
  tolerance: number;
  decimals?: number;
  fixFormulaLatex: string;
  fixedSteps: string[];
  hint: string;
  explanation: string;
}

export type QuizTopic =
  | 'TVM'
  | 'Risk & Return'
  | 'Stocks & Valuation'
  | 'Cost of Capital'
  | 'Capital Budgeting';

export interface QuizQuestion {
  id: string;
  topic: QuizTopic;
  difficulty: 'Core' | 'Exam Trap' | 'Calculation';
  question: string;
  formulaLatex?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CheatSheetCard {
  id: string;
  title: string;
  badge: string;
  chapterRef: string;
  description: string;
  formulas: { label: string; latex: string; note?: string }[];
  formulaLabPage?: {
    chapterPage: 1 | 2 | 3 | 4 | 5;
    label: string;
  };
}

export interface ProgressState {
  version: number;
  completedLessons: string[];
  passedTasks: Record<string, number>;
  solvedConceptChecks?: string[];
  solvedTraps: string[];
  passedMocks: Record<string, number>;
  quizCorrectIds: string[];
}
