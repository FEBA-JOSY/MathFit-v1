export type CategoryId =
  | 'tables'
  | 'squares'
  | 'cubes'
  | 'powers'
  | 'primes'
  | 'fractions';

export type Difficulty = 'easy' | 'medium' | 'hard';

export type TimerPreset = 'none' | '5' | '10' | '15' | 'custom';

export type OverallLimitPreset = 'none' | '5' | '10' | '15' | 'custom';

export type QuestionCountPreset = 'auto' | '10' | '20' | '30' | '50' | '100' | 'custom';

export type TablesSelectionPreset = 'all' | '1-10' | '1-15' | '1-20' | 'single' | 'custom';
export type MultiplierRangePreset = '1-10' | '1-20' | 'custom';

export type SquaresRangePreset = '1-10' | '1-20' | '1-30' | '1-40' | '1-50' | 'custom';
export type CubesRangePreset = '1-10' | '1-15' | '1-20' | '1-30' | 'custom';

export type PrimePracticeMode = 'prime-check' | 'prime-recall' | 'both';
export type FractionDirection = 'frac-to-pct' | 'pct-to-frac' | 'both';

export interface CategorySpecificConfig {
  tablesPreset: TablesSelectionPreset;
  singleTable: number;
  customTables: number[];
  multiplierPreset: MultiplierRangePreset;
  multiplierMin: number;
  multiplierMax: number;

  squaresPreset: SquaresRangePreset;
  squaresMin: number;
  squaresMax: number;

  cubesPreset: CubesRangePreset;
  cubesMin: number;
  cubesMax: number;

  powersBases: (2 | 3 | 5)[];

  primeMode: PrimePracticeMode;

  fractionDirection: FractionDirection;
}

export interface MixedCategoryRanges {
  tablesStart: number;
  tablesEnd: number;
  multiplierStart: number;
  multiplierEnd: number;

  squaresStart: number;
  squaresEnd: number;

  cubesStart: number;
  cubesEnd: number;

  powersBaseStart: 2 | 3 | 5;
  powersBaseEnd: 2 | 3 | 5;
  powersExpStart: number;
  powersExpEnd: number;

  primesStart: number;
  primesEnd: number;

  fractionDirection: FractionDirection;
  fractionDifficulty: Difficulty | 'all';
  selectedFractionKeys: string[] | null; // null = all matching difficulty
}

export interface WorkoutConfig {
  mode: 'single' | 'mixed' | 'quick';
  categories: CategoryId[];
  questionCount: number;
  perQuestionTimerSeconds: number | null; // null = no timer
  overallTimeLimitSeconds: number | null; // null = no overall limit
  difficulty: Difficulty;
  categoryConfig: CategorySpecificConfig;
  mixedRanges?: MixedCategoryRanges;
}

export type AnswerInputType = 'integer' | 'decimal' | 'fraction' | 'prime-bool';

export interface WorkoutQuestion {
  id: string;
  dedupeKey: string;
  category: CategoryId;
  prompt: string;
  subPrompt?: string;
  inputType: AnswerInputType;
  displayAnswer: string;
  numericAnswer?: number;
  expectedNum?: number;
  expectedDen?: number;
  isExactDecimal?: boolean;
  isPrimeAnswer?: boolean;
}

export interface QuestionAttemptRecord {
  question: WorkoutQuestion;
  incorrectAttempts: number;
  wrongAnswersEntered: string[];
  timeSpentMs: number;
}

export interface WorkoutSessionResult {
  id: string;
  completedAt: string; // ISO string
  localDate: string; // YYYY-MM-DD
  mode: 'single' | 'mixed' | 'quick';
  categories: CategoryId[];
  difficulty: Difficulty;
  totalQuestions: number;
  firstTryCorrect: number;
  totalIncorrectAttempts: number;
  accuracy: number; // percentage 0..100
  totalTimeSeconds: number;
  avgTimePerQuestionSeconds: number;
  incorrectQuestions: {
    prompt: string;
    subPrompt?: string;
    category: CategoryId;
    correctAnswer: string;
    incorrectAttempts: number;
    wrongAnswersEntered: string[];
  }[];
}

export interface AppSettings {
  theme: 'light' | 'dark';
  defaultQuestionCount: number;
  defaultTimerPreset: TimerPreset;
  defaultCustomTimerSeconds: number;
  defaultOverallLimitMinutes: number | null;
  defaultDifficulty: Difficulty;
  quickWorkoutCategories: CategoryId[];
}

export interface ProgressData {
  currentStreak: number;
  longestStreak: number;
  lastPracticeDate: string | null; // YYYY-MM-DD
  history: WorkoutSessionResult[];
}
