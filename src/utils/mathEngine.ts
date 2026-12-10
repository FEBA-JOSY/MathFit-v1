import {
  CategoryId,
  CategorySpecificConfig,
  Difficulty,
  MixedCategoryRanges,
  WorkoutConfig,
  WorkoutQuestion,
} from '../types';

export const ALL_CATEGORIES: CategoryId[] = [
  'tables',
  'squares',
  'cubes',
  'powers',
  'primes',
  'fractions',
];

export const CATEGORY_META: Record<
  CategoryId,
  {
    title: string;
    shortTitle: string;
    rangeLabel: string;
    description: string;
  }
> = {
  tables: {
    title: 'Multiplication Tables',
    shortTitle: 'Tables',
    rangeLabel: '1 to 30',
    description: 'Rapid recall of multiplication tables up to 30 with custom multipliers.',
  },
  squares: {
    title: 'Squares',
    shortTitle: 'Squares',
    rangeLabel: '1² to 50²',
    description: 'Memorise perfect squares from 1 to 50 for fast simplification.',
  },
  cubes: {
    title: 'Cubes',
    shortTitle: 'Cubes',
    rangeLabel: '1³ to 30³',
    description: 'Master cubes from 1 to 30 for number series and approximations.',
  },
  powers: {
    title: 'Powers',
    shortTitle: 'Powers',
    rangeLabel: '2, 3, 5 (1–6)',
    description: 'Exponents of bases 2, 3, and 5 up to power 6.',
  },
  primes: {
    title: 'Prime Numbers',
    shortTitle: 'Primes',
    rangeLabel: '1 to 200',
    description: 'Identify primes and recall next/previous primes up to 200.',
  },
  fractions: {
    title: 'Fraction–Percentage Conversion',
    shortTitle: 'Fractions & %',
    rangeLabel: 'F ↔ %',
    description: 'High-frequency banking exam fraction and percentage equivalents.',
  },
};

export const DEFAULT_CATEGORY_CONFIG: CategorySpecificConfig = {
  tablesPreset: 'all',
  singleTable: 17,
  customTables: [12, 13, 14, 15, 16, 17, 18, 19],
  multiplierPreset: '1-10',
  multiplierMin: 1,
  multiplierMax: 10,

  squaresPreset: '1-50',
  squaresMin: 1,
  squaresMax: 50,

  cubesPreset: '1-30',
  cubesMin: 1,
  cubesMax: 30,

  powersBases: [2, 3, 5],

  primeMode: 'both',

  fractionDirection: 'both',
};

export function createDefaultMixedRanges(difficulty: Difficulty = 'medium'): MixedCategoryRanges {
  return {
    tablesStart: 1,
    tablesEnd: 30,
    multiplierStart: 1,
    multiplierEnd: 20,

    squaresStart: 1,
    squaresEnd: 50,

    cubesStart: 1,
    cubesEnd: 30,

    powersBaseStart: 2,
    powersBaseEnd: 5,
    powersExpStart: 1,
    powersExpEnd: 6,

    primesStart: 1,
    primesEnd: 200,

    fractionDirection: 'both',
    fractionDifficulty: difficulty,
    selectedFractionKeys: null,
  };
}

// Deterministic prime checker (1 is neither prime nor composite)
export function isPrime(n: number): boolean {
  if (!Number.isInteger(n) || n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  const limit = Math.floor(Math.sqrt(n));
  for (let i = 3; i <= limit; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

export const PRIMES_UP_TO_200: number[] = Array.from({ length: 200 }, (_, i) => i + 1).filter(
  isPrime
);

export function getNextPrimeAfter(n: number): number | null {
  for (let i = n + 1; i <= 211; i++) {
    if (isPrime(i)) return i;
  }
  return null;
}

export function getPreviousPrimeBefore(n: number): number | null {
  for (let i = n - 1; i >= 2; i--) {
    if (isPrime(i)) return i;
  }
  return null;
}

export interface FractionItem {
  num: number;
  den: number;
  pctDisplay: string;
  pctExactValue: number;
  isExactDecimal: boolean;
  difficulty: Difficulty;
  altPctLabel?: string;
}

export const FRACTION_CONVERSIONS: FractionItem[] = [
  // Easy: halves, quarters, fifths, tenths, twentieths, 1/25, 1/50
  { num: 1, den: 2, pctDisplay: '50%', pctExactValue: 50, isExactDecimal: true, difficulty: 'easy' },
  { num: 1, den: 4, pctDisplay: '25%', pctExactValue: 25, isExactDecimal: true, difficulty: 'easy' },
  { num: 3, den: 4, pctDisplay: '75%', pctExactValue: 75, isExactDecimal: true, difficulty: 'easy' },
  { num: 1, den: 5, pctDisplay: '20%', pctExactValue: 20, isExactDecimal: true, difficulty: 'easy' },
  { num: 2, den: 5, pctDisplay: '40%', pctExactValue: 40, isExactDecimal: true, difficulty: 'easy' },
  { num: 3, den: 5, pctDisplay: '60%', pctExactValue: 60, isExactDecimal: true, difficulty: 'easy' },
  { num: 4, den: 5, pctDisplay: '80%', pctExactValue: 80, isExactDecimal: true, difficulty: 'easy' },
  { num: 1, den: 10, pctDisplay: '10%', pctExactValue: 10, isExactDecimal: true, difficulty: 'easy' },
  { num: 3, den: 10, pctDisplay: '30%', pctExactValue: 30, isExactDecimal: true, difficulty: 'easy' },
  { num: 7, den: 10, pctDisplay: '70%', pctExactValue: 70, isExactDecimal: true, difficulty: 'easy' },
  { num: 9, den: 10, pctDisplay: '90%', pctExactValue: 90, isExactDecimal: true, difficulty: 'easy' },
  { num: 1, den: 20, pctDisplay: '5%', pctExactValue: 5, isExactDecimal: true, difficulty: 'easy' },
  { num: 3, den: 20, pctDisplay: '15%', pctExactValue: 15, isExactDecimal: true, difficulty: 'easy' },
  { num: 7, den: 20, pctDisplay: '35%', pctExactValue: 35, isExactDecimal: true, difficulty: 'easy' },
  { num: 9, den: 20, pctDisplay: '45%', pctExactValue: 45, isExactDecimal: true, difficulty: 'easy' },
  { num: 11, den: 20, pctDisplay: '55%', pctExactValue: 55, isExactDecimal: true, difficulty: 'easy' },
  { num: 13, den: 20, pctDisplay: '65%', pctExactValue: 65, isExactDecimal: true, difficulty: 'easy' },
  { num: 17, den: 20, pctDisplay: '85%', pctExactValue: 85, isExactDecimal: true, difficulty: 'easy' },
  { num: 19, den: 20, pctDisplay: '95%', pctExactValue: 95, isExactDecimal: true, difficulty: 'easy' },
  { num: 1, den: 25, pctDisplay: '4%', pctExactValue: 4, isExactDecimal: true, difficulty: 'easy' },
  { num: 1, den: 50, pctDisplay: '2%', pctExactValue: 2, isExactDecimal: true, difficulty: 'easy' },

  // Medium: eighths, sixteenths, twenty-fifths, fortieths
  { num: 1, den: 8, pctDisplay: '12.5%', pctExactValue: 12.5, isExactDecimal: true, difficulty: 'medium' },
  { num: 3, den: 8, pctDisplay: '37.5%', pctExactValue: 37.5, isExactDecimal: true, difficulty: 'medium' },
  { num: 5, den: 8, pctDisplay: '62.5%', pctExactValue: 62.5, isExactDecimal: true, difficulty: 'medium' },
  { num: 7, den: 8, pctDisplay: '87.5%', pctExactValue: 87.5, isExactDecimal: true, difficulty: 'medium' },
  { num: 1, den: 16, pctDisplay: '6.25%', pctExactValue: 6.25, isExactDecimal: true, difficulty: 'medium' },
  { num: 3, den: 16, pctDisplay: '18.75%', pctExactValue: 18.75, isExactDecimal: true, difficulty: 'medium' },
  { num: 5, den: 16, pctDisplay: '31.25%', pctExactValue: 31.25, isExactDecimal: true, difficulty: 'medium' },
  { num: 7, den: 16, pctDisplay: '43.75%', pctExactValue: 43.75, isExactDecimal: true, difficulty: 'medium' },
  { num: 9, den: 16, pctDisplay: '56.25%', pctExactValue: 56.25, isExactDecimal: true, difficulty: 'medium' },
  { num: 11, den: 16, pctDisplay: '68.75%', pctExactValue: 68.75, isExactDecimal: true, difficulty: 'medium' },
  { num: 13, den: 16, pctDisplay: '81.25%', pctExactValue: 81.25, isExactDecimal: true, difficulty: 'medium' },
  { num: 15, den: 16, pctDisplay: '93.75%', pctExactValue: 93.75, isExactDecimal: true, difficulty: 'medium' },
  { num: 1, den: 40, pctDisplay: '2.5%', pctExactValue: 2.5, isExactDecimal: true, difficulty: 'medium' },
  { num: 3, den: 40, pctDisplay: '7.5%', pctExactValue: 7.5, isExactDecimal: true, difficulty: 'medium' },
  { num: 9, den: 40, pctDisplay: '22.5%', pctExactValue: 22.5, isExactDecimal: true, difficulty: 'medium' },
  { num: 11, den: 40, pctDisplay: '27.5%', pctExactValue: 27.5, isExactDecimal: true, difficulty: 'medium' },
  { num: 2, den: 25, pctDisplay: '8%', pctExactValue: 8, isExactDecimal: true, difficulty: 'medium' },
  { num: 3, den: 25, pctDisplay: '12%', pctExactValue: 12, isExactDecimal: true, difficulty: 'medium' },
  { num: 4, den: 25, pctDisplay: '16%', pctExactValue: 16, isExactDecimal: true, difficulty: 'medium' },
  { num: 6, den: 25, pctDisplay: '24%', pctExactValue: 24, isExactDecimal: true, difficulty: 'medium' },
  { num: 7, den: 25, pctDisplay: '28%', pctExactValue: 28, isExactDecimal: true, difficulty: 'medium' },
  { num: 9, den: 25, pctDisplay: '36%', pctExactValue: 36, isExactDecimal: true, difficulty: 'medium' },
  { num: 11, den: 25, pctDisplay: '44%', pctExactValue: 44, isExactDecimal: true, difficulty: 'medium' },
  { num: 12, den: 25, pctDisplay: '48%', pctExactValue: 48, isExactDecimal: true, difficulty: 'medium' },

  // Hard: thirds, sixths, sevenths, ninths, elevenths, twelfths, fifteenths, eightieths
  { num: 1, den: 3, pctDisplay: '33.33%', altPctLabel: '33⅓%', pctExactValue: 100 / 3, isExactDecimal: false, difficulty: 'hard' },
  { num: 2, den: 3, pctDisplay: '66.67%', altPctLabel: '66⅔%', pctExactValue: 200 / 3, isExactDecimal: false, difficulty: 'hard' },
  { num: 1, den: 6, pctDisplay: '16.67%', altPctLabel: '16⅔%', pctExactValue: 100 / 6, isExactDecimal: false, difficulty: 'hard' },
  { num: 5, den: 6, pctDisplay: '83.33%', altPctLabel: '83⅓%', pctExactValue: 500 / 6, isExactDecimal: false, difficulty: 'hard' },
  { num: 1, den: 7, pctDisplay: '14.28%', altPctLabel: '14²⁄₇%', pctExactValue: 100 / 7, isExactDecimal: false, difficulty: 'hard' },
  { num: 2, den: 7, pctDisplay: '28.57%', altPctLabel: '28⁴⁄₇%', pctExactValue: 200 / 7, isExactDecimal: false, difficulty: 'hard' },
  { num: 3, den: 7, pctDisplay: '42.86%', altPctLabel: '42⁶⁄₇%', pctExactValue: 300 / 7, isExactDecimal: false, difficulty: 'hard' },
  { num: 4, den: 7, pctDisplay: '57.14%', altPctLabel: '57¹⁄₇%', pctExactValue: 400 / 7, isExactDecimal: false, difficulty: 'hard' },
  { num: 5, den: 7, pctDisplay: '71.43%', altPctLabel: '71³⁄₇%', pctExactValue: 500 / 7, isExactDecimal: false, difficulty: 'hard' },
  { num: 1, den: 9, pctDisplay: '11.11%', altPctLabel: '11¹⁄₉%', pctExactValue: 100 / 9, isExactDecimal: false, difficulty: 'hard' },
  { num: 2, den: 9, pctDisplay: '22.22%', altPctLabel: '22²⁄₉%', pctExactValue: 200 / 9, isExactDecimal: false, difficulty: 'hard' },
  { num: 4, den: 9, pctDisplay: '44.44%', altPctLabel: '44⁴⁄₉%', pctExactValue: 400 / 9, isExactDecimal: false, difficulty: 'hard' },
  { num: 5, den: 9, pctDisplay: '55.56%', altPctLabel: '55⁵⁄₉%', pctExactValue: 500 / 9, isExactDecimal: false, difficulty: 'hard' },
  { num: 7, den: 9, pctDisplay: '77.78%', altPctLabel: '77⁷⁄₉%', pctExactValue: 700 / 9, isExactDecimal: false, difficulty: 'hard' },
  { num: 1, den: 11, pctDisplay: '9.09%', altPctLabel: '9¹⁄₁₁%', pctExactValue: 100 / 11, isExactDecimal: false, difficulty: 'hard' },
  { num: 2, den: 11, pctDisplay: '18.18%', altPctLabel: '18²⁄₁₁%', pctExactValue: 200 / 11, isExactDecimal: false, difficulty: 'hard' },
  { num: 3, den: 11, pctDisplay: '27.27%', altPctLabel: '27³⁄₁₁%', pctExactValue: 300 / 11, isExactDecimal: false, difficulty: 'hard' },
  { num: 1, den: 12, pctDisplay: '8.33%', altPctLabel: '8⅓%', pctExactValue: 100 / 12, isExactDecimal: false, difficulty: 'hard' },
  { num: 5, den: 12, pctDisplay: '41.67%', altPctLabel: '41⅔%', pctExactValue: 500 / 12, isExactDecimal: false, difficulty: 'hard' },
  { num: 7, den: 12, pctDisplay: '58.33%', altPctLabel: '58⅓%', pctExactValue: 700 / 12, isExactDecimal: false, difficulty: 'hard' },
  { num: 11, den: 12, pctDisplay: '91.67%', altPctLabel: '91⅔%', pctExactValue: 1100 / 12, isExactDecimal: false, difficulty: 'hard' },
  { num: 1, den: 15, pctDisplay: '6.67%', altPctLabel: '6⅔%', pctExactValue: 100 / 15, isExactDecimal: false, difficulty: 'hard' },
  { num: 2, den: 15, pctDisplay: '13.33%', altPctLabel: '13⅓%', pctExactValue: 200 / 15, isExactDecimal: false, difficulty: 'hard' },
  { num: 4, den: 15, pctDisplay: '26.67%', altPctLabel: '26⅔%', pctExactValue: 400 / 15, isExactDecimal: false, difficulty: 'hard' },
  { num: 7, den: 15, pctDisplay: '46.67%', altPctLabel: '46⅔%', pctExactValue: 700 / 15, isExactDecimal: false, difficulty: 'hard' },
  { num: 1, den: 80, pctDisplay: '1.25%', pctExactValue: 1.25, isExactDecimal: true, difficulty: 'hard' },
];

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function makeRange(min: number, max: number): number[] {
  const lo = Math.max(1, Math.min(min, max));
  const hi = Math.max(lo, max);
  return Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
}

function getSelectedTables(cfg: CategorySpecificConfig): number[] {
  switch (cfg.tablesPreset) {
    case '1-10':
      return makeRange(1, 10);
    case '1-15':
      return makeRange(1, 15);
    case '1-20':
      return makeRange(1, 20);
    case 'single':
      return [Math.min(30, Math.max(1, cfg.singleTable))];
    case 'custom': {
      const valid = cfg.customTables.filter((n) => n >= 1 && n <= 30);
      return valid.length > 0 ? valid : makeRange(1, 30);
    }
    case 'all':
    default:
      return makeRange(1, 30);
  }
}

function getMultiplierBounds(cfg: CategorySpecificConfig): [number, number] {
  if (cfg.multiplierPreset === '1-10') return [1, 10];
  if (cfg.multiplierPreset === '1-20') return [1, 20];
  const lo = Math.max(1, Math.min(30, cfg.multiplierMin));
  const hi = Math.max(lo, Math.min(30, cfg.multiplierMax));
  return [lo, hi];
}

function filterByDifficultyNumbers(pool: number[], difficulty: Difficulty): number[] {
  if (pool.length <= 5) return pool;
  const sorted = [...pool].sort((a, b) => a - b);
  const n = sorted.length;
  if (difficulty === 'easy') {
    const slice = sorted.slice(0, Math.max(5, Math.ceil(n * 0.45)));
    return slice;
  }
  if (difficulty === 'medium') {
    const start = Math.floor(n * 0.2);
    const end = Math.min(n, Math.ceil(n * 0.8));
    const slice = sorted.slice(start, Math.max(start + 5, end));
    return slice.length >= 4 ? slice : sorted;
  }
  const slice = sorted.slice(Math.floor(n * 0.4));
  return slice.length >= 4 ? slice : sorted;
}

function buildCategoryPool(
  category: CategoryId,
  difficulty: Difficulty,
  cfg: CategorySpecificConfig,
  isSingleCategoryWorkout: boolean
): Omit<WorkoutQuestion, 'id'>[] {
  switch (category) {
    case 'tables': {
      const baseTables = isSingleCategoryWorkout ? getSelectedTables(cfg) : makeRange(1, 30);
      const [mMin, mMax] = isSingleCategoryWorkout ? getMultiplierBounds(cfg) : [1, 20];

      let tables = baseTables;
      let mults = makeRange(mMin, mMax);

      // Apply difficulty preference strictly within the chosen ranges
      if (tables.length > 4) {
        tables = filterByDifficultyNumbers(tables, difficulty);
      }
      if (mults.length > 4) {
        if (difficulty === 'easy') {
          mults = mults.filter((m) => m <= Math.min(mMax, 10));
          if (mults.length === 0) mults = makeRange(mMin, mMax);
        } else if (difficulty === 'medium') {
          mults = mults.filter((m) => m >= Math.max(mMin, 3) && m <= Math.min(mMax, 15));
          if (mults.length === 0) mults = makeRange(mMin, mMax);
        } else {
          mults = mults.filter((m) => m >= Math.max(mMin, 4));
          if (mults.length === 0) mults = makeRange(mMin, mMax);
        }
      }

      // Avoid trivial × 1 on medium/hard unless that's the only multiplier
      if (difficulty !== 'easy' && mults.length > 1) {
        mults = mults.filter((m) => m > 1);
      }
      if (difficulty !== 'easy' && tables.length > 1) {
        tables = tables.filter((t) => t > 1);
      }

      const pool: Omit<WorkoutQuestion, 'id'>[] = [];
      for (const t of tables) {
        for (const m of mults) {
          const ans = t * m;
          pool.push({
            dedupeKey: `tables:${t}x${m}`,
            category: 'tables',
            prompt: `${t} × ${m} = ?`,
            inputType: 'integer',
            displayAnswer: String(ans),
            numericAnswer: ans,
          });
        }
      }
      return pool;
    }

    case 'squares': {
      let lo = 1;
      let hi = 50;
      if (isSingleCategoryWorkout) {
        if (cfg.squaresPreset === '1-10') [lo, hi] = [1, 10];
        else if (cfg.squaresPreset === '1-20') [lo, hi] = [1, 20];
        else if (cfg.squaresPreset === '1-30') [lo, hi] = [1, 30];
        else if (cfg.squaresPreset === '1-40') [lo, hi] = [1, 40];
        else if (cfg.squaresPreset === '1-50') [lo, hi] = [1, 50];
        else {
          lo = Math.max(1, Math.min(50, cfg.squaresMin));
          hi = Math.max(lo, Math.min(50, cfg.squaresMax));
        }
      }
      let nums = makeRange(lo, hi);
      if (nums.length > 8) {
        nums = filterByDifficultyNumbers(nums, difficulty);
      }
      if (difficulty !== 'easy' && nums.length > 1) {
        nums = nums.filter((n) => n > 2);
      }
      return nums.map((n) => ({
        dedupeKey: `squares:${n}`,
        category: 'squares',
        prompt: `${n}² = ?`,
        inputType: 'integer',
        displayAnswer: String(n * n),
        numericAnswer: n * n,
      }));
    }

    case 'cubes': {
      let lo = 1;
      let hi = 30;
      if (isSingleCategoryWorkout) {
        if (cfg.cubesPreset === '1-10') [lo, hi] = [1, 10];
        else if (cfg.cubesPreset === '1-15') [lo, hi] = [1, 15];
        else if (cfg.cubesPreset === '1-20') [lo, hi] = [1, 20];
        else if (cfg.cubesPreset === '1-30') [lo, hi] = [1, 30];
        else {
          lo = Math.max(1, Math.min(30, cfg.cubesMin));
          hi = Math.max(lo, Math.min(30, cfg.cubesMax));
        }
      }
      let nums = makeRange(lo, hi);
      if (nums.length > 6) {
        nums = filterByDifficultyNumbers(nums, difficulty);
      }
      if (difficulty !== 'easy' && nums.length > 1) {
        nums = nums.filter((n) => n > 2);
      }
      return nums.map((n) => ({
        dedupeKey: `cubes:${n}`,
        category: 'cubes',
        prompt: `${n}³ = ?`,
        inputType: 'integer',
        displayAnswer: String(n * n * n),
        numericAnswer: n * n * n,
      }));
    }

    case 'powers': {
      const bases: (2 | 3 | 5)[] =
        isSingleCategoryWorkout && cfg.powersBases.length > 0 ? cfg.powersBases : [2, 3, 5];
      let exponents = [1, 2, 3, 4, 5, 6];
      if (difficulty === 'easy') exponents = [1, 2, 3, 4];
      else if (difficulty === 'medium') exponents = [2, 3, 4, 5];
      else exponents = [3, 4, 5, 6];

      const SUPERSCRIPTS: Record<number, string> = {
        1: '¹',
        2: '²',
        3: '³',
        4: '⁴',
        5: '⁵',
        6: '⁶',
      };

      const pool: Omit<WorkoutQuestion, 'id'>[] = [];
      for (const b of bases) {
        for (const e of exponents) {
          const val = Math.pow(b, e);
          pool.push({
            dedupeKey: `powers:${b}^${e}`,
            category: 'powers',
            prompt: `${b}${SUPERSCRIPTS[e]} = ?`,
            inputType: 'integer',
            displayAnswer: String(val),
            numericAnswer: val,
          });
        }
      }
      return pool;
    }

    case 'primes': {
      const mode = isSingleCategoryWorkout ? cfg.primeMode : 'both';
      const [lo, hi] =
        difficulty === 'easy'
          ? [1, 60]
          : difficulty === 'medium'
          ? [30, 140]
          : [70, 200];

      const pool: Omit<WorkoutQuestion, 'id'>[] = [];

      if (mode === 'prime-check' || mode === 'both') {
        // Include balanced prime and non-prime numbers within range (always include 1 in easy/both!)
        const rangeNums = makeRange(lo, hi);
        const primesInRange = rangeNums.filter(isPrime);
        const nonPrimesInRange = rangeNums.filter((n) => !isPrime(n));

        // Sample balanced non-primes (prioritising odd non-primes & 1 so it's genuinely challenging!)
        const trickyNonPrimes = nonPrimesInRange.filter((n) => n === 1 || n % 2 !== 0);
        const selectedNonPrimes = shuffleArray(
          trickyNonPrimes.length >= primesInRange.length ? trickyNonPrimes : nonPrimesInRange
        ).slice(0, primesInRange.length + 2);

        if (lo > 1 && Math.random() < 0.35) {
          selectedNonPrimes.push(1);
        }

        for (const n of [...primesInRange, ...selectedNonPrimes]) {
          const primeFlag = isPrime(n);
          pool.push({
            dedupeKey: `primes:check:${n}`,
            category: 'primes',
            prompt: `Is ${n} a prime number?`,
            subPrompt: 'Select Prime or Not Prime',
            inputType: 'prime-bool',
            displayAnswer: primeFlag ? 'Prime' : 'Not Prime',
            isPrimeAnswer: primeFlag,
          });
        }
      }

      if (mode === 'prime-recall' || mode === 'both') {
        const anchors = makeRange(Math.max(3, lo), Math.min(198, hi));
        for (const n of anchors) {
          const nextP = getNextPrimeAfter(n);
          if (nextP !== null && nextP <= 211) {
            pool.push({
              dedupeKey: `primes:next:${n}`,
              category: 'primes',
              prompt: `Next prime after ${n}?`,
              subPrompt: 'Prime Number Recall',
              inputType: 'integer',
              displayAnswer: String(nextP),
              numericAnswer: nextP,
            });
          }
          const prevP = getPreviousPrimeBefore(n);
          if (prevP !== null && n >= 4) {
            pool.push({
              dedupeKey: `primes:prev:${n}`,
              category: 'primes',
              prompt: `Previous prime before ${n}?`,
              subPrompt: 'Prime Number Recall',
              inputType: 'integer',
              displayAnswer: String(prevP),
              numericAnswer: prevP,
            });
          }
        }
      }

      return pool;
    }

    case 'fractions': {
      const direction = isSingleCategoryWorkout ? cfg.fractionDirection : 'both';
      let items = FRACTION_CONVERSIONS.filter((f) => f.difficulty === difficulty);
      if (difficulty === 'medium') {
        items = FRACTION_CONVERSIONS.filter(
          (f) => f.difficulty === 'medium' || f.difficulty === 'easy'
        );
        // Weight medium items higher
        const medOnly = FRACTION_CONVERSIONS.filter((f) => f.difficulty === 'medium');
        items = [...medOnly, ...medOnly, ...items];
      } else if (difficulty === 'hard') {
        const hardOnly = FRACTION_CONVERSIONS.filter((f) => f.difficulty === 'hard');
        const medItems = FRACTION_CONVERSIONS.filter((f) => f.difficulty === 'medium');
        items = [...hardOnly, ...hardOnly, ...medItems];
      }

      const pool: Omit<WorkoutQuestion, 'id'>[] = [];
      const seenKeys = new Set<string>();

      for (const item of items) {
        if (direction === 'frac-to-pct' || direction === 'both') {
          const key = `frac:f2p:${item.num}/${item.den}`;
          if (!seenKeys.has(key)) {
            seenKeys.add(key);
            pool.push({
              dedupeKey: key,
              category: 'fractions',
              prompt: `Convert ${item.num}/${item.den} to %`,
              subPrompt: item.isExactDecimal
                ? 'Enter percentage value'
                : 'Enter percentage (2 decimal places, e.g. 33.33)',
              inputType: 'decimal',
              displayAnswer: item.altPctLabel
                ? `${item.pctDisplay} (${item.altPctLabel})`
                : item.pctDisplay,
              numericAnswer: item.pctExactValue,
              isExactDecimal: item.isExactDecimal,
            });
          }
        }
        if (direction === 'pct-to-frac' || direction === 'both') {
          const key = `frac:p2f:${item.num}/${item.den}`;
          if (!seenKeys.has(key)) {
            seenKeys.add(key);
            const pctLabel = item.altPctLabel
              ? `${item.pctDisplay} (${item.altPctLabel})`
              : item.pctDisplay;
            pool.push({
              dedupeKey: key,
              category: 'fractions',
              prompt: `Convert ${pctLabel} to fraction`,
              subPrompt: 'Enter as a/b (e.g. 3/8)',
              inputType: 'fraction',
              displayAnswer: `${item.num}/${item.den}`,
              expectedNum: item.num,
              expectedDen: item.den,
            });
          }
        }
      }

      return pool;
    }
  }
}

function buildMixedCategoryPool(
  category: CategoryId,
  mr: MixedCategoryRanges
): Omit<WorkoutQuestion, 'id'>[] {
  switch (category) {
    case 'tables': {
      const tLo = Math.max(1, Math.min(30, Math.min(mr.tablesStart, mr.tablesEnd)));
      const tHi = Math.max(1, Math.min(30, Math.max(mr.tablesStart, mr.tablesEnd)));
      const mLo = Math.max(1, Math.min(30, Math.min(mr.multiplierStart, mr.multiplierEnd)));
      const mHi = Math.max(1, Math.min(30, Math.max(mr.multiplierStart, mr.multiplierEnd)));

      const tables = makeRange(tLo, tHi);
      const mults = makeRange(mLo, mHi);
      const pool: Omit<WorkoutQuestion, 'id'>[] = [];
      for (const t of tables) {
        for (const m of mults) {
          const ans = t * m;
          pool.push({
            dedupeKey: `tables:${t}x${m}`,
            category: 'tables',
            prompt: `${t} × ${m} = ?`,
            inputType: 'integer',
            displayAnswer: String(ans),
            numericAnswer: ans,
          });
        }
      }
      return pool;
    }

    case 'squares': {
      const lo = Math.max(1, Math.min(50, Math.min(mr.squaresStart, mr.squaresEnd)));
      const hi = Math.max(1, Math.min(50, Math.max(mr.squaresStart, mr.squaresEnd)));
      return makeRange(lo, hi).map((n) => ({
        dedupeKey: `squares:${n}`,
        category: 'squares',
        prompt: `${n}² = ?`,
        inputType: 'integer',
        displayAnswer: String(n * n),
        numericAnswer: n * n,
      }));
    }

    case 'cubes': {
      const lo = Math.max(1, Math.min(30, Math.min(mr.cubesStart, mr.cubesEnd)));
      const hi = Math.max(1, Math.min(30, Math.max(mr.cubesStart, mr.cubesEnd)));
      return makeRange(lo, hi).map((n) => ({
        dedupeKey: `cubes:${n}`,
        category: 'cubes',
        prompt: `${n}³ = ?`,
        inputType: 'integer',
        displayAnswer: String(n * n * n),
        numericAnswer: n * n * n,
      }));
    }

    case 'powers': {
      const bLo = Math.min(mr.powersBaseStart, mr.powersBaseEnd);
      const bHi = Math.max(mr.powersBaseStart, mr.powersBaseEnd);
      const bases = ([2, 3, 5] as const).filter((b) => b >= bLo && b <= bHi);
      const effectiveBases = bases.length > 0 ? bases : ([2, 3, 5] as const);

      const eLo = Math.max(1, Math.min(6, Math.min(mr.powersExpStart, mr.powersExpEnd)));
      const eHi = Math.max(1, Math.min(6, Math.max(mr.powersExpStart, mr.powersExpEnd)));
      const exponents = makeRange(eLo, eHi);

      const SUPERSCRIPTS: Record<number, string> = {
        1: '¹',
        2: '²',
        3: '³',
        4: '⁴',
        5: '⁵',
        6: '⁶',
      };

      const pool: Omit<WorkoutQuestion, 'id'>[] = [];
      for (const b of effectiveBases) {
        for (const e of exponents) {
          const val = Math.pow(b, e);
          pool.push({
            dedupeKey: `powers:${b}^${e}`,
            category: 'powers',
            prompt: `${b}${SUPERSCRIPTS[e]} = ?`,
            inputType: 'integer',
            displayAnswer: String(val),
            numericAnswer: val,
          });
        }
      }
      return pool;
    }

    case 'primes': {
      const lo = Math.max(1, Math.min(200, Math.min(mr.primesStart, mr.primesEnd)));
      const hi = Math.max(1, Math.min(200, Math.max(mr.primesStart, mr.primesEnd)));

      const pool: Omit<WorkoutQuestion, 'id'>[] = [];
      const rangeNums = makeRange(lo, hi);
      const primesInRange = rangeNums.filter(isPrime);
      const nonPrimesInRange = rangeNums.filter((n) => !isPrime(n));

      // Balanced prime-check pool strictly within [lo, hi]
      const trickyNonPrimes = nonPrimesInRange.filter((n) => n === 1 || n % 2 !== 0);
      const selectedNonPrimes = shuffleArray(
        trickyNonPrimes.length >= primesInRange.length ? trickyNonPrimes : nonPrimesInRange
      ).slice(0, Math.max(primesInRange.length + 2, 4));

      for (const n of [...primesInRange, ...selectedNonPrimes]) {
        const primeFlag = isPrime(n);
        pool.push({
          dedupeKey: `primes:check:${n}`,
          category: 'primes',
          prompt: `Is ${n} a prime number?`,
          subPrompt: 'Select Prime or Not Prime',
          inputType: 'prime-bool',
          displayAnswer: primeFlag ? 'Prime' : 'Not Prime',
          isPrimeAnswer: primeFlag,
        });
      }

      // Prime recall strictly within [lo, hi]
      const recallNums = rangeNums.filter((n) => n >= 3 && n <= 199);
      for (const n of recallNums) {
        const nextP = getNextPrimeAfter(n);
        if (nextP !== null && nextP <= 211) {
          pool.push({
            dedupeKey: `primes:next:${n}`,
            category: 'primes',
            prompt: `Next prime after ${n}?`,
            subPrompt: 'Prime Number Recall',
            inputType: 'integer',
            displayAnswer: String(nextP),
            numericAnswer: nextP,
          });
        }
        const prevP = getPreviousPrimeBefore(n);
        if (prevP !== null && n >= 4) {
          pool.push({
            dedupeKey: `primes:prev:${n}`,
            category: 'primes',
            prompt: `Previous prime before ${n}?`,
            subPrompt: 'Prime Number Recall',
            inputType: 'integer',
            displayAnswer: String(prevP),
            numericAnswer: prevP,
          });
        }
      }

      return pool;
    }

    case 'fractions': {
      let items =
        mr.fractionDifficulty === 'all'
          ? [...FRACTION_CONVERSIONS]
          : FRACTION_CONVERSIONS.filter((f) => f.difficulty === mr.fractionDifficulty);

      if (mr.selectedFractionKeys !== null && mr.selectedFractionKeys.length > 0) {
        const allowed = new Set(mr.selectedFractionKeys);
        const filtered = items.filter((f) => allowed.has(`${f.num}/${f.den}`));
        if (filtered.length > 0) {
          items = filtered;
        }
      }

      const pool: Omit<WorkoutQuestion, 'id'>[] = [];
      const direction = mr.fractionDirection;

      for (const item of items) {
        if (direction === 'frac-to-pct' || direction === 'both') {
          pool.push({
            dedupeKey: `frac:f2p:${item.num}/${item.den}`,
            category: 'fractions',
            prompt: `Convert ${item.num}/${item.den} to %`,
            subPrompt: item.isExactDecimal
              ? 'Enter percentage value'
              : 'Enter percentage (2 decimal places, e.g. 33.33)',
            inputType: 'decimal',
            displayAnswer: item.altPctLabel
              ? `${item.pctDisplay} (${item.altPctLabel})`
              : item.pctDisplay,
            numericAnswer: item.pctExactValue,
            isExactDecimal: item.isExactDecimal,
          });
        }
        if (direction === 'pct-to-frac' || direction === 'both') {
          const pctLabel = item.altPctLabel
            ? `${item.pctDisplay} (${item.altPctLabel})`
            : item.pctDisplay;
          pool.push({
            dedupeKey: `frac:p2f:${item.num}/${item.den}`,
            category: 'fractions',
            prompt: `Convert ${pctLabel} to fraction`,
            subPrompt: 'Enter as a/b (e.g. 3/8)',
            inputType: 'fraction',
            displayAnswer: `${item.num}/${item.den}`,
            expectedNum: item.num,
            expectedDen: item.den,
          });
        }
      }

      return pool;
    }
  }
}

export function generateWorkoutQuestions(config: WorkoutConfig): WorkoutQuestion[] {
  const categories = config.categories.length > 0 ? config.categories : ALL_CATEGORIES;
  const count = Math.max(1, Math.min(200, config.questionCount));
  const isSingle = categories.length === 1;

  // Build shuffled pool per selected category
  const poolsByCategory = new Map<CategoryId, Omit<WorkoutQuestion, 'id'>[]>();
  for (const cat of categories) {
    const rawPool =
      config.mode === 'mixed' && config.mixedRanges
        ? buildMixedCategoryPool(cat, config.mixedRanges)
        : buildCategoryPool(cat, config.difficulty, config.categoryConfig, isSingle);
    poolsByCategory.set(cat, shuffleArray(rawPool));
  }

  const result: WorkoutQuestion[] = [];
  const usedKeys = new Set<string>();
  const cursors = new Map<CategoryId, number>();
  categories.forEach((c) => cursors.set(c, 0));

  // Round-robin balanced pick across selected categories
  let safety = 0;
  while (result.length < count && safety < count * 20) {
    safety++;
    const shuffledCats = shuffleArray(categories);
    let addedInRound = false;

    for (const cat of shuffledCats) {
      if (result.length >= count) break;
      const pool = poolsByCategory.get(cat) || [];
      if (pool.length === 0) continue;

      let idx = cursors.get(cat) || 0;
      let picked: Omit<WorkoutQuestion, 'id'> | null = null;

      // Try finding an unused question first
      while (idx < pool.length) {
        const candidate = pool[idx];
        idx++;
        if (!usedKeys.has(candidate.dedupeKey)) {
          picked = candidate;
          usedKeys.add(candidate.dedupeKey);
          break;
        }
      }
      cursors.set(cat, idx);

      if (picked) {
        result.push({
          ...picked,
          id: `q-${result.length + 1}-${Math.random().toString(36).slice(2, 7)}`,
        });
        addedInRound = true;
      }
    }

    // If all unique questions in all selected pools are exhausted and we still need more,
    // reshuffle pools so user gets their requested count without immediate back-to-back repeats
    if (!addedInRound) {
      for (const cat of categories) {
        const pool = poolsByCategory.get(cat) || [];
        if (pool.length > 0) {
          poolsByCategory.set(cat, shuffleArray(pool));
          cursors.set(cat, 0);
        }
      }
      // Allow reuse in next round by clearing usedKeys except last question
      const lastKey = result[result.length - 1]?.dedupeKey;
      usedKeys.clear();
      if (lastKey && categories.some((c) => (poolsByCategory.get(c)?.length || 0) > 1)) {
        usedKeys.add(lastKey);
      }
    }
  }

  return shuffleArray(result);
}

function parseNumericOrMixedFraction(raw: string): number | null {
  const s = raw.trim().replace(/%/g, '');
  if (!s) return null;

  // Mixed fraction e.g. "33 1/3"
  const mixedMatch = s.match(/^(\d+)\s+(\d+)\/(\d+)$/);
  if (mixedMatch) {
    const whole = Number(mixedMatch[1]);
    const num = Number(mixedMatch[2]);
    const den = Number(mixedMatch[3]);
    if (den === 0) return null;
    return whole + num / den;
  }

  // Simple fraction e.g. "100/3"
  const fracMatch = s.match(/^(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
  if (fracMatch) {
    const num = Number(fracMatch[1]);
    const den = Number(fracMatch[2]);
    if (den === 0) return null;
    return num / den;
  }

  // Standard decimal / integer
  if (!/^\d*\.?\d+$/.test(s)) return null;
  const val = Number(s);
  return Number.isFinite(val) ? val : null;
}

export function validateAnswer(question: WorkoutQuestion, rawInput: string): boolean {
  const trimmed = rawInput.trim();
  if (!trimmed) return false;

  if (question.inputType === 'prime-bool') {
    const normalized = trimmed.toLowerCase();
    if (normalized === 'prime') return question.isPrimeAnswer === true;
    if (normalized === 'not-prime' || normalized === 'not prime') {
      return question.isPrimeAnswer === false;
    }
    return false;
  }

  if (question.inputType === 'integer') {
    if (!/^\d+$/.test(trimmed)) return false;
    return Number(trimmed) === question.numericAnswer;
  }

  if (question.inputType === 'decimal') {
    const parsed = parseNumericOrMixedFraction(trimmed);
    if (parsed === null || question.numericAnswer === undefined) return false;
    if (question.isExactDecimal) {
      return Math.abs(parsed - question.numericAnswer) < 1e-6;
    }
    // For repeating banking decimals like 14.28 / 14.29 (1/7), 16.66 / 16.67 (1/6), 33.33 (1/3)
    return Math.abs(parsed - question.numericAnswer) <= 0.055;
  }

  if (question.inputType === 'fraction') {
    if (question.expectedNum === undefined || question.expectedDen === undefined) return false;
    const match = trimmed.match(/^(\d+)\s*\/\s*(\d+)$/);
    if (!match) return false;
    const num = Number(match[1]);
    const den = Number(match[2]);
    if (!Number.isInteger(num) || !Number.isInteger(den) || den <= 0 || num <= 0) return false;
    // Cross-multiplication accepts mathematically equivalent fractions: 1/2 === 2/4 === 50/100
    return num * question.expectedDen === den * question.expectedNum;
  }

  return false;
}
