export type SkillPillar =
  | 'macro_banking'
  | 'equities_valuation'
  | 'real_estate_credit'
  | 'fx_derivatives'
  | 'quant_python'
  | 'risk_regulation';

export type SimulationKind =
  | 'financial_flow'
  | 'tvm_compounding'
  | 'real_estate_analyzer'
  | 'bond_duration'
  | 'options_payoff'
  | 'python_quant';

export interface GlossaryTerm {
  term: string;
  definition: string;
  mechanism: string;
}

export interface WorkedExample {
  title: string;
  formula: string;
  whyItWorks: string;
  inputs: { label: string; value: string }[];
  steps: string[];
  result: string;
}

export interface ComparativeCase {
  title: string;
  kenyaContext: string;
  globalContext: string;
  keyTakeaway: string;
}

export interface MisconceptionItem {
  myth: string;
  reality: string;
  epistemicStatus: 'Established Principle' | 'Empirical Regularity' | 'Market Theory';
}

export interface LessonQuizQuestion {
  id: string;
  type: 'math' | 'scenario' | 'critical_thinking';
  prompt: string;
  hint?: string;
  expectedConcepts: string[];
  modelAnswer: string;
  maxPoints: number;
}

export interface DailyScheduleBlock {
  phase:
    | 'Theoretical Learning'
    | 'Mathematical Learning'
    | 'Practical Exercises'
    | 'Financial Research'
    | 'Python & Quantitative Work'
    | 'Revision & Assessment';
  durationHours: number;
  objective: string;
}

export interface FullLessonContent {
  day: number;
  lessonCode: string;
  moduleId: number;
  title: string;
  subtitle: string;
  estimatedHours: number;
  schedule: DailyScheduleBlock[];
  recommendedSim: SimulationKind;
  glossary: GlossaryTerm[];
  theoreticalSections: {
    heading: string;
    body: string[];
    mechanismHighlight: string;
  }[];
  workedExamples: WorkedExample[];
  comparativeCases: ComparativeCase[];
  misconceptions: MisconceptionItem[];
  practicalAssignment: {
    title: string;
    context: string;
    deliverables: string[];
  };
  researchBrief: {
    topic: string;
    sourcesToConsult: string[];
    guidingQuestions: string[];
  };
  pythonModule: {
    title: string;
    explanation: string;
    code: string;
    presetId?: string;
    lineByLine: { lines: string; meaning: string }[];
  };
  assessment: LessonQuizQuestion[];
}

export interface DaySummary {
  day: number;
  lessonCode: string;
  moduleId: number;
  title: string;
  focus: string;
  recommendedSim: SimulationKind;
  pythonTopic: string;
}

export interface ModuleDefinition {
  id: number;
  title: string;
  dayStart: number;
  dayEnd: number;
  pillar: SkillPillar;
  macroGroup: 'Foundations & Macro' | 'Markets & Currencies' | 'Real Assets & Credit' | 'Quant, Law & History';
  summary: string;
  topics: string[];
}

export interface CapstoneProject {
  id: string;
  number: number;
  title: string;
  unlockDay: number;
  deliverableType: string;
  description: string;
  checklist: string[];
  linkedSim: SimulationKind;
}

export interface AssessmentRecord {
  day: number;
  lessonTitle: string;
  score: number;
  passed: boolean;
  completedAt: string;
  weakTopics: string[];
  feedbackSummary: string;
  answers: Record<string, string>;
}

export interface LearnerProgress {
  currentDay: number;
  unlockedMaxDay: number;
  xp: number;
  streakDays: number;
  completedDays: number[];
  assessments: Record<number, AssessmentRecord>;
  weakAreas: string[];
  completedPracticalDays: number[];
  completedCapstones: string[];
  capstoneNotes: Record<string, string>;
  skills: Record<SkillPillar, number>;
}
